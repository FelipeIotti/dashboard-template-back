import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaUsersRepository } from "../../repositories/users/prisma/prisma-users.repository";
import { ListUserService } from "../../services/users/list.service";
import { listUsersRequestQuerySchema } from "./schemas/list-user.schema";

export async function listUserController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const { page } = listUsersRequestQuerySchema.parse(request.query);

    const usersRepository = new PrismaUsersRepository();
    const listUserService = new ListUserService(usersRepository);

    const { users } = await listUserService.execute({ params: { page } });

    return reply.status(201).send({
      data: users,
    });
  } catch (error) {
    throw error;
  }
}
