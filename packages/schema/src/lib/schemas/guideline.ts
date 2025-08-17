import { pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";

const guidlines = pgTable("guidlines", {
  id: serial("id").primaryKey(),
  name: varchar("name").notNull(),
  fileUrl: varchar("file_url").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export default guidlines;
