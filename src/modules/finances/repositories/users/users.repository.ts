import { UniqueEntityID } from "@/shared/entities/unique-entity-id";
import { PaginationParams } from "@/shared/types/pagination-params";
import { User } from "../../entities/user";

export interface UsersRepository {
  findById(id: UniqueEntityID): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  list(params: PaginationParams): Promise<User[]>;
  create(data: User): Promise<User>;
  edit(data: User, id: UniqueEntityID): Promise<User>;
  delete(id: UniqueEntityID): Promise<void>;
}
