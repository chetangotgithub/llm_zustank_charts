import { useEffect } from "react";
import Dashboard from "./components/Dashboard";
import { useDashboardStore } from "./store/dashboardStore";

export default function App() {
  const addWidget = useDashboardStore((s) => s.addWidget);
  const loadFromStorage = useDashboardStore((s) => s.loadFromStorage);

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="p-4 bg-white shadow flex gap-2">
        <button
          onClick={() => addWidget("tokenUsage")}
          className="bg-blue-600 text-white px-3 py-1 rounded"
        >
          Add Token Widget
        </button>
        <button
          onClick={() => addWidget("latency")}
          className="bg-green-600 text-white px-3 py-1 rounded"
        >
          Add Latency Widget
        </button>
        <button
          onClick={() => addWidget("cost")}
          className="bg-purple-600 text-white px-3 py-1 rounded"
        >
          Add Cost Widget
        </button>
      </header>

      <Dashboard />
    </div>
  );
}
