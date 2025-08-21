import { FastifyInstance } from "fastify";
import { authenticateUserController } from "./authenticate.controller";
import {
  authenticateUserRequestBodySchema,
  authenticateUserResponseSchema,
} from "./schemas/authenticate-user.schema";

export async function authenticateRoutes(app: FastifyInstance) {
  app.post(
    "/authenticate",
    {
      schema: {
        tags: ["Auth"],
        description: "Request to authenticate user",
        body: authenticateUserRequestBodySchema,
        response: {
          201: authenticateUserResponseSchema.describe("User authenticated"),
        },
      },
    },
    authenticateUserController
  );
}
