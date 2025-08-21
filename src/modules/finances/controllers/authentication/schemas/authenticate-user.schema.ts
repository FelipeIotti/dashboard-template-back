import z from "zod";

export const authenticateUserRequestBodySchema = z.object({
  email: z.email({ message: "invalid_email" }),
  password: z
    .string()
    .min(6, { message: "password_min_length" })
    .max(50, { message: "max_fifty_reached" })
    .regex(/[A-Z]/, { message: "password_uppercase_required" })
    .regex(/[0-9]/, { message: "password_number_required" })
    .regex(/[\W_]/, { message: "password_special_character_required" }),
});

export const authenticateUserResponseSchema = z.object({
  message: z.string(),
  data: z.object({
    token: z.string(),
    user: z.string(),
  }),
});
