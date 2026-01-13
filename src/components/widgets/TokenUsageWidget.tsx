import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
  } from "recharts";
  import { useQuery } from "@tanstack/react-query";
  import { fetchTokenUsage } from "../../services/MockApi";
  
  export default function TokenUsageWidget() {
    const { data, isLoading, isError } = useQuery({
      queryKey: ["tokenUsage"],
      queryFn: fetchTokenUsage,
    });
  
    if (isLoading) {
      return (
        <div className="h-full flex items-center justify-center text-sm text-gray-500">
          Loading token usage...
        </div>
      );
    }
  
    if (isError || !data) {
      return (
        <div className="h-full flex items-center justify-center text-sm text-red-500">
          Failed to load data
        </div>
      );
    }
  
    return (
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="timestamp" hide />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="tokens"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    );
  }
  