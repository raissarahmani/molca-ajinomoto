import { cors as corsMiddleware } from "hono/cors";

const corsConfig = {
  origin: "*",
  allowHeaders: ["x-trace-id", "authorization", "content-type", "x-hmi-id"],
  allowMethods: ["GET", "POST", "PUT", "DELETE"],
  exposeHeaders: ["x-trace-id", "authorization", "content-type", "x-hmi-id"],
};

const cors = corsMiddleware(corsConfig);

export default cors;
