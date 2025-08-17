import type { Cassandra } from "./cassandra.js";

import { CassandraBuilder } from "./cassandra.js";

describe("cassandra", () => {
  it("should work", () => {
    const builder = new CassandraBuilder()
      .setContactPoints(["localhost:9042"])
      .setLocalDataCenter("datacenter1")
      .setKeyspace("keyspace1")
      .setAuthProvider("username", "password")
      .setOptions({})
      .build();
    expect(builder).toBeDefined();
    expectTypeOf(builder).toEqualTypeOf<Cassandra>();
  });
});
