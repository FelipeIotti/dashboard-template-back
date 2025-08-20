import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaClientsRepository } from "../../repositories/clients/prisma/prisma-clients.repository";
import { ListClientService } from "../../services/clients/list.service";
import { listClientsRequestQuerySchema } from "./schemas/list-clients.schema";

export async function listClientController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const { page } = listClientsRequestQuerySchema.parse(request.query);

    const clientsRepository = new PrismaClientsRepository();
    const listClientService = new ListClientService(clientsRepository);

    const { clients } = await listClientService.execute({ params: { page } });

    return reply.status(201).send({
      data: clients,
    });
  } catch (error) {
    throw error;
  }
}
