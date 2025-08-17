export const SKU_PACKAGING = {
  BAG: "BAG",
  CALENDER: "CALENDER",
  INNER: "INNER",
  CARTON: "CARTON",
  SAK: "SAK",
} as const;

export type SkuPackaging = typeof SKU_PACKAGING[keyof typeof SKU_PACKAGING];

export const SKU_PACKAGING_OPTIONS = Object.values(SKU_PACKAGING).map(packaging => ({
  value: packaging,
  label: packaging,
}));

export const UNIT_CYCLE_TIME = {
  BAG_PER_MINUTE: "BAG_PER_MINUTE",
  SAK_PER_MINUTE: "SAK_PER_MINUTE",
  PCS_PER_MINUTE: "PCS_PER_MINUTE",
} as const;

export type UnitCycleTime = typeof UNIT_CYCLE_TIME[keyof typeof UNIT_CYCLE_TIME];

export const UNIT_CYCLE_TIME_OPTIONS = Object.values(UNIT_CYCLE_TIME).map(unit => ({
  value: unit,
  label: unit,
}));
