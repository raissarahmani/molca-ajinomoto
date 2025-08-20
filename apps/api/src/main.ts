import { env } from "@ajinomoto/config";
import { serve } from "@hono/node-server";

import app from "./app";

const server = serve({
  fetch: app.fetch,
  port: env.PORT,
});

// eslint-disable-next-line no-console
console.log(`Server is running on port ${env.PORT}`);

process.on("SIGINT", () => {
  server.close();
  process.exit(0);
});
process.on("SIGTERM", () => {
  server.close((err) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }
    process.exit(0);
  });
});
