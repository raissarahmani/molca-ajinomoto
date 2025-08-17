import cassandra from "cassandra-driver";

export class Cassandra {
  private static instance: Cassandra;
  public client: cassandra.Client;

  private constructor(
    private readonly contactPoints?: string[],
    private readonly localDataCenter?: string,
    private readonly keyspace?: string,
    private readonly authProvider?: cassandra.auth.AuthProvider,
    private readonly options?: Omit<cassandra.ClientOptions, "contactPoints" | "localDataCenter" | "keyspace" | "authProvider">,
  ) {
    this.client = new cassandra.Client({
      contactPoints: this.contactPoints,
      localDataCenter: this.localDataCenter,
      keyspace: this.keyspace,
      authProvider: this.authProvider,
      ...this.options,
    });
  }

  public static getInstance(
    contactPoints?: string[],
    localDataCenter?: string,
    keyspace?: string,
    authProvider?: cassandra.auth.AuthProvider,
    options?: Omit<cassandra.ClientOptions, "contactPoints" | "localDataCenter" | "keyspace" | "authProvider">,
  ): Cassandra {
    if (!Cassandra.instance) {
      Cassandra.instance = new Cassandra(contactPoints, localDataCenter, keyspace, authProvider, options);
    }
    return Cassandra.instance;
  }

  public async connect(): Promise<void> {
    await this.client.connect();
  }

  public async disconnect(): Promise<void> {
    await this.client.shutdown();
  }
};

export class CassandraBuilder {
  private contactPoints?: string[];
  private localDataCenter?: string;
  private keyspace?: string;
  private authProvider?: cassandra.auth.AuthProvider;
  private options?: Omit<cassandra.ClientOptions, "contactPoints" | "localDataCenter" | "keyspace" | "authProvider">;

  public setContactPoints(contactPoints: string[]): CassandraBuilder {
    this.contactPoints = contactPoints;
    return this;
  }

  public setLocalDataCenter(localDataCenter: string): CassandraBuilder {
    this.localDataCenter = localDataCenter;
    return this;
  }

  public setKeyspace(keyspace: string): CassandraBuilder {
    this.keyspace = keyspace;
    return this;
  }

  public setAuthProvider(username: string, password: string): CassandraBuilder {
    this.authProvider = new cassandra.auth.PlainTextAuthProvider(username, password);
    return this;
  }

  public setOptions(options: Omit<cassandra.ClientOptions, "contactPoints" | "localDataCenter" | "keyspace" | "authProvider">): CassandraBuilder {
    this.options = options;
    return this;
  }

  public build(): Cassandra {
    return Cassandra.getInstance(this.contactPoints, this.localDataCenter, this.keyspace, this.authProvider, this.options);
  }
};
