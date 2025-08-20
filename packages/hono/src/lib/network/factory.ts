import type { Env } from "hono";

import { createFactory as createHonoFactory } from "hono/factory";

export function createFactory<T extends Env = Env>(
  params: Parameters<typeof createHonoFactory<T>>[number] = {},
) {
  return createHonoFactory<T>({
    initApp: params?.initApp,
    defaultAppOptions: {
      strict: false,
      ...params?.defaultAppOptions,
    },
  });
}

export default createFactory;
