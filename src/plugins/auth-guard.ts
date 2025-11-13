import { fromNodeHeaders } from "better-auth/node";
import type { FastifyPluginAsync, FastifyReply, FastifyRequest } from "fastify";
import fp from "fastify-plugin";
import { UnauthorizedError } from "../lib/errors";
import { auth } from "../utils/auth";

const authGuardPlugin: FastifyPluginAsync = async (fastify) => {
  fastify.decorateRequest("session", null);
  fastify.decorateRequest("user", null);

  fastify.decorate(
    "authenticate",
    async (request: FastifyRequest, _reply: FastifyReply) => {
      const session = await auth.api.getSession({
        headers: fromNodeHeaders(request.headers),
      });

      if (!(session?.session && session?.user)) {
        throw new UnauthorizedError("Authentication required");
      }

      request.session = session.session;
      request.user = session.user;
    }
  );
};

export default fp(authGuardPlugin);
