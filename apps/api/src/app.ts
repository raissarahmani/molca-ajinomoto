import { ApiException, serveEmojiFavicon } from "@ajinomoto/hono";
import { Hono } from "hono";
import { compress } from "hono/compress";
import { requestId } from "hono/request-id";

import type { AppBindings } from "./arch/interface/app-bindings";

import cors from "./arch/middleware/cors";
import onError from "./arch/middleware/on-error";
import notFound from "./arch/middleware/on-not-found";

const app = new Hono<AppBindings>();
app.use(requestId({ headerName: "X-Trace-ID" }));
app.use(cors);
app.use(compress());
app.use(serveEmojiFavicon("🍣"));

app.get("/api/error", (c) => {
  const requestId = c.var.requestId;
  const error = new Error(`Test error endpoint - ${requestId}`);
  throw ApiException.newBadRequestError("Error endpoint message: Test error endpoint", error);
});

app.onError(onError);
app.notFound (notFound);

export default app;
