import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaUsersRepository } from "../../repositories/users/prisma/prisma-users.repository";
import { EditUserService } from "../../services/users/edit.service";
import {
  editUserRequestBodySchema,
  editUserRequestParamsSchema,
} from "./schemas/edit-user.schema";

export async function editUserController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const { id } = editUserRequestParamsSchema.parse(request.params);
    const { name, email, profile_picture, role } =
      editUserRequestBodySchema.parse(request.body);

    const usersRepository = new PrismaUsersRepository();
    const editUserService = new EditUserService(usersRepository);

    const { user } = await editUserService.execute({
      name,
      email,
      id,
      profile_picture,
      role,
    });

    return reply.status(201).send({
      message: request.i18n.t("user_edited"),
      data: user,
    });
  } catch (error) {
    throw error;
  }
}
