import GridLayout from "react-grid-layout";
import { useDashboardStore } from "../store/dashboardStore";
import WidgetContainer from "./WidgetContainer";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import TokenUsageWidget from "./widgets/TokenUsageWidget";
import LatencyWidget from "./widgets/LatencyWidget";
import CostWidget from "./widgets/CostWidget";




export default function Dashboard() {
  const widgets = useDashboardStore((s) => s.widgets);
  const layout = useDashboardStore((s) => s.layout);
  const setLayout = useDashboardStore((s) => s.setLayout);

  return (
    <div className="p-4">
      <GridLayout
        className="layout"
        layout={layout}
        width={1400}
        gridConfig={{
          cols: 16,
          rowHeight: 100,
        }}
        dragConfig={{
          handle: ".drag-handle",
        }}
        onLayoutChange={(newLayout) => setLayout([...newLayout])}
      >
        {widgets.map((widget) => (
            <div key={widget.id}>
                <WidgetContainer
                id={widget.id}
                title="Token Usage"
                >
                {widget.type === "tokenUsage" && <TokenUsageWidget />}
                {widget.type === "latency" && <LatencyWidget />}
                {widget.type === "cost" && <CostWidget />}
                </WidgetContainer>

            </div>
            ))}
      </GridLayout>
    </div>
  );
}

