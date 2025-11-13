import type { FastifyServerOptions } from "fastify";
import { env } from "./env";
import {
  errorSerializer,
  requestSerializer,
  responseSerializer,
} from "./logger-serializers";

const isDevelopment = env.NODE_ENV === "development";
const logLevel = env.LOG_LEVEL;

function createDevelopmentLogger(): FastifyServerOptions["logger"] {
  return {
    level: logLevel === "info" ? "debug" : logLevel,
    transport: {
      target: "pino-pretty",
      options: {
        translateTime: "HH:MM:ss Z",
        ignore: "pid,hostname",
        colorize: true,
        singleLine: false,
      },
    },
    serializers: {
      req: requestSerializer,
      res: responseSerializer,
      err: errorSerializer,
    },
  };
}

function createProductionLogger(): FastifyServerOptions["logger"] {
  return {
    level: logLevel,
    serializers: {
      req: requestSerializer,
      res: responseSerializer,
      err: errorSerializer,
    },
    formatters: {
      level(label) {
        return { level: label };
      },
    },
    timestamp: () => `,"time":"${new Date().toISOString()}"`,
  };
}

export function createLogger(): FastifyServerOptions["logger"] {
  return isDevelopment ? createDevelopmentLogger() : createProductionLogger();
}
