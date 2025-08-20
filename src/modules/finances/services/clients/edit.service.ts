import { UniqueEntityID } from "@/shared/entities/unique-entity-id";
import { AppError } from "@/shared/errors/app-error";
import { ClientDTO } from "../../dtos/client-DTO";
import { ClientsRepository } from "../../repositories/clients/clients.repository";

interface EditClientServiceRequest {
  id: string;
  name: string;
  email: string;
}

interface EditClientServiceResponse {
  client: ClientDTO;
}

export class EditClientService {
  constructor(private clientsRepository: ClientsRepository) {}

  async execute({
    id,
    name,
    email,
  }: EditClientServiceRequest): Promise<EditClientServiceResponse> {
    const idFormatted = new UniqueEntityID(id);

    const clientExist = await this.clientsRepository.findById(idFormatted);

    if (!clientExist) {
      throw new AppError({
        status: 400,
        message: "client_not_exist",
      });
    }

    const clientWithSameEmail = await this.clientsRepository.findByEmail(email);

    if (
      clientWithSameEmail &&
      clientExist.email !== clientWithSameEmail.email
    ) {
      throw new AppError({
        status: 400,
        message: "client_email_already_exist",
      });
    }
    clientExist.name = name;
    clientExist.email = email;

    const clientEdited = await this.clientsRepository.edit(
      clientExist,
      idFormatted
    );

    return {
      client: clientEdited.data,
    };
  }
}
