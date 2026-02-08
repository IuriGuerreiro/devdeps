import { useDepStore } from "../store/useDepStore";
import { CATEGORY_LABELS, type Category } from "../types/dependency";

const categories = Object.entries(CATEGORY_LABELS) as [Category, string][];

export function CategoryFilter() {
  const active = useDepStore((s) => s.activeCategory);
  const setActive = useDepStore((s) => s.setActiveCategory);

  return (
    <div className="flex items-center gap-2 overflow-x-auto px-6 py-3">
      <button
        onClick={() => setActive(null)}
        className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
          active === null
            ? "bg-accent text-white"
            : "bg-surface-raised text-text-secondary hover:text-text-primary"
        }`}
      >
        All
      </button>
      {categories.map(([key, label]) => (
        <button
          key={key}
          onClick={() => setActive(key)}
          className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
            active === key
              ? "bg-accent text-white"
              : "bg-surface-raised text-text-secondary hover:text-text-primary"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
