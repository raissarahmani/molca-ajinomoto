import { env } from "@ajinomoto/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/lib/schema.ts",
  out: "./migrations/dev",
  dialect: "postgresql",
  dbCredentials: {
    url: env.DATABASE_DEV_URL,
  },
});
