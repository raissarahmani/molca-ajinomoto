import { env } from "@ajinomoto/config";
import { createFactory } from "@ajinomoto/hono";
import { jwk } from "hono/jwk";

import type { AppBindings } from "../interface/app-bindings";

import db from "../drizzle/database";

const factoryAppPublic = createFactory<AppBindings>({
  initApp: async (app) => {
    app.use(async (c, next) => {
      c.set("db", db);
      await next();
    });
  },
});

export const createPublicApp = () => factoryAppPublic.createApp();

const factoryAppProtected = createFactory<AppBindings>({
  initApp: async (app) => {
    app.use(jwk({
      jwks_uri: env.AUTH_SERVER_URL,
    }));

    app.use(async (c, next) => {
      c.set("db", db);
      await next();
    });
  },
});

export const createProtectedApp = () => factoryAppProtected.createApp();

export default factoryAppPublic;
