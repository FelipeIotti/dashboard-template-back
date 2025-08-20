import z from "zod";
import { clientSchema } from "./client.schema";

export const getByIdRequestSchema = z.object({
  id: z.uuid({ message: "invalid_id" }),
});

export const getByIdResponseSchema = z.object({
  message: z.string(),
  data: clientSchema,
});
