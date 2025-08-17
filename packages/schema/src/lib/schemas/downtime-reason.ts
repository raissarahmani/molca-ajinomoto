import { relations } from "drizzle-orm";
import { integer, pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

import area from "./area.js";
import { DowntimeCategoryEnum } from "./downtime-reason-enum.js";
import downtime from "./downtime.js";
import line from "./line.js";

const downtimeReason = pgTable("downtime_reasons", {
  id: serial("id").primaryKey(),
  areaId: integer("area_id").references(() => area.id),
  lineId: integer("line _id").references(() => line.id),
  category: DowntimeCategoryEnum("category").notNull(),
  code: varchar("code").notNull(),
  description: text("description").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

const downtimeReasonRelations = relations(downtimeReason, ({ one, many }) => ({
  has_downtimes: many(downtime),
  forLine: one(line, {
    fields: [downtimeReason.lineId],
    references: [line.id],
  }),
  forArea: one(area, {
    fields: [downtimeReason.areaId],
    references: [area.id],
  }),
}));

export { DowntimeCategoryEnum, downtimeReasonRelations };

export default downtimeReason;
