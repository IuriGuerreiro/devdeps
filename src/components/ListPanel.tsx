import { useMemo } from "react";
import { useDepStore } from "../store/useDepStore";
import { dependencies } from "../registry/dependencies";
import { CATEGORY_LABELS, type Category } from "../types/dependency";

const FILTERS: { label: string; value: string | null }[] = [
  { label: "All", value: null },
  { label: "Languages", value: "languages" },
  { label: "Packages", value: "package-managers" },
  { label: "GPU", value: "gpu-ml" },
  { label: "Tools", value: "tools" },
  { label: "Runtimes", value: "runtimes" },
];

export function ListPanel() {
  const search = useDepStore((s) => s.search);
  const activeCategory = useDepStore((s) => s.activeCategory);
  const setActiveCategory = useDepStore((s) => s.setActiveCategory);
  const selectedDepId = useDepStore((s) => s.selectedDepId);
  const setSelectedDepId = useDepStore((s) => s.setSelectedDepId);
  const states = useDepStore((s) => s.states);

  const filtered = useMemo(() => {
    let list = dependencies;
    if (activeCategory) {
      list = list.filter((d) => d.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.id.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q)
      );
    }
    return list;
  }, [search, activeCategory]);

  const grouped = useMemo(() => {
    const groups: Record<string, typeof filtered> = {};
    for (const dep of filtered) {
      const cat = dep.category;
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(dep);
    }
    return groups;
  }, [filtered]);

  return (
    <div className="flex min-h-0 flex-col border-r border-border">
      {/* Filter tabs */}
      <div className="flex shrink-0 border-b border-border">
        {FILTERS.map((f) => (
          <button
            key={f.label}
            onClick={() => setActiveCategory(f.value)}
            className={`flex-1 border-b-2 py-2.5 text-center font-sans text-[11px] font-semibold transition-colors ${
              activeCategory === f.value
                ? "border-violet text-violet"
                : "border-transparent text-text-3 hover:text-text-2"
            }`}
            style={{ marginBottom: -1 }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Scrollable list */}
      <div className="flex-1 overflow-y-auto">
        {Object.entries(grouped).map(([category, deps]) => (
          <div key={category}>
            <div className="px-4 pt-4 pb-1.5 text-[10px] font-bold uppercase tracking-[1.5px] text-text-4">
              {CATEGORY_LABELS[category as Category]}
            </div>
            {deps.map((dep) => {
              const state = states[dep.id];
              const isInstalled = state?.status === "installed";
              const isChecking = state?.status === "checking";
              const version = state?.version;
              const isSelected = selectedDepId === dep.id;

              return (
                <button
                  key={dep.id}
                  data-dep-id={dep.id}
                  onClick={() => setSelectedDepId(dep.id)}
                  className={`flex w-full items-center gap-2.5 border-l-2 px-4 py-2.5 text-left transition-colors ${
                    isSelected
                      ? "border-l-violet bg-surface"
                      : "border-l-transparent hover:bg-surface"
                  }`}
                >
                  <span className="text-base">{dep.icon}</span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-semibold text-text">
                      {dep.name}
                    </div>
                    <div className="font-mono text-[10px] text-text-3">
                      {isChecking
                        ? "checking..."
                        : isInstalled && version
                          ? version
                          : isInstalled
                            ? "installed"
                            : "not installed"}
                    </div>
                  </div>
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      isChecking
                        ? "animate-pulse bg-violet"
                        : isInstalled
                          ? "bg-emerald shadow-[0_0_6px_rgba(16,185,129,0.3)]"
                          : state?.status === "not_installed"
                            ? "bg-rose"
                            : "bg-text-4"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="py-12 text-center text-[13px] text-text-3">
            No dependencies found
          </div>
        )}
      </div>
    </div>
  );
}
