import { PaginationParams } from "@/shared/types/pagination-params";
import { ClientDTO } from "../../dtos/client-DTO";
import { ClientsRepository } from "../../repositories/clients/clients.repository";

interface ListClientServiceRequest {
  params: PaginationParams;
}

interface ListClientServiceResponse {
  clients: ClientDTO[];
}

export class ListClientService {
  constructor(private clientsRepository: ClientsRepository) {}

  async execute({
    params,
  }: ListClientServiceRequest): Promise<ListClientServiceResponse> {
    const clients = await this.clientsRepository.list(params);

    const clientsFormatted = clients.map((client) => client.data);

    return {
      clients: clientsFormatted,
    };
  }
}
