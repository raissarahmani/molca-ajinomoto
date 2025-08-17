import { env } from "@ajinomoto/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/lib/schema.js",
  out: "./migrations/prod",
  dialect: "postgresql",
  dbCredentials: {
    url: env.DATABASE_PROD_URL,
  },
});
