import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaClientsRepository } from "../../repositories/clients/prisma/prisma-clients.repository";
import { GetByIdService } from "../../services/clients/get-by-id.service";
import { getByIdRequestSchema } from "./schemas/get-by-id.schema";

export async function getByIdController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const { id } = getByIdRequestSchema.parse(request.params);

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
