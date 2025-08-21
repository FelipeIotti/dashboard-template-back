import { AppError } from "@/shared/errors/app-error";
import { hash } from "bcryptjs";
import { Role } from "../../dtos/role-enum";
import { UserDTO } from "../../dtos/user-DTO";
import { User } from "../../entities/user";
import { UsersRepository } from "../../repositories/users/users.repository";

interface CreateUserServiceRequest {
  name: string;
  email: string;
  password: string;
  profile_picture: string | null;
  role: Role;
}

interface CreateUserServiceResponse {
  user: UserDTO;
}

export class CreateUserService {
  constructor(private usersRepository: UsersRepository) {}

  async execute({
    name,
    email,
    profile_picture,
    password,
    role,
  }: CreateUserServiceRequest): Promise<CreateUserServiceResponse> {
    const userWithSameEmail = await this.usersRepository.findByEmail(email);

    if (userWithSameEmail) {
      throw new AppError({
        status: 400,
        message: "user_email_already_exist",
      });
    }

    const password_hash = await hash(password, 6);

    const user = User.create({
      name,
      email,
      password_hash,
      profile_picture,
      role,
    });

    const userCreated = await this.usersRepository.create(user);

    return {
      user: userCreated.data,
    };
  }
}
