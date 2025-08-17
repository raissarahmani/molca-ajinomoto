import { env } from "@ajinomoto/config";
import * as schema from "@ajinomoto/schema";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";

const pool = new pg.Pool({
  connectionString:
    env.NODE_ENV === "production" ? env.DATABASE_PROD_URL : env.DATABASE_DEV_URL,
});

const db = drizzle(pool, { schema, logger: env.DATABASE_LOGGING });

// eslint-disable-next-line ts/no-redeclare
export type db = typeof db;

export default db;
