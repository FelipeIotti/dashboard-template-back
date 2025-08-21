import { Role } from "./role-enum";

export interface UserDTO {
  id?: string;
  name: string;
  email: string;
  password_hash: string;
  profile_picture: string | null;
  role: Role;
  created_at: Date;
  updated_at: Date | null;
}
