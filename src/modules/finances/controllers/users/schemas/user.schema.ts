import { Role } from "@/modules/finances/dtos/role-enum";
import z from "zod";

export const userSchema = z.object({
  id: z.uuid({ message: "invalid_id" }),
  name: z.string({ message: "invalid_name" }),
  email: z.email({ message: "invalid_email" }),
  role: z.enum(Role, { message: "invalid_role" }),
  profile_picture: z.string({ message: "invalid_link" }).nullable(),
  created_at: z.date({ message: "invalid_date" }),
  updated_at: z.date({ message: "invalid_date" }).nullable(),
});
