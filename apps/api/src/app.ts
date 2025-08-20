import { ApiException, serveEmojiFavicon } from "@ajinomoto/hono";
import { compress } from "hono/compress";
import { requestId } from "hono/request-id";

// Routes
import health from "./api";
import v1 from "./api/v1";
// Middleware
import cors from "./arch/middleware/cors";
import onError from "./arch/middleware/on-error";
import notFound from "./arch/middleware/on-not-found";
import { createPublicApp } from "./arch/network/router";

const app = createPublicApp();
app.use(requestId({ headerName: "X-Trace-ID" }));
app.use(cors);
app.use(compress());
app.use(serveEmojiFavicon("🍣"));

app.get("/api/error", (c) => {
  const requestId = c.var.requestId;
  const error = new Error(`Test error endpoint - ${requestId}`);
  throw ApiException.newBadRequestError("Error endpoint message: Test error endpoint", error);
});

// Register routes
const routes = [
  health,
  v1,
];

routes.forEach((route) => {
  app.route("/api", route);
});

app.onError(onError);
app.notFound (notFound);

export default app;
