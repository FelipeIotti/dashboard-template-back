import { AppError } from "@/shared/errors/app-error";
import { ClientDTO } from "../../dtos/client-DTO";
import { Client } from "../../entities/client";
import { ClientsRepository } from "../../repositories/clients/clients.repository";

interface CreateClientServiceRequest {
  name: string;
  email: string;
}

interface CreateClientServiceResponse {
  client: ClientDTO;
}

export class CreateClientService {
  constructor(private clientsRepository: ClientsRepository) {}

  async execute({
    name,
    email,
  }: CreateClientServiceRequest): Promise<CreateClientServiceResponse> {
    const clientWithSameEmail = await this.clientsRepository.findByEmail(email);

    if (clientWithSameEmail) {
      throw new AppError({
        status: 400,
        message: "client_email_already_exist",
      });
    }

    const client = Client.create({
      name,
      email,
    });

    const clientCreated = await this.clientsRepository.create(client);

    return {
      client: clientCreated.data,
    };
  }
}
