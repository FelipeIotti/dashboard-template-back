import { Role } from "@/modules/finances/dtos/role-enum";
import z from "zod";
import { userSchema } from "./user.schema";

export const createUserRequestBodySchema = z.object({
  name: z.string({ message: "invalid_name" }),
  email: z.email({ message: "invalid_email" }),
  password: z
    .string()
    .min(6, { message: "password_min_length" })
    .max(50, { message: "max_fifty_reached" })
    .regex(/[A-Z]/, { message: "password_uppercase_required" })
    .regex(/[0-9]/, { message: "password_number_required" })
    .regex(/[\W_]/, { message: "password_special_character_required" }),
  role: z.enum(Role),
  profile_picture: z.string().nullable(),
});

export const createUserResponseSchema = z.object({
  message: z.string(),
  data: userSchema,
});
