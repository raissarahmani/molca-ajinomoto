import { relations } from "drizzle-orm";
import { integer, pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";

import factory from "./factory.js";
import line from "./line.js";
import sku from "./sku.js";

const areas = pgTable("areas", {
  id: serial("id").primaryKey(),
  factoryId: integer("factory_id").references(() => factory.id).notNull(),
  name: varchar("name").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

const areaRelations = relations(areas, ({ one, many }) => ({
  factory: one(factory, {
    fields: [areas.factoryId],
    references: [factory.id],
  }),
  has_lines: many(line),
  has_skus: many(sku),
}));

export { areaRelations };

export default areas;
