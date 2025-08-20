import { ClientDTO } from "@/modules/finances/dtos/client-DTO";
import { Client } from "@/modules/finances/entities/client";
import { UniqueEntityID } from "@/shared/entities/unique-entity-id";
import { prisma } from "@/shared/lib";
import { PaginationParams } from "@/shared/types/pagination-params";
import { ClientsRepository } from "../clients.repository";

export class PrismaClientsRepository implements ClientsRepository {
  async findById(id: UniqueEntityID): Promise<ClientDTO | null> {
    const client = await prisma.client.findUnique({
      where: {
        id: id.toString(),
      },
    });

    if (!client) return null;

    return client;
  }

  async findByEmail(email: string): Promise<ClientDTO | null> {
    const client = await prisma.client.findUnique({
      where: {
        email: email,
      },
    });

    if (!client) return null;

    return client;
  }

  async list(params: PaginationParams): Promise<ClientDTO[]> {
    const clients = await prisma.client.findMany({
      skip: (params.page - 1) * 20,
      take: 20,
    });

    return clients;
  }

  async create(data: Client): Promise<ClientDTO> {
    const client = await prisma.client.create({
      data: {
        name: data.name,
        email: data.email,
        created_at: data.createdAt,
        updated_at: data.updatedAt,
      },
    });

    return client;
  }

  async edit(data: Client, id: UniqueEntityID): Promise<ClientDTO> {
    const client = await prisma.client.update({
      where: {
        id: id.toString(),
      },
      data: {
        name: data.name,
        email: data.email,
        created_at: data.createdAt,
        updated_at: data.updatedAt,
      },
    });

    return client;
  }

  async delete(id: UniqueEntityID) {
    await prisma.client.delete({
      where: {
        id: id.toString(),
      },
    });
  }
}
