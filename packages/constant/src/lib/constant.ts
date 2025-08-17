export const EVENTS = {
  // KAFKA
  PRODUCTION_PLAN_CREATED: "production-plan-created",
  PRODUCTION_PLAN_UPDATED: "production-plan-updated",
  PRODUCTION_PLAN_DELETED: "production-plan-deleted",
  PRODUCTION_PLAN_ACTIVATED: "production-plan-activated",
  PRODUCTION_PLAN_DEACTIVATED: "production-plan-deactivated",
  PRODUCTION_PLAN_STOPPED: "production-plan-stopped",
  UNPLANNED_DOWNTIME_CREATED: "unplanned-downtime-created",
  PRODUCTION_PLAN_RUNTIME_STAT_UPDATED: "production-plan-runtime-stat-updated",
  PRODUCTION_PLAN_STAT_UPDATED: "production-plan-stat-updated",
  PRODUCTION_PLAN_REJECT_UPDATED: "production-plan-reject-updated",
  PRODUCTION_PLAN_REWORK_UPDATED: "production-plan-rework-updated",
  SHIFT_RUNTIME_STAT_UPDATED: "shift-runtime-stat-updated",
  PRODUCTION_PLAN_COUNTDOWN_ESCALATION: "production-plan-countdown-escalation",
  MINOR_DOWNTIME_CREATED: "minor-downtime-created",
  PRODUCTION_PLAN_DOWNTIME_TRIGGER_SHUTDOWN: "production-plan-downtime-trigger-shutdown",

  // SOCKET
  ACTIVE_SHIFT_UPDATED_SOCKET: "active-shift-updated",
  PRODUCTION_PLAN_ACTIVE_UPDATED_SOCKET: "active-production-plan-updated",
  PRODUCTION_PLAN_STAT_UPDATED_SOCKET: "production-plan-stat-updated",
  PRODUCTION_PLAN_RUNTIME_STAT_UPDATED_SOCKET: "production-plan-runtime-stat-updated",
  PRODUCTION_DOWNTIME_QUEUE_UPDATED_SOCKET: "production-downtime-queue-updated",
  PRODUCTION_PLAN_REWORK_UPDATED_SOCKET: "production-plan-rework-updated",
  PRODUCTION_PLAN_REJECT_UPDATED_SOCKET: "production-plan-reject-updated",
  UNPLANNED_DOWNTIME_CREATED_SOCKET: "unplanned-downtime-created",
  PLANNED_DOWNTIME_STARTED_SOCKET: "planned-downtime-started",
  PLC_PLANNED_DOWNTIME_STARTED_SOCKET: "plc-planned-downtime-started",
  PLC_UNPLANNED_DOWNTIME_CREATED_SOCKET: "plc-unplanned-downtime-created",
  SHIFT_RUNTIME_STAT_UPDATED_SOCKET: "shift-runtime-stat-updated",
  PRODUCTION_PLAN_COUNTDOWN_ESCALATION_SOCKET: "active-production-plan-will-stopped",
  SMALL_STOP_CREATED_SOCKET: "small-stop-created",
  SHIFT_LABEL_UPDATED_SOCKET: "shift-label-name-updated",
  LINE_CODE_ACTIVE_SOCKET: "line-code-active",
  LINE_CODE_ACTIVE_STATE_SOCKET: "line-code-active-state",
} as const;

export const QUEUE = {
  PRODUCTION_PLAN_STOP: "production-plan-stop",
  PRODUCTION_PLAN_OEE: "production-plan-oee",
  PRODUCTION_PLAN_STATS: "production-plan-stats",
  PRODUCTION_PLAN_COUNTDOWN_ESCALATION: "production-plan-countdown-escalation",
  PRODUCTION_PLAN_DOWNTIME_TRIGGER_SHUTDOWN: "downtime-trigger-shutdown",
  LOG_ACTIVITY: "log-activity",
  SHIFT_START: "shift-start",
  SHIFT_STATS: "shift-stats",
  SHIFT_CRON: "shift-cron",
  SHIFT_OEE_SHIFTLY: "shift-oee-shiftly",
  LOG_DOWNTIME_LOG_ACTIVITY: "log-downtime-log-activity",
  UPDATE_REPORT: "update-report",
} as const;

export type QueueKey = keyof typeof QUEUE;
export type QueueValue = typeof QUEUE[QueueKey];

export type EventKey = keyof typeof EVENTS;
export type EventValue = typeof EVENTS[EventKey];

export const QUEUE_KEYS: QueueKey[] = Object.keys(QUEUE) as QueueKey[];
export const QUEUE_VALUES: QueueValue[] = Object.values(QUEUE);
export const EVENTS_KEYS: EventKey[] = Object.keys(EVENTS) as EventKey[];
export const EVENTS_VALUES: EventValue[] = Object.values(EVENTS);
