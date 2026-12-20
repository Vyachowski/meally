import { buildApp } from "./app.ts";
import { createDatabase, pingDatabase } from "./db/client.ts";
import { parseEnv } from "./env.ts";

const env = parseEnv(process.env);
const { db, pool } = createDatabase(env.DATABASE_URL);

const app = await buildApp({
  checkDb: () => pingDatabase(db),
  corsOrigin: env.CORS_ORIGIN,
  logger: true,
});

// Without a listener, an idle client's connection loss (e.g. DB restart) crashes the process.
pool.on("error", (err) => {
  app.log.warn({ err }, "Idle PostgreSQL client error");
});

app.addHook("onClose", async () => {
  await pool.end();
});

const shutdown = async (signal: string) => {
  app.log.info({ signal }, "Shutting down gracefully");
  await app.close();
  process.exit(0);
};

process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));

await app.listen({ host: "0.0.0.0", port: env.PORT });
