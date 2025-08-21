import { AppError } from "@/shared/errors/app-error";
import { compare } from "bcryptjs";
import { UserDTO } from "../../dtos/user-DTO";
import { UsersRepository } from "../../repositories/users/users.repository";

interface AuthenticateServiceRequestProps {
  email: string;
  password: string;
}

interface AuthenticateServiceResponseProps {
  user: UserDTO;
}

export class AuthenticateService {
  constructor(private usersRepository: UsersRepository) {}

  async execute({
    email,
    password,
  }: AuthenticateServiceRequestProps): Promise<AuthenticateServiceResponseProps> {
    const user = await this.usersRepository.findByEmail(email);

    if (!user) {
      throw new AppError({
        status: 400,
        message: "invalid_credentials",
      });
    }

    const doestPasswordMatches = await compare(password, user.password_hash);

    if (!doestPasswordMatches) {
      throw new AppError({
        status: 400,
        message: "invalid_credentials",
      });
    }

    return {
      user: user.data,
    };
  }
}
