import type { DrizzleClient } from "@ajinomoto/drizzle";
import type { JWTPayload } from "hono/utils/jwt/types";

export interface AppBindings {
  Variables: {
    requestId: string;
    db: DrizzleClient;
    jwtPayload: JWTPayload & {
      sub?: string;
      role?: string;
    };
  };
}
