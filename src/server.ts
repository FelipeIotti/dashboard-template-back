import fastifyCookie from "@fastify/cookie";
import fastifyJwt from "@fastify/jwt";
import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUi from "@fastify/swagger-ui";
import fastify from "fastify";
import i18n from "fastify-i18n";
import {
  jsonSchemaTransform,
  jsonSchemaTransformObject,
  serializerCompiler,
  ZodTypeProvider,
} from "fastify-type-provider-zod";
import packageJson from "../package.json";
import { env } from "./env";
import { clientsRoutes } from "./modules/finances/controllers/clients/routes";
import { errorHandler } from "./shared/errors/error-handler";

export const app = fastify().withTypeProvider<ZodTypeProvider>();

app.setErrorHandler(errorHandler);
app.setValidatorCompiler(() => () => true);
app.setSerializerCompiler(serializerCompiler);

app.register(i18n, {
  fallbackLocale: "br",
  messages: {
    br: require("./shared/i18n/translations/br.json"),
    en: require("./shared/i18n/translations/en.json"),
    es: require("./shared/i18n/translations/es.json"),
  },
});

app.register(fastifyCookie);
app.register(fastifyJwt, {
  secret: env.JWT_SECRET,
  sign: {
    expiresIn: "10m",
  },
  cookie: {
    cookieName: "refreshToken",
    signed: false,
  },
});

app.register(fastifySwagger, {
  openapi: {
    info: {
      title: "Dashboard Template Backend",
      version: packageJson.version,
    },
    servers: [],
  },
  transform: jsonSchemaTransform,
  transformObject: jsonSchemaTransformObject,
});

app.register(fastifySwaggerUi, {
  routePrefix: "/documentation",
});

app.register(clientsRoutes);

app
  .listen({
    host: "0.0.0.0",
    port: env.PORT,
  })
  .then(() => console.log("🚀 HTTP Server running!"));
