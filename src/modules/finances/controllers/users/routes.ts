import { FastifyInstance } from "fastify";
import { createUserController } from "./create.controller";
import { deleteUserController } from "./delete.controller";
import { editUserController } from "./edit.controller";
import { getByIdUserController } from "./get-by-id.controller";
import { listUserController } from "./list.controller";
import {
  createUserRequestBodySchema,
  createUserResponseSchema,
} from "./schemas/create-user.schema";
import {
  deleteUserRequestParamsSchema,
  deleteUserResponseSchema,
} from "./schemas/delete-user.schema";
import {
  editUserRequestBodySchema,
  editUserRequestParamsSchema,
  editUserResponseSchema,
} from "./schemas/edit-user.schema";
import {
  getByIdUserRequestParamsSchema,
  getByIdUserResponseSchema,
} from "./schemas/get-by-id-user.schema";
import {
  listUsersRequestQuerySchema,
  listUsersResponseSchema,
} from "./schemas/list-user.schema";

export async function usersRoutes(app: FastifyInstance) {
  app.post(
    "/",
    {
      schema: {
        tags: ["Users"],
        description: "Request to create users",
        body: createUserRequestBodySchema,
        response: {
          201: createUserResponseSchema.describe("User created"),
        },
      },
    },
    createUserController
  );
  app.get(
    "/",

    {
      schema: {
        tags: ["Users"],
        description: "Request to list users",
        querystring: listUsersRequestQuerySchema,
        response: {
          200: listUsersResponseSchema.describe("User listed"),
        },
      },
    },
    listUserController
  );
  app.get(
    "/:id",
    {
      schema: {
        tags: ["Users"],
        description: "Request to get user by Id",
        params: getByIdUserRequestParamsSchema,
        response: {
          200: getByIdUserResponseSchema.describe("User founded"),
        },
      },
    },
    getByIdUserController
  );
  app.put(
    "/:id",
    {
      schema: {
        tags: ["Users"],
        description: "Request to edit user by Id",
        params: editUserRequestParamsSchema,
        body: editUserRequestBodySchema,
        response: {
          201: editUserResponseSchema.describe("User edited"),
        },
      },
    },
    editUserController
  );
  app.delete(
    "/:id",
    {
      schema: {
        tags: ["Users"],
        description: "Request to delete by Id",
        params: deleteUserRequestParamsSchema,
        response: {
          201: deleteUserResponseSchema.describe("User deleted"),
        },
      },
    },
    deleteUserController
  );
}
