import { Client } from "@/modules/finances/entities/client";
import { UniqueEntityID } from "@/shared/entities/unique-entity-id";
import { prisma } from "@/shared/lib";
import { PaginationParams } from "@/shared/types/pagination-params";
import { ClientMapper } from "../clients.mapper";
import { ClientsRepository } from "../clients.repository";

export class PrismaClientsRepository implements ClientsRepository {
  async findById(id: UniqueEntityID): Promise<Client | null> {
    const client = await prisma.client.findUnique({
      where: {
        id: id.toString(),
      },
    });

    if (!client) return null;

    return ClientMapper.toDomain(client);
  }

  async findByEmail(email: string): Promise<Client | null> {
    const client = await prisma.client.findUnique({
      where: {
        email: email,
      },
    });

    if (!client) return null;

    return ClientMapper.toDomain(client);
  }

  async list(params: PaginationParams): Promise<Client[]> {
    const clients = await prisma.client.findMany({
      skip: (params.page - 1) * 20,
      take: 20,
    });

    return ClientMapper.toDomain(clients);
  }

  async create(data: Client): Promise<Client> {
    const client = await prisma.client.create({
      data: {
        id: data.id.toString(),
        name: data.name,
        email: data.email,
        created_at: data.createdAt,
        updated_at: null,
      },
    });

    return ClientMapper.toDomain(client);
  }

  async edit(data: Client, id: UniqueEntityID): Promise<Client> {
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

    return ClientMapper.toDomain(client);
  }

  async delete(id: UniqueEntityID) {
    await prisma.client.delete({
      where: {
        id: id.toString(),
      },
    });
  }
}
