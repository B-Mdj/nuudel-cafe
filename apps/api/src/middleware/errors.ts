import type { ApiError } from "@nuudel/shared";
import type { ErrorRequestHandler, RequestHandler } from "express";
import { z } from "zod";
import { HttpError } from "../lib/http-error";

// body-parser reports malformed JSON (400) and oversized bodies (413) as errors of this shape.
const clientErrorSchema = z.object({ status: z.int().min(400).max(499), expose: z.literal(true) });

const CLIENT_ERROR_MESSAGES: Readonly<Record<number, string>> = {
  400: "Malformed request body",
  413: "Request body is too large",
};

function toHttpError(error: unknown): HttpError {
  if (error instanceof HttpError) return error;
  const clientError = clientErrorSchema.safeParse(error);
  if (clientError.success) {
    const { status } = clientError.data;
    return new HttpError(status, CLIENT_ERROR_MESSAGES[status] ?? "Bad request");
  }
  return new HttpError(500, "Something went wrong", undefined, { cause: error });
}

export const notFoundHandler: RequestHandler = () => {
  throw new HttpError(404, "Not found");
};

export const errorHandler: ErrorRequestHandler = (error: unknown, req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }
  const httpError = toHttpError(error);
  if (httpError.status >= 500) {
    // Request bodies hold names and phone numbers, so only the route and the error are logged.
    console.error(`${req.method} ${req.path}`, httpError.cause ?? httpError);
  }
  const body: ApiError = { error: httpError.message, fields: httpError.fields };
  res.status(httpError.status).json(body);
};
