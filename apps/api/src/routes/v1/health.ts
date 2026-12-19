import { HealthDegradedResponseSchema, HealthOkResponseSchema } from "@meally/contracts";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";

export interface HealthRoutesOptions {
  checkDb: () => Promise<void>;
}

export const healthRoutes: FastifyPluginAsyncZod<HealthRoutesOptions> = async (app, opts) => {
  app.get(
    "/health",
    {
      schema: {
        tags: ["System"],
        summary: "Readiness check including PostgreSQL connectivity",
        response: {
          200: HealthOkResponseSchema,
          503: HealthDegradedResponseSchema,
        },
      },
    },
    async (req, reply) => {
      const timestamp = new Date().toISOString();
      try {
        await opts.checkDb();
        return reply.code(200).send({
          status: "ok",
          db: "up",
          timestamp,
        });
      } catch (err) {
        req.log.error({ err }, "Database readiness check failed");
        return reply.code(503).send({
          status: "degraded",
          db: "down",
          timestamp,
        });
      }
    },
  );
};
