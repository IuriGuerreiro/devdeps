import { useMemo } from "react";
import { useDepStore } from "../store/useDepStore";
import { dependencies } from "../registry/dependencies";
import { CATEGORY_LABELS, type Category } from "../types/dependency";
import { DependencyCard } from "./DependencyCard";

export function DependencyGrid() {
  const search = useDepStore((s) => s.search);
  const activeCategory = useDepStore((s) => s.activeCategory);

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
          d.description.toLowerCase().includes(q) ||
          d.id.toLowerCase().includes(q)
      );
    }

    return list;
  }, [search, activeCategory]);

  // Group by category
  const grouped = useMemo(() => {
    const groups: Record<string, typeof filtered> = {};
    for (const dep of filtered) {
      if (!groups[dep.category]) groups[dep.category] = [];
      groups[dep.category].push(dep);
    }
    return groups;
  }, [filtered]);

  if (filtered.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center p-12">
        <p className="text-text-muted">No dependencies match your search.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-6 py-4">
      {Object.entries(grouped).map(([category, deps]) => (
        <div key={category} className="mb-6">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-text-muted">
            {CATEGORY_LABELS[category as Category] ?? category}
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {deps.map((dep) => (
              <DependencyCard key={dep.id} dep={dep} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
