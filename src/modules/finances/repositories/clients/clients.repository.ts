import { UniqueEntityID } from "@/shared/entities/unique-entity-id";
import { PaginationParams } from "@/shared/types/pagination-params";
import { ClientDTO } from "../../dtos/client-DTO";
import { Client } from "../../entities/client";

export interface ClientsRepository {
  findById(id: UniqueEntityID): Promise<ClientDTO | null>;
  findByEmail(email: string): Promise<ClientDTO | null>;
  list(params: PaginationParams): Promise<ClientDTO[]>;
  create(data: Client): Promise<ClientDTO>;
  edit(data: Client, id: UniqueEntityID): Promise<ClientDTO>;
  delete(id: UniqueEntityID): Promise<void>;
}
