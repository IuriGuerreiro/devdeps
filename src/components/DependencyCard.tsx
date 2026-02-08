import { invoke } from "@tauri-apps/api/core";
import {
  CheckCircle,
  XCircle,
  Loader2,
  Download,
  RefreshCw,
  ExternalLink,
  AlertCircle,
} from "lucide-react";
import { useDepStore } from "../store/useDepStore";
import { resolveInstallCommands } from "../utils/resolveInstall";
import type { Dependency } from "../types/dependency";

interface Props {
  dep: Dependency;
}

interface CommandResult {
  stdout: string;
  stderr: string;
  success: boolean;
}

export function DependencyCard({ dep }: Props) {
  const state = useDepStore((s) => s.states[dep.id]);
  const setState = useDepStore((s) => s.setState);
  const platform = useDepStore((s) => s.platform);
  const setModalDepId = useDepStore((s) => s.setModalDepId);
  const selectedVariant = useDepStore((s) => s.selectedVariants[dep.id]);
  const selectedMethodIndex = useDepStore((s) => s.selectedInstallMethods[dep.id] ?? 0);
  const status = state?.status ?? "unknown";

  const variantId = selectedVariant ?? dep.defaultVariant ?? dep.variants?.[0]?.id;
  const commands = resolveInstallCommands(dep, platform, variantId);
  const hasInstaller = commands.length > 0;

  const checkInstalled = async () => {
    setState(dep.id, { status: "checking", error: null });
    try {
      const result = await invoke<CommandResult>("run_command", {
        program: dep.detect.program,
        args: dep.detect.args,
      });
      if (result.success) {
        const output = result.stdout || result.stderr;
        const version = dep.versionParse ? dep.versionParse(output) : output;
        setState(dep.id, { status: "installed", version: version ?? output });
      } else {
        setState(dep.id, { status: "not_installed", version: null });
      }
    } catch {
      setState(dep.id, { status: "not_installed", version: null });
    }
  };

  const installDep = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!hasInstaller) return;

    const cmd = commands[selectedMethodIndex] ?? commands[0];
    setState(dep.id, { status: "installing", error: null });
    try {
      const result = await invoke<CommandResult>("run_install_command", {
        program: cmd.program,
        args: cmd.args,
      });
      if (result.success) {
        await checkInstalled();
      } else {
        setState(dep.id, {
          status: "error",
          error: result.stderr || "Installation failed",
        });
      }
    } catch (e) {
      setState(dep.id, {
        status: "error",
        error: String(e),
      });
    }
  };

  const handleCardClick = () => {
    setModalDepId(dep.id);
  };

  const handleCheckClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    checkInstalled();
  };

  const cmdLabel = commands[selectedMethodIndex]?.label ?? commands[0]?.label ?? "";

  return (
    <div
      onClick={handleCardClick}
      className="group flex cursor-pointer flex-col rounded-xl border border-border-subtle bg-surface-raised p-4 transition-colors hover:border-border-default"
    >
      {/* Top row: icon + name + status badge */}
      <div className="mb-3 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl leading-none">{dep.icon}</span>
          <div>
            <h3 className="font-semibold text-text-primary">{dep.name}</h3>
            {state?.version && status === "installed" && (
              <span className="text-xs text-text-muted">v{state.version}</span>
            )}
          </div>
        </div>
        <StatusBadge status={status} />
      </div>

      {/* Description */}
      <p className="mb-4 flex-1 text-sm leading-relaxed text-text-secondary">
        {dep.description}
      </p>

      {/* Error message */}
      {status === "error" && state?.error && (
        <div className="mb-3 flex items-start gap-2 rounded-lg bg-danger/10 px-3 py-2 text-xs text-danger">
          <AlertCircle size={14} className="mt-0.5 shrink-0" />
          <span className="line-clamp-2">{state.error}</span>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2">
        {status === "unknown" && (
          <button
            onClick={handleCheckClick}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-surface-overlay px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
          >
            <RefreshCw size={14} />
            Check
          </button>
        )}

        {status === "checking" && (
          <div className="flex flex-1 items-center justify-center gap-2 py-2 text-sm text-text-muted">
            <Loader2 size={14} className="animate-spin" />
            Checking...
          </div>
        )}

        {status === "installed" && (
          <button
            onClick={handleCheckClick}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-success/10 px-3 py-2 text-sm font-medium text-success transition-colors hover:bg-success/20"
          >
            <CheckCircle size={14} />
            Installed
          </button>
        )}

        {status === "not_installed" && hasInstaller && (
          <button
            onClick={installDep}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            <Download size={14} />
            Install ({cmdLabel})
          </button>
        )}

        {status === "not_installed" && !hasInstaller && (
          <div className="flex flex-1 items-center justify-center gap-2 py-2 text-sm text-text-muted">
            Not available on {platform}
          </div>
        )}

        {status === "installing" && (
          <div className="flex flex-1 items-center justify-center gap-2 py-2 text-sm text-accent">
            <Loader2 size={14} className="animate-spin" />
            Installing...
          </div>
        )}

        {status === "error" && hasInstaller && (
          <button
            onClick={installDep}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-danger/10 px-3 py-2 text-sm font-medium text-danger transition-colors hover:bg-danger/20"
          >
            <RefreshCw size={14} />
            Retry
          </button>
        )}

        <a
          href={dep.website}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-surface-overlay hover:text-text-secondary"
          title="Visit website"
        >
          <ExternalLink size={14} />
        </a>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  switch (status) {
    case "installed":
      return (
        <span className="flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
          <CheckCircle size={12} />
        </span>
      );
    case "not_installed":
      return (
        <span className="flex items-center gap-1 rounded-full bg-danger/10 px-2 py-0.5 text-xs font-medium text-danger">
          <XCircle size={12} />
        </span>
      );
    case "checking":
    case "installing":
      return (
        <span className="flex items-center gap-1 rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
          <Loader2 size={12} className="animate-spin" />
        </span>
      );
    case "error":
      return (
        <span className="flex items-center gap-1 rounded-full bg-danger/10 px-2 py-0.5 text-xs font-medium text-danger">
          <AlertCircle size={12} />
        </span>
      );
    default:
      return null;
  }
}
