import { relations } from "drizzle-orm";
import { integer, numeric, pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";

import sku from "./sku.js";

const skuConversions = pgTable("sku_conversions", {
  id: serial("id").primaryKey(),
  sortOrder: integer("sort_order").notNull(),
  skuId: integer("sku_id").references(() => sku.id).notNull(),
  value: numeric("value", { precision: 1000, scale: 2 }).notNull(),
  unit: varchar("unit").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

const skuConversionRelations = relations(skuConversions, ({ one }) => ({
  from_sku: one(sku, {
    fields: [skuConversions.skuId],
    references: [sku.id],
  }),
}));

export { skuConversionRelations };

export default skuConversions;
