export type WeightGoal = "lose" | "maintain" | "gain";

export const APP_NAME = "Meally";

export {
  type HealthDegradedResponse,
  HealthDegradedResponseSchema,
  type HealthOkResponse,
  HealthOkResponseSchema,
  type HealthResponse,
  HealthResponseSchema,
} from "./health.ts";
