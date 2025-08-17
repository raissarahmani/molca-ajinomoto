import { pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";

const factories = pgTable("factories", {
  id: serial("id").primaryKey(),
  holder: varchar("holder").notNull(),
  name: varchar("name").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export default factories;
