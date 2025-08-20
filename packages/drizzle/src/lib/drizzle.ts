import type { NodePgDatabase } from "drizzle-orm/node-postgres";

import { env } from "@ajinomoto/config";
import * as schema from "@ajinomoto/schema";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";

export type DrizzleClient = NodePgDatabase<typeof schema> & {
  $client: pg.Pool;
};

class Drizzle {
  private static instance: Drizzle;
  private db: DrizzleClient;

  private constructor() {
    const pool = new pg.Pool({
      connectionString:
        env.NODE_ENV === "production" ? env.DATABASE_PROD_URL : env.DATABASE_DEV_URL,
    });

    this.db = drizzle(pool, { schema, logger: env.DATABASE_LOGGING });
  }

  public static getInstance(): Drizzle {
    if (!Drizzle.instance) {
      Drizzle.instance = new Drizzle();
    }
    return Drizzle.instance;
  }

  public async connect(): Promise<void> {
    await this.db.$client.connect();
  }

  public async disconnect(): Promise<void> {
    await this.db.$client.end();
  }

  public getClient(): DrizzleClient {
    return this.db;
  }
}

export default Drizzle;
