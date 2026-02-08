import { useDepStore } from "../store/useDepStore";

export function StatusBar() {
  const scanProgress = useDepStore((s) => s.scanProgress);
  const platform = useDepStore((s) => s.platform);

  const isScanning = scanProgress !== null;
  const pct = isScanning ? (scanProgress.scanned / scanProgress.total) * 100 : 0;

  return (
    <footer className="col-span-full flex h-8 items-center gap-5 border-t border-border px-5 text-[10px] text-text-4">
      {isScanning ? (
        <div className="flex flex-1 items-center gap-3">
          <span className="tabular-nums text-text-3">
            Scanning {scanProgress.scanned}/{scanProgress.total}
          </span>
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-surface-2">
            <div
              className="h-full rounded-full bg-violet transition-all duration-200"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      ) : (
        <>
          <span>
            <kbd className="mr-0.5 rounded border border-border px-1 py-px font-mono text-[9px]">
              /
            </kbd>{" "}
            search
          </span>
          <span>
            <kbd className="mr-0.5 rounded border border-border px-1 py-px font-mono text-[9px]">
              ↑↓
            </kbd>{" "}
            navigate
          </span>
          <span>
            <kbd className="mr-0.5 rounded border border-border px-1 py-px font-mono text-[9px]">
              enter
            </kbd>{" "}
            select
          </span>
          <span>
            <kbd className="mr-0.5 rounded border border-border px-1 py-px font-mono text-[9px]">
              ctrl+shift+s
            </kbd>{" "}
            scan
          </span>
          <span className="ml-auto">{platform}</span>
        </>
      )}
    </footer>
  );
}
