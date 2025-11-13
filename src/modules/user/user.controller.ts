import type { FastifyPluginAsync } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import z from "zod";

export const userRoutes: FastifyPluginAsync = async (fastify) => {
  const app = fastify.withTypeProvider<ZodTypeProvider>();

  // Rota pública - não requer autenticação
  await app.get("/api/health", async () => ({
    status: "ok",
    message: "API is running",
  }));

  // Rota protegida individual - requer autenticação
  app.get(
    "/api/me",
    {
      preHandler: app.authenticate,
      schema: {
        response: {
          200: z.object({
            user: z.object({
              id: z.string(),
              email: z.string(),
              name: z.string(),
              emailVerified: z.boolean(),
              image: z.string().nullable(),
              createdAt: z.date(),
              updatedAt: z.date(),
            }),
          }),
        },
      },
    },
    async (request) => ({
      user: request.user,
    })
  );

  // Grupo de rotas protegidas - todas requerem autenticação
  app.register(
    async (protectedApp) => {
      // Adicionar hook para TODAS as rotas deste grupo
      protectedApp.addHook("preHandler", app.authenticate);

      await protectedApp.get(
        "/profile",
        {
          schema: {
            response: {
              200: z.object({
                id: z.string(),
                email: z.string(),
                name: z.string(),
              }),
            },
          },
        },
        async (request) => ({
          id: request.user?.id ?? "",
          email: request.user?.email ?? "",
          name: request.user?.name ?? "",
        })
      );

      protectedApp.get(
        "/session",
        {
          schema: {
            response: {
              200: z.object({
                session: z.object({
                  id: z.string(),
                  userId: z.string(),
                  expiresAt: z.date(),
                  token: z.string(),
                  ipAddress: z.string().nullable(),
                  userAgent: z.string().nullable(),
                }),
              }),
            },
          },
        },
        async (request) => ({
          session: request.session,
        })
      );

      protectedApp.post(
        "/update-profile",
        {
          schema: {
            body: z.object({
              name: z.string().min(1),
            }),
            response: {
              200: z.object({
                message: z.string(),
                user: z.object({
                  id: z.string(),
                  name: z.string(),
                }),
              }),
            },
          },
        },
        async (request) => {
          const { name } = request.body;

          // Aqui você implementaria a lógica de atualização no banco
          // Por enquanto, apenas retornamos uma resposta de exemplo
          return {
            message: "Profile updated successfully",
            user: {
              id: request.user?.id ?? "",
              name,
            },
          };
        }
      );
    },
    { prefix: "/api/protected" }
  );
};
