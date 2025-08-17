import { relations } from "drizzle-orm";
import { boolean, integer, numeric, pgEnum, pgTable, serial, timestamp } from "drizzle-orm/pg-core";

import sku from "./sku.js";

const SkuPackageEnum = pgEnum("sku_package", ["BAG", "CALENDER", "INNER", "CARTON", "SAK"]);

const skuPackagings = pgTable("sku_packagings", {
  id: serial("id").primaryKey(),
  sortOrder: integer("sort_order").notNull(),
  skuId: integer("sku_id").references(() => sku.id).notNull(),
  package: SkuPackageEnum("package").notNull(),
  isDefault: boolean("is_default").notNull(),
  weight: numeric("weight", { precision: 10, scale: 2 }).notNull(),
  minWeight: numeric("min_weight", { precision: 10, scale: 2 }).notNull(),
  maxWeight: numeric("max_weight", { precision: 10, scale: 2 }).notNull(),
  length: integer("length").notNull(),
  width: integer("width").notNull(),
  height: integer("height").notNull(),
  volume: integer("volume").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

const skuPackagingRelations = relations(skuPackagings, ({ one }) => ({
  from_sku: one(sku, {
    fields: [skuPackagings.skuId],
    references: [sku.id],
  }),
}));

export { SkuPackageEnum, skuPackagingRelations };

export default skuPackagings;
