import type { Session, User } from "better-auth";

declare module "fastify" {
  type FastifyRequest = {
    user: User | null;
    session: Session | null;
    requestId: string;
  };

  type FastifyInstance = {
    authenticate: (
      request: FastifyRequest,
      reply: FastifyReply
    ) => Promise<void>;
  };
}
