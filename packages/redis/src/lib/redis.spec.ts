import type { Redis } from "./redis.js";

import { RedisBuilder } from "./redis.js";

describe("redis", () => {
  it("should work", () => {
    const builder = new RedisBuilder()
      .setHost("localhost")
      .setPort(6379)
      .setUsername("default")
      .setPassword("default")
      .setDatabase(0)
      .setOptions({})
      .build();

    expect(builder).toBeDefined();
    expectTypeOf(builder).toEqualTypeOf<Redis>();
  });
});
