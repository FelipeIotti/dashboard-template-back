import { UniqueEntityID } from "@/shared/entities/unique-entity-id";
import { AppError } from "@/shared/errors/app-error";
import { UserDTO } from "../../dtos/user-DTO";
import { UsersRepository } from "../../repositories/users/users.repository";

interface GetByIdServiceRequest {
  id: string;
}

interface GetByIdServiceResponse {
  user: UserDTO;
}

export class GetByIdService {
  constructor(private usersRepository: UsersRepository) {}

  async execute({
    id,
  }: GetByIdServiceRequest): Promise<GetByIdServiceResponse> {
    const user = await this.usersRepository.findById(new UniqueEntityID(id));

    if (!user) {
      throw new AppError({
        status: 404,
        message: "user_not_found",
      });
    }

    return {
      user: user.data,
    };
  }
}
