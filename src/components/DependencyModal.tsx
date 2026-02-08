import { useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import { invoke } from "@tauri-apps/api/core";
import {
  X,
  Download,
  ExternalLink,
  CheckCircle,
  XCircle,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { useDepStore } from "../store/useDepStore";
import { dependencies } from "../registry/dependencies";
import { resolveInstallCommands } from "../utils/resolveInstall";

interface CommandResult {
  stdout: string;
  stderr: string;
  success: boolean;
}

export function DependencyModal() {
  const modalDepId = useDepStore((s) => s.modalDepId);
  const setModalDepId = useDepStore((s) => s.setModalDepId);
  const platform = useDepStore((s) => s.platform);
  const states = useDepStore((s) => s.states);
  const setState = useDepStore((s) => s.setState);
  const selectedVariants = useDepStore((s) => s.selectedVariants);
  const setSelectedVariant = useDepStore((s) => s.setSelectedVariant);
  const selectedInstallMethods = useDepStore((s) => s.selectedInstallMethods);
  const setSelectedInstallMethod = useDepStore((s) => s.setSelectedInstallMethod);

  const backdropRef = useRef<HTMLDivElement>(null);

  const dep = modalDepId
    ? dependencies.find((d) => d.id === modalDepId)
    : null;

  const close = useCallback(() => setModalDepId(null), [setModalDepId]);

  // Escape key
  useEffect(() => {
    if (!modalDepId) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [modalDepId, close]);

  if (!dep) return null;

  const state = states[dep.id];
  const status = state?.status ?? "unknown";

  const currentVariantId =
    selectedVariants[dep.id] ?? dep.defaultVariant ?? dep.variants?.[0]?.id;
  const commands = resolveInstallCommands(dep, platform, currentVariantId);
  const methodIndex = selectedInstallMethods[dep.id] ?? 0;
  const selectedCmd = commands[methodIndex] ?? commands[0];

  const currentVariant = dep.variants?.find((v) => v.id === currentVariantId);
  const versionLabel = currentVariant?.label ?? "";
  const methodLabel = selectedCmd?.label ?? "";

  const installButtonLabel = versionLabel
    ? `Install ${dep.name} ${versionLabel} via ${methodLabel}`
    : `Install ${dep.name} via ${methodLabel}`;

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

  const installDep = async () => {
    if (!selectedCmd) return;
    setState(dep.id, { status: "installing", error: null });
    try {
      const result = await invoke<CommandResult>("run_install_command", {
        program: selectedCmd.program,
        args: selectedCmd.args,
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

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === backdropRef.current) close();
  };

  return createPortal(
    <div
      ref={backdropRef}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in"
    >
      <div className="relative flex w-full max-w-lg flex-col rounded-2xl border border-border-subtle bg-surface-raised shadow-2xl animate-in zoom-in-95 fade-in duration-200">
        {/* Close button */}
        <button
          onClick={close}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-surface-overlay hover:text-text-secondary"
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div className="flex items-center gap-4 border-b border-border-subtle px-6 py-5">
          <span className="text-4xl leading-none">{dep.icon}</span>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-text-primary">
              {dep.name}
            </h2>
            <p className="mt-0.5 text-sm text-text-secondary">
              {dep.description}
            </p>
          </div>
          <StatusIndicator status={status} version={state?.version} />
        </div>

        {/* Body */}
        <div className="flex flex-col gap-5 px-6 py-5">
          {/* Version variants */}
          {dep.variants && dep.variants.length > 0 && (
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-text-muted">
                Version
              </label>
              <div className="flex flex-wrap gap-2">
                {dep.variants.map((v) => {
                  const isActive = v.id === currentVariantId;
                  return (
                    <button
                      key={v.id}
                      onClick={() => {
                        setSelectedVariant(dep.id, v.id);
                        setSelectedInstallMethod(dep.id, 0);
                      }}
                      className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-accent text-white"
                          : "bg-surface-overlay text-text-secondary hover:text-text-primary"
                      }`}
                    >
                      {v.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Install method */}
          {commands.length > 0 && (
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-text-muted">
                Install Method
              </label>
              <div className="flex flex-wrap gap-2">
                {commands.map((cmd, i) => {
                  const isActive = i === (methodIndex < commands.length ? methodIndex : 0);
                  return (
                    <button
                      key={`${cmd.label}-${i}`}
                      onClick={() => setSelectedInstallMethod(dep.id, i)}
                      className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-accent text-white"
                          : "bg-surface-overlay text-text-secondary hover:text-text-primary"
                      }`}
                    >
                      {cmd.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Error message */}
          {status === "error" && state?.error && (
            <div className="flex items-start gap-2 rounded-lg bg-danger/10 px-3 py-2 text-xs text-danger">
              <AlertCircle size={14} className="mt-0.5 shrink-0" />
              <span className="line-clamp-3">{state.error}</span>
            </div>
          )}

          {/* Install / status button */}
          {status === "installing" ? (
            <div className="flex items-center justify-center gap-2 rounded-xl bg-accent/20 py-3 text-sm font-medium text-accent">
              <Loader2 size={16} className="animate-spin" />
              Installing...
            </div>
          ) : status === "checking" ? (
            <div className="flex items-center justify-center gap-2 rounded-xl bg-accent/20 py-3 text-sm font-medium text-accent">
              <Loader2 size={16} className="animate-spin" />
              Checking...
            </div>
          ) : commands.length > 0 ? (
            <button
              onClick={installDep}
              className="flex items-center justify-center gap-2 rounded-xl bg-accent py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              <Download size={16} />
              {installButtonLabel}
            </button>
          ) : (
            <div className="flex items-center justify-center rounded-xl bg-surface-overlay py-3 text-sm text-text-muted">
              Not available on {platform}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-border-subtle px-6 py-4">
          <a
            href={dep.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-accent"
          >
            <ExternalLink size={14} />
            {dep.website.replace(/^https?:\/\//, "")}
          </a>
          <button
            onClick={close}
            className="rounded-lg bg-surface-overlay px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

function StatusIndicator({
  status,
  version,
}: {
  status: string;
  version: string | null | undefined;
}) {
  switch (status) {
    case "installed":
      return (
        <div className="flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1 text-xs font-medium text-success">
          <CheckCircle size={14} />
          {version ? `v${version}` : "Installed"}
        </div>
      );
    case "not_installed":
      return (
        <div className="flex items-center gap-1.5 rounded-full bg-danger/10 px-3 py-1 text-xs font-medium text-danger">
          <XCircle size={14} />
          Not installed
        </div>
      );
    case "checking":
    case "installing":
      return (
        <div className="flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
          <Loader2 size={14} className="animate-spin" />
        </div>
      );
    case "error":
      return (
        <div className="flex items-center gap-1.5 rounded-full bg-danger/10 px-3 py-1 text-xs font-medium text-danger">
          <AlertCircle size={14} />
          Error
        </div>
      );
    default:
      return (
        <div className="rounded-full bg-surface-overlay px-3 py-1 text-xs font-medium text-text-muted">
          Unknown
        </div>
      );
  }
}
