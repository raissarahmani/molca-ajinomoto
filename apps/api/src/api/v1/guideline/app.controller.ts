import { createPublicApp } from "../../../arch/network/router.js";

const app = createPublicApp();

app.get("/guidelines/:id", (c) => {
  const { id } = c.req.param();
  return c.json({
    message: `Hello World ${id}`,
  }, 200);
});

app.get("/guidelines/slug/:slug", (c) => {
  const { slug } = c.req.param();
  return c.json({
    message: `Hello World ${slug}`,
  }, 200);
});

export default app;
