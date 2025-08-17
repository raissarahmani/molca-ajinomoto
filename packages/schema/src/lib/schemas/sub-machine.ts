import { relations } from "drizzle-orm";
import { integer, pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";

import machines from "./machine.js";

const subMachines = pgTable("sub_machines", {
  id: serial("id").primaryKey(),
  machineId: integer("machine_id").references(() => machines.id).notNull(),
  name: varchar("name").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

const subMachineRelations = relations(subMachines, ({ one }) => ({
  machine: one(machines, {
    fields: [subMachines.machineId],
    references: [machines.id],
  }),
}));

export { subMachineRelations };

export default subMachines;
