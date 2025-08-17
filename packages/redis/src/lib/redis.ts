import type { RedisOptions } from "ioredis";

import { Redis as IoRedis } from "ioredis";

export class Redis {
  private static instance: Redis;
  public client: IoRedis;

  private constructor(
    private readonly host?: string,
    private readonly port?: number,
    private readonly username?: string,
    private readonly password?: string,
    private readonly database?: number,
    private readonly options?: Omit<RedisOptions, "host" | "port" | "username" | "password">,
  ) {
    this.client = new IoRedis({
      host: this.host,
      port: this.port,
      username: this.username,
      password: this.password,
      db: this.database,
      ...this.options,
    });
  }

  public static getInstance(
    host?: string,
    port?: number,
    username?: string,
    password?: string,
    database?: number,
    options?: Omit<RedisOptions, "host" | "port" | "username" | "password" | "db">,
  ): Redis {
    if (!Redis.instance) {
      Redis.instance = new Redis(host, port, username, password, database, options);
    }
    return Redis.instance;
  }

  public async connect(): Promise<void> {
    const result = await this.client.ping();
    if (result !== "PONG") {
      throw new Error("Failed to connect to Redis");
    }
  }

  public async disconnect(): Promise<void> {
    const result = await this.client.quit();
    if (result !== "OK") {
      throw new Error("Failed to disconnect from Redis");
    }
  }
};

export class RedisBuilder {
  private host?: string = "localhost";
  private port?: number = 6379;
  private username?: string = "default";
  private password?: string = "";
  private database?: number = 0;
  private options?: Omit<RedisOptions, "host" | "port" | "username" | "password" | "db"> = {};

  public setHost(host: string): RedisBuilder {
    this.host = host;
    return this;
  }

  public setPort(port: number): RedisBuilder {
    this.port = port;
    return this;
  }

  public setUsername(username: string): RedisBuilder {
    this.username = username;
    return this;
  }

  public setPassword(password: string): RedisBuilder {
    this.password = password;
    return this;
  }

  public setDatabase(database: number): RedisBuilder {
    this.database = database;
    return this;
  }

  public setOptions(options: Omit<RedisOptions, "host" | "port" | "username" | "password" | "db">): RedisBuilder {
    this.options = options;
    return this;
  }

  public build(): Redis {
    return Redis.getInstance(
      this.host,
      this.port,
      this.username,
      this.password,
      this.database,
      this.options,
    );
  }
}
