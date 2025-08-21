import { Role } from "@/modules/finances/dtos/role-enum";
import z from "zod";
import { userSchema } from "./user.schema";

export const editUserRequestParamsSchema = z.object({
  id: z.uuid({ message: "invalid_id" }),
});

export const editUserRequestBodySchema = z.object({
  name: z.string({ message: "invalid_name" }),
  email: z.email({ message: "invalid_email" }),
  role: z.enum(Role),
  profile_picture: z.string().nullable(),
});

export const editUserResponseSchema = z.object({
  message: z.string(),
  data: userSchema,
});
