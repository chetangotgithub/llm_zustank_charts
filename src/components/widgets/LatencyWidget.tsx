import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
  } from "recharts";
  import { useQuery } from "@tanstack/react-query";
  import { fetchLatencyDistribution } from "../../services/MockApi";
  
  export default function LatencyWidget() {
    const { data, isLoading, isError } = useQuery({
      queryKey: ["latencyDistribution"],
      queryFn: fetchLatencyDistribution,
    });
  
    if (isLoading) {
      return (
        <div className="h-full flex items-center justify-center text-sm text-gray-500">
          Loading latency data...
        </div>
      );
    }
  
    if (isError || !data) {
      return (
        <div className="h-full flex items-center justify-center text-sm text-red-500">
          Failed to load latency data
        </div>
      );
    }
  
    return (
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="latency_ms" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="request_count" />
        </BarChart>
      </ResponsiveContainer>
    );
  }
  