export const PRODUCTION_PLAN_STAT = {
  ACTUAL_PRODUCTION: {
    COLOR: "#52525B",
    UNIT: "number",
  },
  TARGET_PRODUCTION: {
    COLOR: "#52525B",
    UNIT: "number",
  },
  FINISH_GOOD: {
    COLOR: "#3B82F6",
    UNIT: "number",
  },
  FINISH_GOOD_KG: {
    COLOR: "#0284c7",
    UNIT: "number",
  },
  PRODUCTION_ACHIEVEMENT: {
    COLOR: "#F97316",
    UNIT: "percentage",
  },
  TOTAL_PRODUCTION: {
    COLOR: "#52525B",
    UNIT: "number",
  },
  REJECT_PRODUCTION: {
    COLOR: "#F87171",
    UNIT: "number",
  },
  REWORK_PRODUCTION: {
    COLOR: "#F87171",
    UNIT: "number",
  },
};

export type ProductionPlanStat = typeof PRODUCTION_PLAN_STAT[keyof typeof PRODUCTION_PLAN_STAT];

export enum RuntimeStatEnum {
  SMALL_STOP = "small-stop",
  PLANNED_DOWNTIME = "planned-downtime",
  UNPLANNED_DOWNTIME = "unplanned-downtime",
  RUNTIME = "runtime",
  UNDEFINED = "undefined",
}

export const RUNTIME_STAT = {
  [RuntimeStatEnum.SMALL_STOP]: {
    COLOR: "#FBCC14", // blue color
    UNIT: "number",
  },
  [RuntimeStatEnum.PLANNED_DOWNTIME]: {
    COLOR: "#3B82F6", // blue color
    UNIT: "number",
  },
  [RuntimeStatEnum.UNPLANNED_DOWNTIME]: {
    COLOR: "#EF4545", // red color
    UNIT: "number",
  },
  [RuntimeStatEnum.RUNTIME]: {
    COLOR: "#23C45E", // green color
    UNIT: "number",
  },
  [RuntimeStatEnum.UNDEFINED]: {
    COLOR: "#E4E6EB",
    UNIT: "number",
  },
};

export const REPORT_EVENT_MATRIX_TYPE = {
  PLANNED_DOWNTIME: "PLANNED_DOWNTIME",
  UNPLANNED_DOWNTIME: "UNPLANNED_DOWNTIME",
  RUNTIME: "RUNTIME",
  SMALL_STOP: "SMALL_STOP",
};
export type ReportEventMatrixType = typeof REPORT_EVENT_MATRIX_TYPE[keyof typeof REPORT_EVENT_MATRIX_TYPE];

export const REPORT_EVENT_MATRIX_COLOR = {
  [REPORT_EVENT_MATRIX_TYPE.PLANNED_DOWNTIME]: "#3B82F6",
  [REPORT_EVENT_MATRIX_TYPE.UNPLANNED_DOWNTIME]: "#EF4545",
  [REPORT_EVENT_MATRIX_TYPE.RUNTIME]: "#23C45E",
  [REPORT_EVENT_MATRIX_TYPE.SMALL_STOP]: "#FBCC14",
};
