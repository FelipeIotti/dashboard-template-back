import z from "zod";

export const clientSchema = z.object({
  id: z.uuid(),
  name: z.string({ message: "invalid_name" }),
  email: z.email({ message: "invalid_email" }),
  created_at: z.date(),
  updated_at: z.date().nullable(),
});
