import { z } from "zod";

export const HealthOkResponseSchema = z.object({
  status: z.literal("ok"),
  db: z.literal("up"),
  timestamp: z.string(),
});

export const HealthDegradedResponseSchema = z.object({
  status: z.literal("degraded"),
  db: z.literal("down"),
  timestamp: z.string(),
});

export const HealthResponseSchema = z.discriminatedUnion("status", [
  HealthOkResponseSchema,
  HealthDegradedResponseSchema,
]);

export type HealthOkResponse = z.infer<typeof HealthOkResponseSchema>;
export type HealthDegradedResponse = z.infer<typeof HealthDegradedResponseSchema>;
export type HealthResponse = z.infer<typeof HealthResponseSchema>;
