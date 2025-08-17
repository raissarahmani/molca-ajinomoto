import { pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";

const guidlines = pgTable("guidlines", {
  id: serial("id").primaryKey(),
  name: varchar("name").notNull(),
  fileUrl: varchar("file_url").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export default guidlines;
