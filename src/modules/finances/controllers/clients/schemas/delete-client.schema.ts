import z from "zod";

export const deleteClientRequestParamsSchema = z.object({
  id: z.uuid({ message: "invalid_id" }),
});

export const deleteClientResponseSchema = z.object({
  message: z.string(),
});
