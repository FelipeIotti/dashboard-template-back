import { Client } from "@/modules/finances/entities/client";
import { ClientsRepository } from "@/modules/finances/repositories/clients/clients.repository";
import { UniqueEntityID } from "@/shared/entities/unique-entity-id";
import { PaginationParams } from "@/shared/types/pagination-params";

export class InMemoryClientsRepository implements ClientsRepository {
  public items: Client[] = [];

  constructor() {}

  async findById(id: UniqueEntityID): Promise<Client | null> {
    const client = this.items.find(
      (item) => item.id.toString() === id.toString()
    );

    if (!client) {
      return null;
    }

    return client;
  }

  async findByEmail(email: string): Promise<Client | null> {
    const client = this.items.find((item) => item.email === email);

    if (!client) {
      return null;
    }

    return client;
  }

  async list({ page }: PaginationParams): Promise<Client[]> {
    const clients = this.items.slice((page - 1) * 20, page * 20);

    return clients;
  }

  async create(data: Client): Promise<Client> {
    this.items.push(data);

    return data;
  }

  async edit(data: Client, id: UniqueEntityID): Promise<Client> {
    const itemIndex = this.items.findIndex(
      (item) => item.id.toString() === id.toString()
    );

    this.items[itemIndex] = data;

    return data;
  }

  async delete(id: UniqueEntityID) {
    const itemIndex = this.items.findIndex(
      (item) => item.id.toString() === id.toString()
    );

    if (itemIndex >= 0) {
      this.items.splice(itemIndex, 1);
    }
  }
}
