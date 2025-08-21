import z from "zod";
import { userSchema } from "./user.schema";

export const listUsersRequestQuerySchema = z.object({
  page: z.coerce.number({ message: "invalid_page_number" }),
});

export const listUsersResponseSchema = z.object({
  data: z.array(userSchema),
});
