import type { DrizzleClient } from "@ajinomoto/drizzle";

export interface AppBindings {
  Variables: {
    requestId: string;
    db: DrizzleClient;
  };
}
