import { useQuery } from "@tanstack/react-query";
import { healthQuery } from "../api/health.ts";

export function HomePage() {
  const { data, isPending, isError } = useQuery(healthQuery);

  let label = "Проверяем…";
  if (isError) label = "API: недоступен";
  else if (!isPending) label = data.status === "ok" ? "API: ok, DB: up" : "API: degraded, DB: down";

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-6">
      <h1 className="text-3xl font-semibold">Meally</h1>
      <p role="status" className="font-mono text-sm">
        {label}
      </p>
    </main>
  );
}
