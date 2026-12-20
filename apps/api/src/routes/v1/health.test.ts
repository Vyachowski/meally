import { describe, expect, it } from "vitest";
import { buildApp } from "../../app.ts";
import { createDatabase, pingDatabase } from "../../db/client.ts";

const TEST_DB_URL =
  process.env.DATABASE_URL ?? "postgres://meally:meally_dev_password@127.0.0.1:5434/meally";
const TEST_CORS_ORIGIN = "http://localhost:5173";

describe("GET /v1/health", () => {
  it("returns 200 ok when PostgreSQL responds to SELECT 1", async () => {
    const { db, pool } = createDatabase(TEST_DB_URL);
    const app = await buildApp({
      checkDb: () => pingDatabase(db),
      corsOrigin: TEST_CORS_ORIGIN,
    });

    try {
      const res = await app.inject({
        method: "GET",
        url: "/v1/health",
      });

      expect(res.statusCode).toBe(200);
      expect(res.json()).toMatchObject({
        status: "ok",
        db: "up",
      });
    } finally {
      await app.close();
      await pool.end();
    }
  });

  it("returns 503 degraded when PostgreSQL is unreachable", async () => {
    const app = await buildApp({
      checkDb: async () => {
        throw new Error("connection refused");
      },
      corsOrigin: TEST_CORS_ORIGIN,
    });

    try {
      const res = await app.inject({
        method: "GET",
        url: "/v1/health",
      });

      expect(res.statusCode).toBe(503);
      expect(res.json()).toMatchObject({
        status: "degraded",
        db: "down",
      });
    } finally {
      await app.close();
    }
  });

  it("generates OpenAPI schema at GET /openapi.json", async () => {
    const app = await buildApp({
      checkDb: async () => {},
      corsOrigin: TEST_CORS_ORIGIN,
    });

    try {
      const res = await app.inject({
        method: "GET",
        url: "/openapi.json",
      });

      expect(res.statusCode).toBe(200);
      const spec = res.json() as { paths?: Record<string, unknown> };
      expect(spec.paths).toHaveProperty("/v1/health");
    } finally {
      await app.close();
    }
  });
});
