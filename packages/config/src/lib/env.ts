import type { ZodError } from "zod";

import { config } from "dotenv";
import { expand } from "dotenv-expand";
import { z } from "zod/mini";

expand(config());

const EnvSchema = z.object({
  NODE_ENV: z._default(z.enum(["development", "production", "staging"]), "development"),
  LOG_LEVEL: z.enum(["fatal", "error", "warn", "info", "debug", "trace"]),
  PORT: z._default(z.coerce.number(), 5001),
  DATABASE_DEV_URL: z.url(),
  DATABASE_PROD_URL: z.url(),
  DATABASE_LOGGING: z._default(z.coerce.boolean(), false),
  JWT_SECRET_KEY: z.string(),
  REFRESH_JWT_SECRET_KEY: z.string(),
  DEFAULT_PASSWORD: z._default(z.string(), "default-password"),
  KAFKA_BOOTSTRAP_SERVERS: z.string(),
  CASSANDRA_CONTACT_POINTS: z.string(),
  CASSANDRA_LOCAL_DATA_CENTER: z.string(),
  CASSANDRA_USERNAME: z.string(),
  CASSANDRA_PASSWORD: z.string(),
  CASSANDRA_KEYSPACE: z.string(),
  REDIS_HOST: z.string(),
  REDIS_PORT: z.coerce.number(),
  REDIS_USERNAME: z.string(),
  REDIS_PASSWORD: z.string(),
  REDIS_DATABASE: z._default(z.coerce.number(), 0),
  SENTRY_DSN: z.string(),
  KAFKA_CONSUMER_GROUP_ID: z.string(),
  PASSWORD_SALT: z._default(z.coerce.number(), 10),
  AUTH_SERVER_URL: z.string(),
});

export type env = z.infer<typeof EnvSchema>;

// eslint-disable-next-line import/no-mutable-exports, ts/no-redeclare
let env: env;

try {
  // eslint-disable-next-line node/no-process-env
  env = EnvSchema.parse(process.env);
}
catch (e) {
  const error = e as ZodError;
  console.log("❌ Invalid env:");
  console.log(z.flattenError(error));
  process.exit(1);
}

export default env;
