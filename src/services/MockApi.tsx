// Simulate network delay
const delay = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms));
  
  /* ---------------- Token Usage ---------------- */
  
  export interface TokenUsageData {
    timestamp: string;
    tokens: number;
  }
  
  export async function fetchTokenUsage(): Promise<TokenUsageData[]> {
    await delay(800);
  
    return [
      { timestamp: "2023-10-01T10:00:00Z", tokens: 1200 },
      { timestamp: "2023-10-01T10:05:00Z", tokens: 1500 },
      { timestamp: "2023-10-01T10:10:00Z", tokens: 1350 },
      { timestamp: "2023-10-01T10:15:00Z", tokens: 1600 },
    ];
  }
  
  /* ---------------- Latency ---------------- */
  
  export interface LatencyData {
    latency_ms: number;
    request_count: number;
  }
  
  export async function fetchLatencyDistribution(): Promise<LatencyData[]> {
    await delay(700);
  
    return [
      { latency_ms: 100, request_count: 50 },
      { latency_ms: 200, request_count: 120 },
      { latency_ms: 300, request_count: 80 },
      { latency_ms: 400, request_count: 30 },
    ];
  }
  
  /* ---------------- Cost ---------------- */
  
  export interface CostData {
    model_name: string;
    cost: number;
    [key: string]: string | number;
  }
  
  export async function fetchCostAnalysis(): Promise<CostData[]> {
    await delay(900);
  
    return [
      { model_name: "GPT-4", cost: 450.75 },
      { model_name: "Claude 2", cost: 320.5 },
      { model_name: "Llama 2", cost: 150.25 },
    ];
  }