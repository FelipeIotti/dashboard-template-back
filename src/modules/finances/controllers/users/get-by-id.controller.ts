import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaUsersRepository } from "../../repositories/users/prisma/prisma-users.repository";
import { GetByIdService } from "../../services/users/get-by-id.service";
import { getByIdUserRequestParamsSchema } from "./schemas/get-by-id-user.schema";

export async function getByIdUserController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const { id } = getByIdUserRequestParamsSchema.parse(request.params);

    const usersRepository = new PrismaUsersRepository();
    const getByIdService = new GetByIdService(usersRepository);

    const { user } = await getByIdService.execute({ id });

    return reply.status(201).send({
      data: user,
    });
  } catch (error) {
    throw error;
  }
}
