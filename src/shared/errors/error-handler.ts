import { FastifyReply, FastifyRequest } from "fastify";
import { ZodError } from "zod";
import { AppError } from "./app-error";

export async function errorHandler(
  error: unknown,
  request: FastifyRequest,
  reply: FastifyReply
) {
  const t =
    request?.i18n && typeof request.i18n.t === "function"
      ? request.i18n.t.bind(request.i18n)
      : (v: string) => v;

  if (error instanceof ZodError && error.name === "ZodError") {
    const validationErrors = error.flatten().fieldErrors;

    const appError = new AppError(
      {
        status: 400,
        message: "validation_error",
        validationErrors,
      },
      t
    );

    return reply.status(appError.status).send(appError.toJSON());
  }

  if (error instanceof AppError) {
    const appError = new AppError(
      {
        status: error.status ?? 500,
        message: error.message ?? "internal_error",
        validationErrors: error.validationErrors,
        error: error.error,
      },
      t
    );

    return reply.status(appError.status).send(appError.toJSON());
  }

  const appError = new AppError(
    {
      status: 500,
      message: "internal_error",
      error,
    },
    t
  );

  return reply.status(appError.status).send(appError.toJSON());
}
