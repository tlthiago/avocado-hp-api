import { randomUUID } from "node:crypto";
import type { FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";

const requestIdPlugin: FastifyPluginAsync = (app) => {
  app.addHook("onRequest", async (request, _reply) => {
    const requestId = request.headers["x-request-id"] || randomUUID();
    request.requestId = String(requestId);

    request.log = request.log.child({ requestId: request.requestId });
  });
};

export default fp(requestIdPlugin, {
  name: "request-id",
  fastify: "5.x",
});
