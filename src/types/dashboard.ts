export type WidgetType =
  | "tokenUsage"
  | "latency"
  | "cost";

export interface DashboardWidget {
  id: string;
  type: WidgetType;
}

export interface GridLayoutItem {
  i: string; // widget id
  x: number;
  y: number;
  w: number;
  h: number;
}
