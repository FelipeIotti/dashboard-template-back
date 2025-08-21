import { UniqueEntityID } from "@/shared/entities/unique-entity-id";
import { AppError } from "@/shared/errors/app-error";
import { Role } from "../../dtos/role-enum";
import { UserDTO } from "../../dtos/user-DTO";
import { UsersRepository } from "../../repositories/users/users.repository";

interface EditUserServiceRequest {
  id: string;
  name: string;
  email: string;
  profile_picture: string | null;
  role: Role;
}

interface EditUserServiceResponse {
  user: UserDTO;
}

export class EditUserService {
  constructor(private usersRepository: UsersRepository) {}

  async execute({
    id,
    name,
    email,
    profile_picture,
    role,
  }: EditUserServiceRequest): Promise<EditUserServiceResponse> {
    const idFormatted = new UniqueEntityID(id);

    const userExist = await this.usersRepository.findById(idFormatted);

    if (!userExist) {
      throw new AppError({
        status: 400,
        message: "user_not_exist",
      });
    }

    const userWithSameEmail = await this.usersRepository.findByEmail(email);

    if (userWithSameEmail && userExist.email !== userWithSameEmail.email) {
      throw new AppError({
        status: 400,
        message: "user_email_already_exist",
      });
    }
    userExist.name = name;
    userExist.email = email;
    userExist.profilePicture = profile_picture;
    userExist.role = role;

    const userEdited = await this.usersRepository.edit(userExist, idFormatted);

    return {
      user: userEdited.data,
    };
  }
}
