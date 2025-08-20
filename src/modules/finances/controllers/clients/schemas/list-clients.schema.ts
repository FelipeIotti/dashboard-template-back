import z from "zod";
import { clientSchema } from "./client.schema";

export const listClientsRequestQuerySchema = z.object({
  page: z.coerce.number(),
});

export const listClientsResponseSchema = z.object({
  data: z.array(clientSchema),
});
