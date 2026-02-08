import { useEffect } from "react";
import { useDepStore } from "../store/useDepStore";
import { dependencies } from "../registry/dependencies";
import { scanAllDependencies } from "../utils/scanAll";

export function useKeyboardShortcuts() {
  const setSelectedDepId = useDepStore((s) => s.setSelectedDepId);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isInput = target.tagName === "INPUT" || target.tagName === "TEXTAREA";

      // "/" — focus search (only when not in an input)
      if (e.key === "/" && !isInput) {
        e.preventDefault();
        document.getElementById("search-input")?.focus();
        return;
      }

      // Escape — blur search
      if (e.key === "Escape") {
        if (isInput) {
          (target as HTMLInputElement).blur();
        }
        return;
      }

      // Ctrl+Shift+S — scan all
      if (e.ctrlKey && e.shiftKey && e.key === "S") {
        e.preventDefault();
        if (!useDepStore.getState().scanProgress) {
          scanAllDependencies();
        }
        return;
      }

      // Arrow up/down — navigate dependency list
      if ((e.key === "ArrowDown" || e.key === "ArrowUp") && !isInput) {
        e.preventDefault();
        const { selectedDepId } = useDepStore.getState();
        const visibleItems = document.querySelectorAll<HTMLElement>("[data-dep-id]");
        if (visibleItems.length === 0) return;

        const ids = Array.from(visibleItems).map((el) => el.dataset.depId!);
        const currentIndex = selectedDepId ? ids.indexOf(selectedDepId) : -1;

        let nextIndex: number;
        if (e.key === "ArrowDown") {
          nextIndex = currentIndex < ids.length - 1 ? currentIndex + 1 : 0;
        } else {
          nextIndex = currentIndex > 0 ? currentIndex - 1 : ids.length - 1;
        }

        setSelectedDepId(ids[nextIndex]);
        visibleItems[nextIndex].scrollIntoView({ block: "nearest" });
        return;
      }

      // Enter — select first dependency if none selected
      if (e.key === "Enter" && !isInput) {
        const { selectedDepId } = useDepStore.getState();
        if (!selectedDepId && dependencies.length > 0) {
          setSelectedDepId(dependencies[0].id);
        }
        return;
      }
    };

    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [setSelectedDepId]);
}
