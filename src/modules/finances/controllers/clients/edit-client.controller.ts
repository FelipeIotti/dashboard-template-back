import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaClientsRepository } from "../../repositories/clients/prisma/prisma-clients.repository";
import { EditClientService } from "../../services/clients/edit.service";
import {
  editClientRequestBodySchema,
  editClientRequestParamsSchema,
} from "./schemas/edit-client.schema";

export async function editClientController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const { id } = editClientRequestParamsSchema.parse(request.params);
    const { name, email } = editClientRequestBodySchema.parse(request.body);

    const clientsRepository = new PrismaClientsRepository();
    const editClientService = new EditClientService(clientsRepository);

    const { client } = await editClientService.execute({ name, email, id });

    return reply.status(201).send({
      message: request.i18n.t("client_edited"),
      data: client,
    });
  } catch (error) {
    throw error;
  }
}
