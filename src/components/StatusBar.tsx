import { useEffect } from "react";
import { invoke } from "@tauri-apps/api/core";
import { RefreshCw, Loader2 } from "lucide-react";
import { useDepStore } from "../store/useDepStore";
import { dependencies } from "../registry/dependencies";
import type { Platform } from "../types/dependency";

interface CommandResult {
  stdout: string;
  stderr: string;
  success: boolean;
}

export function StatusBar() {
  const platform = useDepStore((s) => s.platform);
  const setPlatform = useDepStore((s) => s.setPlatform);
  const states = useDepStore((s) => s.states);
  const setState = useDepStore((s) => s.setState);

  const total = dependencies.length;
  const installed = Object.values(states).filter((s) => s.status === "installed").length;
  const checking = Object.values(states).filter(
    (s) => s.status === "checking" || s.status === "installing"
  ).length;

  useEffect(() => {
    invoke<string>("get_platform").then((p) => {
      setPlatform(p as Platform);
    });
  }, [setPlatform]);

  const checkAll = async () => {
    for (const dep of dependencies) {
      setState(dep.id, { status: "checking", error: null });
    }

    await Promise.allSettled(
      dependencies.map(async (dep) => {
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
      })
    );
  };

  return (
    <footer className="flex items-center justify-between border-t border-border-subtle px-6 py-3">
      <div className="flex items-center gap-4 text-xs text-text-muted">
        <span>Platform: <span className="font-medium text-text-secondary">{platform}</span></span>
        <span>
          {installed}/{total} installed
        </span>
      </div>

      <button
        onClick={checkAll}
        disabled={checking > 0}
        className="flex items-center gap-2 rounded-lg bg-surface-overlay px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:text-text-primary disabled:opacity-50"
      >
        {checking > 0 ? (
          <>
            <Loader2 size={12} className="animate-spin" />
            Scanning ({checking} left)...
          </>
        ) : (
          <>
            <RefreshCw size={12} />
            Scan All
          </>
        )}
      </button>
    </footer>
  );
}
