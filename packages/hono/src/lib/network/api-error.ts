import type { ContentfulStatusCode } from "hono/utils/http-status";
import type { StatusKey } from "src/constant/response-code.js";

import { env } from "@ajinomoto/config";
import { HTTPException } from "hono/http-exception";
import { ResponseCode } from "src/constant/response-code.js";

import type { ApiError as IApiError } from "./interfaces.js";

const defaultHeaderResponse = {
  "Content-Type": "application/json",
};

export class ApiException extends HTTPException implements IApiError {
  private readonly messageId: string = "error";
  private code: ContentfulStatusCode;
  private responseCode: StatusKey;
  private requestId?: string;
  private err?: Error;
  public override res: Response;
  public override message: string;

  private constructor(
    message: string,
    code: ContentfulStatusCode,
    responseCode: StatusKey,
    res: Response,
    err?: Error,
  ) {
    super(code, {
      message,
      cause: err,
    });

    this.code = code;
    this.message = message;
    this.responseCode = responseCode;
    this.res = res;
    if (err) {
      this.err = err;
    }
    else {
      this.err = new Error(message);
    }
  }

  public setRequestId(requestId: string): ApiException {
    this.requestId = requestId;

    return this;
  }

  public getCode(): ContentfulStatusCode {
    return this.code;
  }

  public getMessage(): string {
    return this.message;
  }

  public getError(): string {
    if (this.err) {
      return `${this.code} - ${this.message}: ${this.err}`;
    }

    return `${this.code} - ${this.message}`;
  }

  public unwrap(): Error {
    return this.err!;
  }

  public static newBadRequestError(message: string, err?: Error): ApiException {
    const res = new Response(message, {
      status: ResponseCode.BAD_REQUEST.code,
      statusText: ResponseCode.BAD_REQUEST.phrase,
      headers: defaultHeaderResponse,
    });

    return new ApiException(
      message,
      ResponseCode.BAD_REQUEST.code as ContentfulStatusCode,
      "BAD_REQUEST",
      res,
      err,
    );
  }

  public static newForbiddenError(message: string, err?: Error): ApiException {
    const res = new Response(message, {
      status: ResponseCode.FORBIDDEN.code,
      statusText: ResponseCode.FORBIDDEN.phrase,
      headers: defaultHeaderResponse,
    });

    return new ApiException(
      message,
      ResponseCode.FORBIDDEN.code as ContentfulStatusCode,
      "FORBIDDEN",
      res,
      err,
    );
  }

  public static newUnauthorizedError(message: string, err?: Error): ApiException {
    const res = new Response(message, {
      status: ResponseCode.UNAUTHORIZED.code,
      statusText: ResponseCode.UNAUTHORIZED.phrase,
      headers: defaultHeaderResponse,
    });

    return new ApiException(
      message,
      ResponseCode.UNAUTHORIZED.code as ContentfulStatusCode,
      "UNAUTHORIZED",
      res,
      err,
    );
  }

  public static newNotFoundError(message: string, err?: Error): ApiException {
    const res = new Response(message, {
      status: ResponseCode.NOT_FOUND.code,
      statusText: ResponseCode.NOT_FOUND.phrase,
      headers: defaultHeaderResponse,
    });

    return new ApiException(
      message,
      ResponseCode.NOT_FOUND.code as ContentfulStatusCode,
      "NOT_FOUND",
      res,
      err,
    );
  }

  public static newInternalServerError(message: string, err?: Error): ApiException {
    const res = new Response(message, {
      status: ResponseCode.INTERNAL_SERVER_ERROR.code,
      statusText: ResponseCode.INTERNAL_SERVER_ERROR.phrase,
      headers: defaultHeaderResponse,
    });

    return new ApiException(
      message,
      ResponseCode.INTERNAL_SERVER_ERROR.code as ContentfulStatusCode,
      "INTERNAL_SERVER_ERROR",
      res,
      err,
    );
  }

  public override getResponse(): Response {
    const body = {
      messageId: this.messageId,
      requestId: this.requestId,
      status: ResponseCode[this.responseCode].phrase,
      message: this.message,
      stack: env.NODE_ENV === "production" ? undefined : this.err?.stack,
    };

    return new Response(JSON.stringify(body), {
      status: ResponseCode[this.responseCode].code,
      statusText: ResponseCode[this.responseCode].phrase,
      headers: {
        ...this.res.headers,
        ...defaultHeaderResponse,
      },
    });
  }
}
