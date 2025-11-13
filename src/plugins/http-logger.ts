import type { FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";

declare module "fastify" {
  type FastifyRequest = {
    startTime?: number;
  };
}

const httpLoggerPlugin: FastifyPluginAsync = async (app) => {
  app.addHook("onRequest", async (request) => {
    request.startTime = Date.now();
  });

  app.addHook("onResponse", async (request, reply) => {
    const duration = request.startTime
      ? Date.now() - request.startTime
      : undefined;

    const logData = {
      requestId: request.requestId,
      method: request.method,
      url: request.url,
      statusCode: reply.statusCode,
      ...(duration !== undefined && { duration }),
      userAgent: request.headers["user-agent"],
      ...(request.user && { userId: request.user.id }),
    };

    if (reply.statusCode >= 500) {
      request.log.error(logData, "HTTP Request");
    } else if (reply.statusCode >= 400) {
      request.log.warn(logData, "HTTP Request");
    } else {
      request.log.info(logData, "HTTP Request");
    }
  });
};

export default fp(httpLoggerPlugin, {
  name: "http-logger",
  fastify: "5.x",
});
