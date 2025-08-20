import { UniqueEntityID } from "@/shared/entities/unique-entity-id";
import { PaginationParams } from "@/shared/types/pagination-params";

import { Client } from "../../entities/client";

export interface ClientsRepository {
  findById(id: UniqueEntityID): Promise<Client | null>;
  findByEmail(email: string): Promise<Client | null>;
  list(params: PaginationParams): Promise<Client[]>;
  create(data: Client): Promise<Client>;
  edit(data: Client, id: UniqueEntityID): Promise<Client>;
  delete(id: UniqueEntityID): Promise<void>;
}
