import { FastifyInstance } from "fastify";
import { createClientController } from "./create-client.controller";
import { getByIdController } from "./get-by-id.controller";
import { listClientController } from "./list-client.controller";
import {
  createClientRequestSchema,
  createClientResponseSchema,
} from "./schemas/create-client.schema";
import {
  getByIdRequestSchema,
  getByIdResponseSchema,
} from "./schemas/get-by-id.schema";
import {
  listClientsRequestSchema,
  listClientsResponseSchema,
} from "./schemas/list-clients.schema";

export async function clientsRoutes(app: FastifyInstance) {
  app.post(
    "/clients",
    {
      //onRequest: [verifyJwt],
      schema: {
        tags: ["Clients"],
        description: "Request to create clients",
        body: createClientRequestSchema,
        response: {
          201: createClientResponseSchema.describe("Client created"),
        },
      },
    },
    createClientController
  );

  app.get(
    "/clients",
    {
      //onRequest: [verifyJwt],
      schema: {
        tags: ["Clients"],
        description: "Request to list clients",
        querystring: listClientsRequestSchema,
        response: {
          200: listClientsResponseSchema.describe("Client listed"),
        },
      },
    },
    listClientController
  );
  app.get(
    "/clients/:id",
    {
      //onRequest: [verifyJwt],
      schema: {
        tags: ["Clients"],
        description: "Request to get client by Id",
        params: getByIdRequestSchema,
        response: {
          200: getByIdResponseSchema.describe("Client founded"),
        },
      },
    },
    getByIdController
  );
}
