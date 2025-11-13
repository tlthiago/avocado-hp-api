import {
  redactHeaders,
  redactSensitiveFields,
} from "../utils/logger-redaction";
import { env } from "./env";

const isDevelopment = env.NODE_ENV === "development";

type RequestLike = {
  method?: string;
  url?: string;
  routeOptions?: {
    url?: string;
  };
  params?: unknown;
  query?: unknown;
  headers?: Record<string, unknown>;
  ip?: string;
  socket?: {
    remotePort?: number;
  };
};

type ResponseLike = {
  statusCode?: number;
};

type ErrorLike = {
  constructor?: {
    name?: string;
  };
  message?: string;
  code?: string;
  statusCode?: number;
  isOperational?: boolean;
  stack?: string;
};

export const requestSerializer = (req: RequestLike) => ({
  method: req.method,
  url: req.url,
  path: req.routeOptions?.url,
  params: redactSensitiveFields(req.params),
  query: redactSensitiveFields(req.query),
  headers: redactHeaders(req.headers || {}),
  remoteAddress: req.ip,
  remotePort: req.socket?.remotePort,
});

export const responseSerializer = (res: ResponseLike) => ({
  statusCode: res.statusCode,
});

export const errorSerializer = (err: ErrorLike): Record<string, unknown> => {
  const serialized: Record<string, unknown> = {
    type: err.constructor?.name || "Error",
    message: err.message || "Unknown error",
    stack: isDevelopment ? err.stack || "" : "",
  };

  if (err.code !== undefined) {
    serialized.code = err.code;
  }

  if (err.statusCode !== undefined) {
    serialized.statusCode = err.statusCode;
  }

  if (err.isOperational !== undefined) {
    serialized.isOperational = err.isOperational;
  }

  return serialized;
};
