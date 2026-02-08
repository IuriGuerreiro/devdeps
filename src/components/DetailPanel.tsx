import { useMemo, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { ExternalLink, Copy, Check, Loader2 } from "lucide-react";
import { useDepStore } from "../store/useDepStore";
import { dependencies } from "../registry/dependencies";
import { resolveInstallCommands } from "../utils/resolveInstall";
import { CATEGORY_LABELS } from "../types/dependency";

export function DetailPanel() {
  const selectedDepId = useDepStore((s) => s.selectedDepId);
  const platform = useDepStore((s) => s.platform);
  const states = useDepStore((s) => s.states);
  const selectedVariants = useDepStore((s) => s.selectedVariants);
  const setSelectedVariant = useDepStore((s) => s.setSelectedVariant);
  const selectedInstallMethods = useDepStore((s) => s.selectedInstallMethods);
  const setSelectedInstallMethod = useDepStore((s) => s.setSelectedInstallMethod);
  const setState = useDepStore((s) => s.setState);
  const addToast = useDepStore((s) => s.addToast);

  const [copied, setCopied] = useState(false);

  const dep = useMemo(
    () => dependencies.find((d) => d.id === selectedDepId),
    [selectedDepId]
  );

  const state = dep ? states[dep.id] : undefined;
  const isInstalled = state?.status === "installed";
  const isInstalling = state?.status === "installing";

  const activeVariant = dep
    ? selectedVariants[dep.id] ?? dep.defaultVariant
    : undefined;

  const commands = useMemo(() => {
    if (!dep) return [];
    return resolveInstallCommands(dep, platform, activeVariant);
  }, [dep, platform, activeVariant]);

  const methodIndex = dep ? (selectedInstallMethods[dep.id] ?? 0) : 0;
  const activeCommand = commands[methodIndex] ?? commands[0];

  const commandString = activeCommand
    ? `${activeCommand.program} ${activeCommand.args.join(" ")}`
    : "";

  async function handleCopy() {
    if (!commandString) return;
    await navigator.clipboard.writeText(commandString);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  async function handleInstall() {
    if (!dep || !activeCommand || isInstalling) return;
    setState(dep.id, { status: "installing", error: null });

    try {
      const result = await invoke<{ stdout: string; stderr: string; success: boolean }>(
        "run_install_command",
        { program: activeCommand.program, args: activeCommand.args }
      );

      if (result.success) {
        setState(dep.id, { status: "installed", version: null });
        addToast({ type: "success", message: `${dep.name} installed successfully` });
      } else {
        const errMsg = result.stderr || "Installation failed";
        setState(dep.id, { status: "error", error: errMsg });
        addToast({ type: "error", message: `Failed to install ${dep.name}` });
      }
    } catch (e) {
      const errMsg = e instanceof Error ? e.message : "Unknown error";
      setState(dep.id, { status: "error", error: errMsg });
      addToast({ type: "error", message: `Failed to install ${dep.name}` });
    }
  }

  if (!dep) {
    return (
      <div className="flex min-h-0 flex-col bg-surface">
        <div className="flex flex-1 items-center justify-center text-[13px] text-text-4">
          Select a dependency to view details
        </div>
      </div>
    );
  }

  const variantLabel = activeVariant
    ? dep.variants?.find((v) => v.id === activeVariant)?.label ?? activeVariant
    : null;

  const installBtnText = isInstalling
    ? "Installing..."
    : isInstalled
      ? `Reinstall ${dep.name}${variantLabel ? ` ${variantLabel}` : ""}`
      : `Install ${dep.name}${variantLabel ? ` ${variantLabel}` : ""}${activeCommand ? ` via ${activeCommand.label}` : ""}`;

  return (
    <div className="flex min-h-0 flex-col bg-surface">
      {/* Header */}
      <div className="border-b border-border px-5 pt-6 pb-5">
        <div className="flex items-center gap-3">
          <span className="text-[32px]">{dep.icon}</span>
          <div className="flex-1">
            <h2 className="text-xl font-extrabold tracking-tight">{dep.name}</h2>
            <div className="mt-1.5 flex gap-1.5">
              {isInstalled && state?.version && (
                <span className="rounded-[5px] bg-emerald-dim px-2 py-0.5 text-[10px] font-semibold text-emerald">
                  v{state.version}
                </span>
              )}
              {!isInstalled && state?.status === "not_installed" && (
                <span className="rounded-[5px] bg-rose-dim px-2 py-0.5 text-[10px] font-semibold text-rose">
                  Not installed
                </span>
              )}
              <span className="rounded-[5px] bg-surface-3 px-2 py-0.5 text-[10px] font-semibold text-text-3">
                {CATEGORY_LABELS[dep.category]}
              </span>
            </div>
          </div>
        </div>
        <p className="mt-3 text-[13px] leading-relaxed text-text-2">
          {dep.description}
        </p>
      </div>

      {/* Body — scrollable */}
      <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-5 py-5">
        {/* Version pills */}
        {dep.variants && dep.variants.length > 0 && (
          <div>
            <label className="mb-2 block text-[10px] font-bold uppercase tracking-[1.5px] text-text-4">
              Version
            </label>
            <div className="flex flex-wrap gap-1.5">
              {dep.variants.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setSelectedVariant(dep.id, v.id)}
                  className={`rounded-[7px] border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                    activeVariant === v.id
                      ? "border-violet bg-violet-dim text-violet"
                      : "border-border bg-surface-2 text-text-3 hover:border-border-2 hover:text-text-2"
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Install method pills */}
        {commands.length > 1 && (
          <div>
            <label className="mb-2 block text-[10px] font-bold uppercase tracking-[1.5px] text-text-4">
              Install Method
            </label>
            <div className="flex flex-wrap gap-1.5">
              {commands.map((cmd, i) => (
                <button
                  key={cmd.label}
                  onClick={() => setSelectedInstallMethod(dep.id, i)}
                  className={`rounded-[7px] border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                    methodIndex === i
                      ? "border-violet bg-violet-dim text-violet"
                      : "border-border bg-surface-2 text-text-3 hover:border-border-2 hover:text-text-2"
                  }`}
                >
                  {cmd.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Command preview */}
        {activeCommand && (
          <div>
            <label className="mb-2 block text-[10px] font-bold uppercase tracking-[1.5px] text-text-4">
              Command
            </label>
            <div className="flex items-center gap-2 rounded-lg border border-border bg-bg px-3.5 py-3">
              <span className="font-mono text-xs font-semibold text-violet">$</span>
              <code className="flex-1 overflow-x-auto whitespace-nowrap font-mono text-[11px] text-text-2">
                {commandString}
              </code>
              <button
                onClick={handleCopy}
                className="shrink-0 text-text-4 transition-colors hover:text-text"
              >
                {copied ? <Check size={13} className="text-emerald" /> : <Copy size={13} />}
              </button>
            </div>
          </div>
        )}

        {/* Error display */}
        {state?.error && (
          <div className="rounded-lg border border-rose/20 bg-rose/5 px-3.5 py-3 text-xs text-rose">
            {state.error}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex gap-2 border-t border-border px-5 py-4">
        <button
          onClick={handleInstall}
          disabled={isInstalling || !activeCommand}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-violet py-2.5 text-[13px] font-bold text-white shadow-[0_4px_16px_rgba(139,92,246,0.2)] transition-all hover:brightness-110 disabled:opacity-50"
        >
          {isInstalling && <Loader2 size={14} className="animate-spin" />}
          {installBtnText}
        </button>
        <a
          href={dep.website}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center rounded-lg bg-surface-3 px-3.5 text-text-3 transition-colors hover:bg-border hover:text-text-2"
        >
          <ExternalLink size={14} />
        </a>
      </div>
    </div>
  );
}
