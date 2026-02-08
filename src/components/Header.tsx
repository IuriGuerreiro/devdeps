import { Search, Package } from "lucide-react";
import { useDepStore } from "../store/useDepStore";

export function Header() {
  const search = useDepStore((s) => s.search);
  const setSearch = useDepStore((s) => s.setSearch);

  return (
    <header className="flex items-center justify-between gap-6 border-b border-border-subtle px-6 py-4">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/15 text-accent">
          <Package size={20} />
        </div>
        <div>
          <h1 className="text-lg font-semibold text-text-primary">DevDeps</h1>
          <p className="text-xs text-text-muted">Developer Dependency Installer</p>
        </div>
      </div>

      <div className="relative max-w-sm flex-1">
        <Search
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
        />
        <input
          type="text"
          placeholder="Search dependencies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-border-subtle bg-surface-raised py-2 pl-9 pr-3 text-sm text-text-primary placeholder:text-text-muted outline-none transition-colors focus:border-accent"
        />
      </div>
    </header>
  );
}
