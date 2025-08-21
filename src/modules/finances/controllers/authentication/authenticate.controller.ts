import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaUsersRepository } from "../../repositories/users/prisma/prisma-users.repository";
import { AuthenticateService } from "../../services/authentication/authenticate.service";
import { authenticateUserRequestBodySchema } from "./schemas/authenticate-user.schema";

export async function authenticateUserController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const { email, password } = authenticateUserRequestBodySchema.parse(
      request.body
    );

    const usersRepository = new PrismaUsersRepository();
    const authenticateUserService = new AuthenticateService(usersRepository);

    const { user } = await authenticateUserService.execute({
      email,
      password,
    });

    const token = await reply.jwtSign(
      {
        role: user.role,
      },
      {
        sign: {
          sub: user.id,
        },
      }
    );

    const refreshToken = await reply.jwtSign(
      {
        role: user.role,
      },
      {
        sign: {
          sub: user.id,
          expiresIn: "1m",
        },
      }
    );

    return reply
      .setCookie("refreshToken", refreshToken, {
        path: "/",
        secure: true,
        sameSite: true,
        httpOnly: true,
      })
      .status(200)
      .send({
        message: request.i18n.t("user_authenticated"),
        data: {
          token,
          user,
        },
      });
  } catch (error) {
    throw error;
  }
}
