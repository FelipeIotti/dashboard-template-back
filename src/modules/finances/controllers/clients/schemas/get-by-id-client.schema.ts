import z from "zod";
import { clientSchema } from "./client.schema";

export const getByIdClientRequestParamsSchema = z.object({
  id: z.uuid({ message: "invalid_id" }),
});

export const getByIdClientResponseSchema = z.object({
  message: z.string(),
  data: clientSchema,
});
