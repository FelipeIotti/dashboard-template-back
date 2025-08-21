import z from "zod";

export const clientSchema = z.object({
  id: z.uuid({ message: "invalid_id" }),
  name: z.string({ message: "invalid_name" }),
  email: z.email({ message: "invalid_email" }),
  created_at: z.date({ message: "invalid_date" }),
  updated_at: z.date({ message: "invalid_date" }).nullable(),
});
