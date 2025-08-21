import { AppError } from "@/shared/errors/app-error";
import { FastifyReply, FastifyRequest } from "fastify";

export async function verifyJwt(request: FastifyRequest, reply: FastifyReply) {
  try {
    await request.jwtVerify();
  } catch {
    const error = new AppError({ status: 401, message: "unauthenticated" });
    throw error;
  }
}
