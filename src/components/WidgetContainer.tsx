import type { ReactNode } from "react";
import { useDashboardStore } from "../store/dashboardStore";

interface WidgetContainerProps {
  id: string;
  title: string;
  children: ReactNode;
}

export default function WidgetContainer({
  id,
  title,
  children,
}: WidgetContainerProps) {
  const removeWidget = useDashboardStore((s) => s.removeWidget);

  return (
    <div className="h-full bg-white border rounded shadow flex flex-col">
      {/* Header (Drag Handle) */}
      <div className="drag-handle flex items-center justify-between bg-gray-100 px-2 py-1 text-sm font-semibold cursor-move">
        <span>{title}</span>
        <button
          onClick={() => removeWidget(id)}
          className="text-gray-500 hover:text-red-600"
        >
          ✕
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 p-2 overflow-hidden">
        {children}
      </div>
    </div>
  );
}
