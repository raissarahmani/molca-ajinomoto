import { createPublicApp } from "../arch/network/router";

const app = createPublicApp();

app.get("/health", (c) => {
  return c.json({
    message: `API endpoint running on ${c.req.url}`,
  });
});

export default app;
