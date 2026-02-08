import { create } from "zustand";
import type { DependencyState, DependencyStatus, Platform } from "../types/dependency";

interface DepStore {
  platform: Platform;
  setPlatform: (p: Platform) => void;

  states: Record<string, DependencyState>;
  setStatus: (id: string, status: DependencyStatus) => void;
  setVersion: (id: string, version: string | null) => void;
  setError: (id: string, error: string | null) => void;
  setState: (id: string, state: Partial<DependencyState>) => void;

  search: string;
  setSearch: (s: string) => void;

  activeCategory: string | null;
  setActiveCategory: (c: string | null) => void;
}

const defaultState: DependencyState = {
  status: "unknown",
  version: null,
  error: null,
};

export const useDepStore = create<DepStore>((set) => ({
  platform: "windows",
  setPlatform: (p) => set({ platform: p }),

  states: {},
  setStatus: (id, status) =>
    set((s) => ({
      states: {
        ...s.states,
        [id]: { ...(s.states[id] ?? defaultState), status },
      },
    })),
  setVersion: (id, version) =>
    set((s) => ({
      states: {
        ...s.states,
        [id]: { ...(s.states[id] ?? defaultState), version },
      },
    })),
  setError: (id, error) =>
    set((s) => ({
      states: {
        ...s.states,
        [id]: { ...(s.states[id] ?? defaultState), error },
      },
    })),
  setState: (id, partial) =>
    set((s) => ({
      states: {
        ...s.states,
        [id]: { ...(s.states[id] ?? defaultState), ...partial },
      },
    })),

  search: "",
  setSearch: (search) => set({ search }),

  activeCategory: null,
  setActiveCategory: (activeCategory) => set({ activeCategory }),
}));
