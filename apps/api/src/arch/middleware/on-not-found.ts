import type { NotFoundHandler } from "hono";
import type { ContentfulStatusCode } from "hono/utils/http-status";

import { env } from "@ajinomoto/config";
import { ResponseCode } from "@ajinomoto/hono";

const notFound: NotFoundHandler = (c) => {
  const requestId = c.get("requestId");
  return c.json(
    {
      messageId: "failed",
      requestId,
      status: ResponseCode.NOT_FOUND.phrase,
      message: `Not Found Page - ${c.req.path}`,
      stack: env.NODE_ENV === "production" ? undefined : new Error("Not Found Page").stack,
    },
    ResponseCode.NOT_FOUND.code as ContentfulStatusCode,
  );
};

export default notFound;
