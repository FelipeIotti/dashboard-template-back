import { FastifyInstance } from "fastify";
import { createClientController } from "./create.controller";
import { deleteClientController } from "./delete.controller";
import { editClientController } from "./edit.controller";
import { getByIdClientController } from "./get-by-id.controller";
import { listClientController } from "./list.controller";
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
  getByIdClientRequestParamsSchema,
  getByIdClientResponseSchema,
} from "./schemas/get-by-id-client.schema";
import {
  listClientsRequestQuerySchema,
  listClientsResponseSchema,
} from "./schemas/list-clients.schema";

export async function clientsRoutes(app: FastifyInstance) {
  app.post(
    "/",
    {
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
    "/",
    {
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
    "/:id",
    {
      schema: {
        tags: ["Clients"],
        description: "Request to get client by Id",
        params: getByIdClientRequestParamsSchema,
        response: {
          200: getByIdClientResponseSchema.describe("Client founded"),
        },
      },
    },
    getByIdClientController
  );
  app.put(
    "/:id",
    {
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
    "/:id",
    {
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
