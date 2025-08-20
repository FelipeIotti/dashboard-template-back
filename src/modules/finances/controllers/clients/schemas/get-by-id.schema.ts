import z from "zod";
import { clientSchema } from "./client.schema";

export const getByIdRequestParamsSchema = z.object({
  id: z.uuid({ message: "invalid_id" }),
});

export const getByIdResponseSchema = z.object({
  message: z.string(),
  data: clientSchema,
});
