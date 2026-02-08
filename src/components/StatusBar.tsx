import { RefreshCw, Loader2 } from "lucide-react";
import { useDepStore } from "../store/useDepStore";
import { dependencies } from "../registry/dependencies";
import { scanAllDependencies } from "../utils/scanAll";

export function StatusBar() {
  const platform = useDepStore((s) => s.platform);
  const states = useDepStore((s) => s.states);

  const total = dependencies.length;
  const installed = Object.values(states).filter((s) => s.status === "installed").length;
  const checking = Object.values(states).filter(
    (s) => s.status === "checking" || s.status === "installing"
  ).length;

  return (
    <footer className="flex items-center justify-between border-t border-border-subtle px-6 py-3">
      <div className="flex items-center gap-4 text-xs text-text-muted">
        <span>Platform: <span className="font-medium text-text-secondary">{platform}</span></span>
        <span>
          {installed}/{total} installed
        </span>
      </div>

      <button
        onClick={scanAllDependencies}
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
