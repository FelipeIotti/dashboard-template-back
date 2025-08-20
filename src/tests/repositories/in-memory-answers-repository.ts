import { ClientDTO } from "@/modules/finances/dtos/client-DTO";
import { Client } from "@/modules/finances/entities/client";
import { ClientsRepository } from "@/modules/finances/repositories/clients/clients.repository";
import { UniqueEntityID } from "@/shared/entities/unique-entity-id";
import { PaginationParams } from "@/shared/types/pagination-params";

export class InMemoryClientsRepository implements ClientsRepository {
  public items: ClientDTO[] = [];

  constructor() {}

  async findById(id: UniqueEntityID): Promise<ClientDTO | null> {
    const client = this.items.find((item) => item.id === id.toString());

    if (!client) {
      return null;
    }

    return client;
  }

  async findByEmail(email: string): Promise<ClientDTO | null> {
    const client = this.items.find((item) => item.email === email);

    if (!client) {
      return null;
    }

    return client;
  }

  async list({ page }: PaginationParams): Promise<ClientDTO[]> {
    const clients = this.items.slice((page - 1) * 20, page * 20);

    return clients;
  }

  async create(data: Client): Promise<ClientDTO> {
    this.items.push(data.data);

    return data.data;
  }

  async edit(data: Client, id: UniqueEntityID): Promise<ClientDTO> {
    const itemIndex = this.items.findIndex((item) => item.id === id.toString());

    this.items[itemIndex] = data.data;

    return data.data;
  }

  async delete(id: UniqueEntityID) {
    const itemIndex = this.items.findIndex((item) => item.id === id.toString());

    if (itemIndex >= 0) {
      this.items.splice(itemIndex, 1);
    }
  }
}
