import z from "zod";
import { clientSchema } from "./client.schema";

export const createClientRequestBodySchema = z.object({
  name: z.string({ message: "invalid_name" }),
  email: z.email({ message: "invalid_email" }),
});

export const createClientResponseSchema = z.object({
  message: z.string(),
  data: clientSchema,
});
