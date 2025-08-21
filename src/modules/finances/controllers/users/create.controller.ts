import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaUsersRepository } from "../../repositories/users/prisma/prisma-users.repository";
import { CreateUserService } from "../../services/users/create.service";
import { createUserRequestBodySchema } from "./schemas/create-user.schema";

export async function createUserController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const { name, email, role, password, profile_picture } =
      createUserRequestBodySchema.parse(request.body);

    const usersRepository = new PrismaUsersRepository();
    const createUserService = new CreateUserService(usersRepository);

    const { user } = await createUserService.execute({
      name,
      email,
      role,
      password,
      profile_picture,
    });

    return reply.status(201).send({
      message: request.i18n.t("user_created"),
      data: user,
    });
  } catch (error) {
    throw error;
  }
}
