import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
  } from "recharts";
  import { useQuery } from "@tanstack/react-query";
  import { fetchCostAnalysis } from "../../services/MockApi";
  
  export default function CostWidget() {
    const { data, isLoading, isError } = useQuery({
      queryKey: ["costAnalysis"],
      queryFn: fetchCostAnalysis,
    });
  
    if (isLoading) {
      return (
        <div className="h-full flex items-center justify-center text-sm text-gray-500">
          Loading cost data...
        </div>
      );
    }
  
    if (isError || !data) {
      return (
        <div className="h-full flex items-center justify-center text-sm text-red-500">
          Failed to load cost data
        </div>
      );
    }
  
    return (
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="cost"
            nameKey="model_name"
            cx="50%"
            cy="50%"
            outerRadius="80%"
            label
          >
            {data.map((_, index) => (
              <Cell key={index} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    );
  }
  