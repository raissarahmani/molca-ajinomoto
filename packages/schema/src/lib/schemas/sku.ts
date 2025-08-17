import { relations } from "drizzle-orm";
import { decimal, integer, pgEnum, pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";

import area from "./area.js";
import linesToSkus from "./line-to-sku.js";
import skuConversion from "./sku-conversion.js";
import skuPackaging from "./sku-packaging.js";

const UnitCycleTimeEnum = pgEnum("unit_cycle_time_enum", ["BAG_PER_MINUTE", "SAK_PER_MINUTE", "PCS_PER_MINUTE"]);

const skus = pgTable("skus", {
  id: serial("id").primaryKey(),
  name: varchar("name").notNull(),
  code: varchar("code").notNull().unique(),
  cycleTime: decimal("cycle_time", { precision: 15, scale: 3 }).notNull(),
  unitCycleTime: UnitCycleTimeEnum("unit_cycle_time").notNull(),
  price: decimal("price", { precision: 15, scale: 3 }).notNull(),
  cost: decimal("cost", { precision: 15, scale: 3 }).notNull(),
  areaId: integer("area_id").references(() => area.id),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

const skuRelations = relations(skus, ({ one, many }) => ({
  onArea: one(area, {
    fields: [skus.areaId],
    references: [area.id],
  }),
  manyLines: many(linesToSkus),
  hasPackaging: many(skuPackaging),
  hasConversions: many(skuConversion),
}));

export { skuRelations, UnitCycleTimeEnum };

export default skus;
