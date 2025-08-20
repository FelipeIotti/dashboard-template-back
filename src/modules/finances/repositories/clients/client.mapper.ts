// ...existing code...
import { Client } from "@/modules/finances/entities/client";
import { UniqueEntityID } from "@/shared/entities/unique-entity-id";
import { Optional } from "@/shared/types/optional";
import { Client as PrismaClientModel } from "generated/prisma";

export class ClientMapper {
  public static toDomain(record: PrismaClientModel): Client;
  public static toDomain(records: PrismaClientModel[]): Client[];
  public static toDomain(
    recordOrRecords: PrismaClientModel | PrismaClientModel[]
  ): Client | Client[] {
    if (Array.isArray(recordOrRecords)) {
      return recordOrRecords.map((r) => ClientMapper.toDomainSingle(r));
    }
    return ClientMapper.toDomainSingle(recordOrRecords);
  }

  private static toDomainSingle(record: PrismaClientModel): Client {
    return Client.create(
      {
        name: record.name,
        email: record.email,
        created_at: record.created_at,
        updated_at: record.updated_at ?? null,
      },
      new UniqueEntityID(record.id)
    );
  }

  // overloads for toPersistence: single or array
  public static toPersistence(
    client: Client
  ): Optional<PrismaClientModel, "updated_at">;
  public static toPersistence(
    clients: Client[]
  ): Optional<PrismaClientModel, "updated_at">[];
  public static toPersistence(
    clientOrClients: Client | Client[]
  ):
    | Optional<PrismaClientModel, "updated_at">
    | Optional<PrismaClientModel, "updated_at">[] {
    if (Array.isArray(clientOrClients)) {
      return clientOrClients.map((c) => ClientMapper.toPersistenceSingle(c));
    }
    return ClientMapper.toPersistenceSingle(clientOrClients);
  }

  private static toPersistenceSingle(
    client: Client
  ): Optional<PrismaClientModel, "updated_at"> {
    return {
      id: client.id?.toString?.() ?? undefined,
      name: client.name,
      email: client.email,
      created_at: client.createdAt,
      updated_at: client.updatedAt,
    };
  }
}
