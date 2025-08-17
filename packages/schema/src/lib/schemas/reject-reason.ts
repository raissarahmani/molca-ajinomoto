import { relations } from "drizzle-orm";
import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

import rejectReasonToArea from "./reject-reason-to-area.js";
import rejectReasonToSku from "./reject-reason-to-sku.js";

const rejectReason = pgTable("reject_reasons", {
  id: serial("id").primaryKey(),
  reason: text("reason").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

const rejectReasonRelations = relations(rejectReason, ({ many }) => ({
  has_skus: many(rejectReasonToSku),
  has_areas: many(rejectReasonToArea),
}));

export { rejectReasonRelations };

export default rejectReason;
