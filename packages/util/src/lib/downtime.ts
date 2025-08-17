export const DOWNTIME_CATEGORY = {
  PLANNED: "PLANNED",
  UNPLANNED: "UNPLANNED",
  SMALL_STOP: "SMALL_STOP",
} as const;

export type DowntimeCategory = typeof DOWNTIME_CATEGORY[keyof typeof DOWNTIME_CATEGORY];

export const DOWNTIME_CATEGORY_OPTIONS = Object.values(DOWNTIME_CATEGORY).map(category => ({
  value: category,
  label: category,
}));
