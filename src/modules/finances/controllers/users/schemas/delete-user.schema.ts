import z from "zod";

export const deleteUserRequestParamsSchema = z.object({
  id: z.uuid({ message: "invalid_id" }),
});

export const deleteUserResponseSchema = z.object({
  message: z.string(),
});
