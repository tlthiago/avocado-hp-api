import fastifyCors from "@fastify/cors";
import fastifySwagger from "@fastify/swagger";
import ScalarApiReference from "@scalar/fastify-api-reference";
import Fastify from "fastify";
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from "fastify-type-provider-zod";
import { env } from "./config/env";
import { createLogger } from "./config/logger";
import { authRoutes } from "./modules/auth/auth.controller";
import { userRoutes } from "./modules/user/user.controller";
import authGuard from "./plugins/auth-guard";
import errorHandlerPlugin from "./plugins/error-handler";
import httpLoggerPlugin from "./plugins/http-logger";
import requestIdPlugin from "./plugins/request-id";

const baseCorsConfig = {
  origin: env.CORS_ORIGIN || "",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  credentials: true,
  maxAge: 86_400,
};

const app = Fastify({
  logger: createLogger(),
}).withTypeProvider<ZodTypeProvider>();

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.register(requestIdPlugin);
app.register(errorHandlerPlugin);
app.register(httpLoggerPlugin);

app.register(fastifyCors, baseCorsConfig);
app.register(authGuard);
app.register(fastifySwagger, {
  openapi: {
    info: {
      title: "Avocado-HP",
      description: "API avocado-HP",
      version: "1.0.0",
    },
  },
  transform: jsonSchemaTransform,
});
app.register(ScalarApiReference, {
  routePrefix: "/docs",
});

app.get("/", async () => "OK");
app.register(authRoutes);
app.register(userRoutes);

export { app };
