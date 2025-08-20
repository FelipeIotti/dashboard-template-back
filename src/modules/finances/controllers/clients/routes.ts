import { FastifyInstance } from "fastify";
import { createClientController } from "./create-client.controller";
import { deleteClientController } from "./delete-client.controller";
import { editClientController } from "./edit-client.controller";
import { getByIdClientController } from "./get-by-id-client.controller";
import { listClientController } from "./list-client.controller";
import {
  createClientRequestBodySchema,
  createClientResponseSchema,
} from "./schemas/create-client.schema";
import {
  deleteClientRequestParamsSchema,
  deleteClientResponseSchema,
} from "./schemas/delete-client.schema";
import {
  editClientRequestBodySchema,
  editClientRequestParamsSchema,
  editClientResponseSchema,
} from "./schemas/edit-client.schema";
import {
  getByIdRequestParamsSchema,
  getByIdResponseSchema,
} from "./schemas/get-by-id.schema";
import {
  listClientsRequestQuerySchema,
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
        body: createClientRequestBodySchema,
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
        querystring: listClientsRequestQuerySchema,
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
        params: getByIdRequestParamsSchema,
        response: {
          200: getByIdResponseSchema.describe("Client founded"),
        },
      },
    },
    getByIdClientController
  );
  app.put(
    "/clients/:id",
    {
      //onRequest: [verifyJwt],
      schema: {
        tags: ["Clients"],
        description: "Request to edit client by Id",
        params: editClientRequestParamsSchema,
        body: editClientRequestBodySchema,
        response: {
          201: editClientResponseSchema.describe("Client edited"),
        },
      },
    },
    editClientController
  );
  app.delete(
    "/clients/:id",
    {
      //onRequest: [verifyJwt],
      schema: {
        tags: ["Clients"],
        description: "Request to delete by Id",
        params: deleteClientRequestParamsSchema,
        response: {
          201: deleteClientResponseSchema.describe("Client deleted"),
        },
      },
    },
    deleteClientController
  );
}
