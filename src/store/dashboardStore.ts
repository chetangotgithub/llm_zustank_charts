import { create } from "zustand";
import type { DashboardWidget, GridLayoutItem, WidgetType } from "../types/dashboard";

const STORAGE_KEY = "llm-dashboard-state";

interface DashboardState {
  widgets: DashboardWidget[];
  layout: GridLayoutItem[];

  addWidget: (type: WidgetType) => void;
  removeWidget: (id: string) => void;
  setLayout: (layout: GridLayoutItem[]) => void;
  loadFromStorage: () => void;
}

export const useDashboardStore = create<DashboardState>((set, get) => ({
  widgets: [],
  layout: [],

  addWidget: (type) =>
    set((state) => {
      const id = crypto.randomUUID();

      const nextState = {
        widgets: [...state.widgets, { id, type }],
        layout: [
          ...state.layout,
          { i: id, x: 0, y: Infinity, w: 4, h: 3 },
        ],
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
      return nextState;
    }),

  removeWidget: (id) =>
    set((state) => {
      const nextState = {
        widgets: state.widgets.filter((w) => w.id !== id),
        layout: state.layout.filter((l) => l.i !== id),
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
      return nextState;
    }),

  setLayout: (layout) =>
    set((state) => {
      const nextState = { ...state, layout };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
      return nextState;
    }),

  loadFromStorage: () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return;

    try {
      const parsed = JSON.parse(stored);
      set(parsed);
    } catch {
      console.error("Failed to parse dashboard state");
    }
  },
}));
