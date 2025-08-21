import { PaginationParams } from "@/shared/types/pagination-params";
import { UserDTO } from "../../dtos/user-DTO";
import { UsersRepository } from "../../repositories/users/users.repository";

interface ListUserServiceRequest {
  params: PaginationParams;
}

interface ListUserServiceResponse {
  users: UserDTO[];
}

export class ListUserService {
  constructor(private usersRepository: UsersRepository) {}

  async execute({
    params,
  }: ListUserServiceRequest): Promise<ListUserServiceResponse> {
    const users = await this.usersRepository.list(params);

    const usersFormatted = users.map((user) => user.data);

    return {
      users: usersFormatted,
    };
  }
}
