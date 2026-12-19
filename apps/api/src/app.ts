import cors from "@fastify/cors";
import swagger from "@fastify/swagger";
import { APP_NAME } from "@meally/contracts";
import Fastify, { type FastifyInstance } from "fastify";
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
} from "fastify-type-provider-zod";
import { healthRoutes } from "./routes/v1/health.ts";

export interface BuildAppOptions {
  checkDb: () => Promise<void>;
  corsOrigin?: string;
  logger?: boolean;
}

export async function buildApp(opts: BuildAppOptions): Promise<FastifyInstance> {
  const app = Fastify({ logger: opts.logger ?? false });

  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  await app.register(cors, {
    origin: opts.corsOrigin ?? "http://localhost:5173",
    credentials: true,
  });

  await app.register(swagger, {
    openapi: {
      info: {
        title: `${APP_NAME} API`,
        version: "0.1.0",
      },
    },
    transform: jsonSchemaTransform,
  });

  app.get("/openapi.json", { schema: { hide: true } }, async () => app.swagger());

  await app.register(healthRoutes, {
    prefix: "/v1",
    checkDb: opts.checkDb,
  });

  return app;
}
