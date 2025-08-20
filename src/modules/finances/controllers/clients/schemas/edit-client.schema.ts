import z from "zod";
import { clientSchema } from "./client.schema";

export const editClientRequestParamsSchema = z.object({
  id: z.uuid({ message: "invalid_id" }),
});

export const editClientRequestBodySchema = z.object({
  name: z.string({ message: "invalid_name" }),
  email: z.email({ message: "invalid_email" }),
});

export const editClientResponseSchema = z.object({
  message: z.string(),
  data: clientSchema,
});
