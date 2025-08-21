import { UniqueEntityID } from "@/shared/entities/unique-entity-id";
import { AppError } from "@/shared/errors/app-error";
import { UsersRepository } from "../../repositories/users/users.repository";

interface DeleteUserServiceRequest {
  id: string;
}

export class DeleteUserService {
  constructor(private usersRepository: UsersRepository) {}

  async execute({ id }: DeleteUserServiceRequest): Promise<void> {
    const idFormatted = new UniqueEntityID(id);

    const userExist = await this.usersRepository.findById(idFormatted);

    if (!userExist) {
      throw new AppError({
        status: 400,
        message: "user_not_exist",
      });
    }

    await this.usersRepository.delete(idFormatted);

    return;
  }
}
