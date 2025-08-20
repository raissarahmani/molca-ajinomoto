import { Drizzle } from "@ajinomoto/drizzle";

const db = Drizzle.getInstance();

db.connect().catch(async (error) => {
  console.error("Database connection failed", error);
  await db.disconnect();
  process.exit(1);
});

export default db.getClient();
