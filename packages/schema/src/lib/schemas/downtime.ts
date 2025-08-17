import { relations, sql } from "drizzle-orm";
import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

import area from "./area.js";
import { DowntimeCategoryEnum } from "./downtime-reason-enum.js";
import downtimeReason from "./downtime-reason.js";
import line from "./line.js";
import machine from "./machine.js";

const downtimes = pgTable("downtimes", {
  id: serial("id").primaryKey(),
  areaId: integer("area_id").references(() => area.id),
  lineId: integer("line_id").references(() => line.id),
  machineId: integer("machine_id").references(() => machine.id),
  start: timestamp("start", { withTimezone: true }).notNull(),
  end: timestamp("end", { withTimezone: true }).default(sql`NULL`),
  category: DowntimeCategoryEnum("category").notNull(),
  reasonId: integer("reason_id").references(() => downtimeReason.id),
  reasonText: text("reason_text").default(""),
  detailReason: text("detail_reason").default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

const downtimeRelations = relations(downtimes, ({ one }) => ({
  area: one(area, {
    fields: [downtimes.areaId],
    references: [area.id],
  }),
  reason: one(downtimeReason, {
    fields: [downtimes.reasonId],
    references: [downtimeReason.id],
  }),
  line: one(line, {
    fields: [downtimes.lineId],
    references: [line.id],
  }),
  machine: one(machine, {
    fields: [downtimes.machineId],
    references: [machine.id],
  }),
}));

export { downtimeRelations };

export default downtimes;
