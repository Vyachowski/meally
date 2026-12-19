import { type HealthResponse, HealthResponseSchema } from "@meally/contracts";
import { queryOptions } from "@tanstack/react-query";
import { env } from "../env.ts";

async function fetchHealth(signal: AbortSignal): Promise<HealthResponse> {
  // 503 is a valid contract response (degraded), so the body is parsed for both codes.
  const res = await fetch(`${env.VITE_API_URL}/v1/health`, { signal });
  return HealthResponseSchema.parse(await res.json());
}

export const healthQuery = queryOptions({
  queryKey: ["health"],
  queryFn: ({ signal }) => fetchHealth(signal),
  refetchInterval: 5_000,
  retry: false,
});
