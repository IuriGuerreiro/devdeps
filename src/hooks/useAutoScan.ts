import { useEffect } from "react";
import { invoke } from "@tauri-apps/api/core";
import { useDepStore } from "../store/useDepStore";
import { scanAllDependencies } from "../utils/scanAll";
import type { Platform } from "../types/dependency";

export function useAutoScan() {
  const hasScanned = useDepStore((s) => s.hasScanned);
  const setHasScanned = useDepStore((s) => s.setHasScanned);
  const setPlatform = useDepStore((s) => s.setPlatform);

  useEffect(() => {
    if (hasScanned) return;

    invoke<string>("get_platform").then(async (p) => {
      setPlatform(p as Platform);
      setHasScanned(true);
      await scanAllDependencies();
    });
  }, [hasScanned, setHasScanned, setPlatform]);
}
