import { UniqueEntityID } from "@/shared/entities/unique-entity-id";
import { AppError } from "@/shared/errors/app-error";
import { ClientDTO } from "../../dtos/client-DTO";
import { ClientsRepository } from "../../repositories/clients/clients.repository";

interface GetByIdServiceRequest {
  id: string;
}

interface GetByIdServiceResponse {
  client: ClientDTO;
}

export class GetByIdService {
  constructor(private clientsRepository: ClientsRepository) {}

  async execute({
    id,
  }: GetByIdServiceRequest): Promise<GetByIdServiceResponse> {
    const client = await this.clientsRepository.findById(
      new UniqueEntityID(id)
    );

    if (!client) {
      throw new AppError({
        status: 404,
        message: "client_not_found",
      });
    }

    return {
      client: client.data,
    };
  }
}
