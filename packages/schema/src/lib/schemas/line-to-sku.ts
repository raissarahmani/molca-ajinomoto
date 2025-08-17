import { relations } from "drizzle-orm";
import { integer, pgTable, primaryKey, timestamp } from "drizzle-orm/pg-core";

import line from "./line.js";
import sku from "./sku.js";

const linesToSkus = pgTable("lines_to_skus", {
  lineId: integer("line_id").references(() => line.id),
  skuId: integer("sku_id").references(() => sku.id),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
}, table => [
  primaryKey({ columns: [table.lineId, table.skuId] }),
]);

const linesToSkusRelations = relations(linesToSkus, ({ one }) => ({
  line: one(line, {
    fields: [linesToSkus.lineId],
    references: [line.id],
  }),
  sku: one(sku, {
    fields: [linesToSkus.skuId],
    references: [sku.id],
  }),
}));

export { linesToSkusRelations };

export default linesToSkus;
