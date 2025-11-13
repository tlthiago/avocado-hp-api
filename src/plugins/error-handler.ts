import type { FastifyError, FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";
import { ZodError } from "zod";
import { env } from "../config/env";
import { AppError, isAppError, ValidationError } from "../lib/errors";

const isDevelopment = env.NODE_ENV === "development";

type ErrorWithDetails = {
  message?: string;
  statusCode?: number;
  stack?: string;
};

type ErrorResponse = {
  error: {
    code: string;
    message: string;
    statusCode: number;
    details?: Record<string, unknown>;
    timestamp: string;
    requestId: string;
    stack?: string;
  };
};

const errorHandlerPlugin: FastifyPluginAsync = async (app) => {
  app.setErrorHandler((error: unknown, request, reply) => {
    let appError: AppError;
    const requestId = request.requestId || "unknown";

    // Transform Zod validation errors
    if (error instanceof ZodError) {
      appError = ValidationError.fromZodError(error);
    }
    // Handle known AppError instances
    else if (isAppError(error)) {
      appError = error;
    }
    // Handle Fastify validation errors
    else if (
      typeof error === "object" &&
      error !== null &&
      "validation" in error
    ) {
      appError = new ValidationError("Request validation failed", {
        validation: (error as FastifyError).validation,
      });
    }
    // Handle unknown errors
    else {
      const err = error as ErrorWithDetails;
      const statusCode = err?.statusCode || 500;
      const message =
        statusCode >= 500 && !isDevelopment
          ? "Internal server error"
          : err?.message || "An unexpected error occurred";

      appError = new AppError(
        message,
        "INTERNAL_ERROR",
        statusCode,
        false // Not operational
      );
    }

    // Log error with context
    const err = error as ErrorWithDetails;
    const logContext = {
      requestId,
      method: request.method,
      url: request.url,
      statusCode: appError.statusCode,
      errorCode: appError.code,
      isOperational: appError.isOperational,
      ...(appError.details && { details: appError.details }),
    };

    if (appError.statusCode >= 500) {
      request.log.error(logContext, err?.message || appError.message);
      if (err?.stack) {
        request.log.error(err.stack);
      }
    } else {
      request.log.warn(logContext, err?.message || appError.message);
    }

    // Build error response
    const errorResponse: ErrorResponse = {
      error: {
        code: appError.code,
        message: appError.message,
        statusCode: appError.statusCode,
        timestamp: appError.timestamp.toISOString(),
        requestId,
        ...(appError.details && { details: appError.details }),
        ...(isDevelopment && err?.stack && { stack: err.stack }),
      },
    };

    reply.status(appError.statusCode).send(errorResponse);
  });
};

export default fp(errorHandlerPlugin, {
  name: "error-handler",
  fastify: "5.x",
});
