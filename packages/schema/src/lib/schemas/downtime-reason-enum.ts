import { pgEnum } from "drizzle-orm/pg-core";

const DowntimeCategoryEnum = pgEnum("downtime_category", ["PLANNED", "UNPLANNED", "SMALL_STOP"]);

export { DowntimeCategoryEnum };
