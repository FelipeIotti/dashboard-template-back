import z from "zod";
import { userSchema } from "./user.schema";

export const getByIdUserRequestParamsSchema = z.object({
  id: z.uuid({ message: "invalid_id" }),
});

export const getByIdUserResponseSchema = z.object({
  message: z.string(),
  data: userSchema,
});
