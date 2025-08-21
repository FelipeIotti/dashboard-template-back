import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaClientsRepository } from "../../repositories/clients/prisma/prisma-clients.repository";
import { CreateClientService } from "../../services/clients/create.service";
import { createClientRequestBodySchema } from "./schemas/create-client.schema";

export async function createClientController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const { name, email } = createClientRequestBodySchema.parse(request.body);

    const clientsRepository = new PrismaClientsRepository();
    const createClientService = new CreateClientService(clientsRepository);

    const { client } = await createClientService.execute({ name, email });

    return reply.status(201).send({
      message: request.i18n.t("client_created"),
      data: client,
    });
  } catch (error) {
    throw error;
  }
}
