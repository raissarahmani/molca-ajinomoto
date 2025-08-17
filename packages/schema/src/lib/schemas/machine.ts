import { relations } from "drizzle-orm";
import { integer, pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";

import lines from "./line.js";
import subMachines from "./sub-machine.js";

const machines = pgTable("machines", {
  id: serial("id").primaryKey(),
  lineId: integer("line_id").references(() => lines.id).notNull(),
  code: varchar("code").notNull(),
  name: varchar("name").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

const machineRelations = relations(machines, ({ one, many }) => ({
  line: one(lines, {
    fields: [machines.lineId],
    references: [lines.id],
  }),
  has_subMachines: many(subMachines),
}));

export { machineRelations };

export default machines;
