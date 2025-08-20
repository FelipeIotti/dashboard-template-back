import { UniqueEntityID } from "@/shared/entities/unique-entity-id";
import { AppError } from "@/shared/errors/app-error";
import { ClientsRepository } from "../../repositories/clients/clients.repository";

interface DeleteClientServiceRequest {
  id: string;
}

export class DeleteClientService {
  constructor(private clientsRepository: ClientsRepository) {}

  async execute({ id }: DeleteClientServiceRequest): Promise<void> {
    const idFormatted = new UniqueEntityID(id);

    const clientExist = await this.clientsRepository.findById(idFormatted);

    if (!clientExist) {
      throw new AppError({
        status: 400,
        message: "client_not_exist",
      });
    }

    await this.clientsRepository.delete(idFormatted);

    return;
  }
}
