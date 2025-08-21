import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaClientsRepository } from "../../repositories/clients/prisma/prisma-clients.repository";
import { DeleteClientService } from "../../services/clients/delete.service";
import { deleteClientRequestParamsSchema } from "./schemas/delete-client.schema";

export async function deleteClientController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const { id } = deleteClientRequestParamsSchema.parse(request.params);

    const clientsRepository = new PrismaClientsRepository();
    const deleteClientService = new DeleteClientService(clientsRepository);

    await deleteClientService.execute({ id });

    return reply.status(201).send({
      message: request.i18n.t("client_deleted"),
    });
  } catch (error) {
    throw error;
  }
}
