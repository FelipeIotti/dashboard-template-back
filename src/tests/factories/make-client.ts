import { ClientDTO } from "@/modules/finances/dtos/client-DTO";
import { Client } from "@/modules/finances/entities/client";
import { UniqueEntityID } from "@/shared/entities/unique-entity-id";
import { faker } from "@faker-js/faker";

export function makeClient(
  override: Partial<ClientDTO> = {},
  id?: UniqueEntityID
) {
  const client = Client.create(
    {
      name: faker.person.fullName(),
      email: faker.internet.email(),
      ...override,
    },
    id
  );

  return client;
}
