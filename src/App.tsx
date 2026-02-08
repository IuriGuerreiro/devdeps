import { useRef } from "react";
import { ListPanel } from "./components/ListPanel";
import { DetailPanel } from "./components/DetailPanel";
import { StatusBar } from "./components/StatusBar";
import { ToastContainer } from "./components/ToastContainer";
import { useAutoScan } from "./hooks/useAutoScan";
import { useKeyboardShortcuts } from "./hooks/useKeyboardShortcuts";
import { useDepStore } from "./store/useDepStore";
import { dependencies } from "./registry/dependencies";
import { scanAllDependencies } from "./utils/scanAll";

function App() {
  useAutoScan();
  useKeyboardShortcuts();

  const search = useDepStore((s) => s.search);
  const setSearch = useDepStore((s) => s.setSearch);
  const states = useDepStore((s) => s.states);
  const scanProgress = useDepStore((s) => s.scanProgress);
  const searchRef = useRef<HTMLInputElement>(null);

  const installed = Object.values(states).filter((s) => s.status === "installed").length;
  const missing = dependencies.length - installed;
  const isScanning = scanProgress !== null;

  return (
    <div className="grid h-screen grid-cols-[1fr_380px] grid-rows-[auto_1fr_auto] bg-bg text-text">
      {/* Header — spans both columns */}
      <header className="col-span-full flex items-center gap-4 border-b border-border px-5 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet to-[#c084fc] text-[13px] font-extrabold text-white shadow-[0_2px_12px_rgba(139,92,246,0.25)]">
            D
          </div>
          <span className="text-[15px] font-bold tracking-[-0.5px]">DevDeps</span>
        </div>

        <div className="h-[18px] w-px bg-border" />

        <div className="relative max-w-[340px] flex-1">
          <input
            ref={searchRef}
            id="search-input"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search dependencies..."
            className="w-full rounded-lg border border-border bg-surface px-[14px] py-2 pr-10 font-sans text-[13px] text-text outline-none transition-all placeholder:text-text-3 focus:border-violet focus:shadow-[0_0_0_3px_rgba(139,92,246,0.1)]"
          />
          <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-text-4">
            /
          </kbd>
        </div>

        <div className="flex-1" />

        <div className="flex gap-1.5">
          <span className="rounded-md border border-emerald/20 bg-surface px-2.5 py-1 font-mono text-[11px] text-emerald">
            {installed} ready
          </span>
          <span className="rounded-md border border-rose/15 bg-surface px-2.5 py-1 font-mono text-[11px] text-rose">
            {missing} missing
          </span>
        </div>

        <button
          onClick={() => !isScanning && scanAllDependencies()}
          disabled={isScanning}
          className="rounded-lg bg-violet px-4.5 py-2 text-xs font-semibold text-white shadow-[0_2px_10px_rgba(139,92,246,0.2)] transition-all hover:brightness-115 hover:-translate-y-px disabled:opacity-50"
        >
          {isScanning ? "Scanning..." : "Scan All"}
        </button>
      </header>

      {/* Left: List Panel */}
      <ListPanel />

      {/* Right: Detail Panel */}
      <DetailPanel />

      {/* Bottom bar — spans both columns */}
      <StatusBar />

      {/* Toasts */}
      <ToastContainer />
    </div>
  );
}

export default App;
