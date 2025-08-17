import { relations } from "drizzle-orm";
import { integer, pgEnum, pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";

import areas from "./area.js";
import linesToSkus from "./line-to-sku.js";
import machines from "./machine.js";

const CategoryLineEnum = pgEnum("category_line", ["PACKAGE", "BULK"]);

const lines = pgTable("lines", {
  id: serial("id").primaryKey(),
  areaId: integer("area_id").references(() => areas.id).notNull(),
  code: varchar("code").unique().notNull(),
  name: varchar("name").notNull(),
  category: CategoryLineEnum("category").notNull().default("PACKAGE"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

const lineRelations = relations(lines, ({ one, many }) => ({
  area: one(areas, {
    fields: [lines.areaId],
    references: [areas.id],
  }),
  has_machines: many(machines),
  many_skus: many(linesToSkus),
}));

export { CategoryLineEnum, lineRelations };

export default lines;
