import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaClientsRepository } from "../../repositories/clients/prisma/prisma-clients.repository";
import { GetByIdService } from "../../services/clients/get-by-id.service";
import { getByIdClientRequestParamsSchema } from "./schemas/get-by-id-client.schema";

export async function getByIdClientController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const { id } = getByIdClientRequestParamsSchema.parse(request.params);

    const clientsRepository = new PrismaClientsRepository();
    const getByIdService = new GetByIdService(clientsRepository);

    const { client } = await getByIdService.execute({ id });

    return reply.status(201).send({
      data: client,
    });
  } catch (error) {
    throw error;
  }
}
