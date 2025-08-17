import { relations } from "drizzle-orm";
import { pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";

import areas from "./area.js";

const factories = pgTable("factories", {
  id: serial("id").primaryKey(),
  holder: varchar("holder").notNull(),
  name: varchar("name").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

const factoryRelations = relations(factories, ({ many }) => ({
  has_areas: many(areas),
}));

export { factoryRelations };

export default factories;
