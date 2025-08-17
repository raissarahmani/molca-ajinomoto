import { relations } from "drizzle-orm";
import { index, integer, pgTable, primaryKey } from "drizzle-orm/pg-core";

import area from "./area.js";
import rejectReason from "./reject-reason.js";

const rejectReasonToArea = pgTable("reject_reason_to_area", {
  rejectReasonId: integer("reject_reason_id").references(() => rejectReason.id),
  areaId: integer("area_id").references(() => area.id),
}, table => [
  primaryKey({ columns: [table.rejectReasonId, table.areaId] }),
  index("reject_reason_to_area_reject_reason_id_idx").on(table.rejectReasonId),
  index("reject_reason_to_area_area_id_idx").on(table.areaId),
]);

const rejectReasonToAreaRelations = relations(rejectReasonToArea, ({ one }) => ({
  fromReason: one(rejectReason, {
    fields: [rejectReasonToArea.rejectReasonId],
    references: [rejectReason.id],
  }),
  forArea: one(area, {
    fields: [rejectReasonToArea.areaId],
    references: [area.id],
  }),
}));

export { rejectReasonToAreaRelations };

export default rejectReasonToArea;
