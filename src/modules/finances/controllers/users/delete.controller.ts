import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaUsersRepository } from "../../repositories/users/prisma/prisma-users.repository";
import { DeleteUserService } from "../../services/users/delete.service";
import { deleteUserRequestParamsSchema } from "./schemas/delete-user.schema";

export async function deleteUserController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const { id } = deleteUserRequestParamsSchema.parse(request.params);

    const usersRepository = new PrismaUsersRepository();
    const deleteUserService = new DeleteUserService(usersRepository);

    await deleteUserService.execute({ id });

    return reply.status(201).send({
      message: request.i18n.t("user_deleted"),
    });
  } catch (error) {
    throw error;
  }
}
