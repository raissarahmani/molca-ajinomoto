import { relations } from "drizzle-orm";
import { index, integer, pgTable, primaryKey } from "drizzle-orm/pg-core";

import rejectReason from "./reject-reason.js";
import sku from "./sku.js";

const rejectReasonToSku = pgTable("reject_reason_to_sku", {
  rejectReasonId: integer("reject_reason_id").references(() => rejectReason.id),
  skuId: integer("sku_id").references(() => sku.id),
}, table => [
  primaryKey({ columns: [table.rejectReasonId, table.skuId] }),
  index("reject_reason_to_sku_reject_reason_id_idx").on(table.rejectReasonId),
  index("reject_reason_to_sku_sku_id_idx").on(table.skuId),
]);

const rejectReasonToSkuRelations = relations(rejectReasonToSku, ({ one }) => ({
  fromReason: one(rejectReason, {
    fields: [rejectReasonToSku.rejectReasonId],
    references: [rejectReason.id],
  }),
  forSku: one(sku, {
    fields: [rejectReasonToSku.skuId],
    references: [sku.id],
  }),
}));

export { rejectReasonToSkuRelations };

export default rejectReasonToSku;
