import type { ErrorHandler } from "hono";
import type { ContentfulStatusCode } from "hono/utils/http-status";

import { env } from "@ajinomoto/config";
import { ApiException, ResponseCode } from "@ajinomoto/hono";
import { HTTPException } from "hono/http-exception";

const onError: ErrorHandler = (err, c) => {
  const requestId = c.get("requestId");
  if (err instanceof ApiException) {
    return err.setRequestId(requestId).getResponse();
  }

  if (err instanceof HTTPException) {
    const response = err.getResponse();
    if (response.status === 401) {
      return c.json({
        messageId: "error",
        requestId,
        status: ResponseCode.UNAUTHORIZED.phrase,
        message: err.message,
        stack: env.NODE_ENV === "production" ? undefined : err.stack,
      }, ResponseCode.UNAUTHORIZED.code as ContentfulStatusCode);
    }
    else {
      return c.json({
        messageId: "error",
        requestId,
        status: ResponseCode.INTERNAL_SERVER_ERROR.phrase,
        message: "Server Error",
        stack: env.NODE_ENV === "production" ? undefined : err.stack,
      }, ResponseCode.INTERNAL_SERVER_ERROR.code as ContentfulStatusCode);
    }
  }

  return c.json({
    messageId: "error",
    requestId,
    status: ResponseCode.INTERNAL_SERVER_ERROR.phrase,
    message: "Server Error",
    stack: env.NODE_ENV === "production" ? undefined : err.stack,
  }, ResponseCode.INTERNAL_SERVER_ERROR.code as ContentfulStatusCode);
};

export default onError;
