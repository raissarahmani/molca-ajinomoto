import { createFactory } from "@ajinomoto/hono";

import type { AppBindings } from "../interface/app-bindings";

import db from "../drizzle/database";

const factoryApp = createFactory<AppBindings>({
  initApp: async (app) => {
    app.use(async (c, next) => {
      c.set("db", db);
      await next();
    });
  },
});

export const createPublicApp = () => factoryApp.createApp();
export const createProtectedApp = () => factoryApp.createApp();

export default factoryApp;
