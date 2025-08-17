import type { types } from "cassandra-driver";

export type { types as Types };

export interface ActualProductionDataType {
  production_plan_id: string;
  timestamp: string;
  id: string;
  line: string;
  value: number;
}

export interface DowntimeDataType {
  production_plan_id: string;
  downtime_counter: string;
  id: string;
  action: string;
  category: string;
  detail_reason: string;
  device_code: string;
  duration: string;
  end: string;
  has_reason: boolean;
  line: string;
  machine: string;
  reason: string;
  start: string;
  created_by_id: string;
  created_by: string;
  area: string;
  factory: string;
}

export interface RawRejectDataType {
  id: string;
  production_plan_id: string;
  line: string;
  created_at: string;
  created_by: string;
  raw_value: number;
  reason: string;
  unit: string;
  value: number;
}

export interface RawReworkDataType {
  production_plan_id: string;
  unit: string;
  id: string;
  created_at: string;
  created_by: string;
  line: string;
  value: number;
}

export interface RawSensorDataType {
  production_plan_id: string;
  machine_id: string;
  action_type: string;
  timestamp: number;
  area: string;
  end: number;
  label: string;
  line: string;
  production_plan_number: string;
  quality: number;
  shift_end: string;
  shift_start: string;
  sku_name: string;
  start: number;
  value: number;
}

export interface RawStatDataType {
  production_plan_id: string;
  actual_production: number;
  finish_good: number;
  total_production: number;
}

export interface ShiftActualProductionType {
  id: string;
  line: string;
  shift: string;
  sku: string;
  timestamp: string;
  value: number;
}

export interface ShiftDowntimeDataType {
  category: string;
  detail_reason: string;
  duration_minute: number | null;
  end_time: string;
  id: string;
  line: string;
  machine_id: string;
  reason: string;
  start_time: string;
  timestamp: string;
  created_by_id: string;
  created_by: string;
  action: string;
  area: string;
  factory: string;
}

export interface ShiftOutProductionDataType {
  id: string;
  line: string;
  machine_id: string;
  shift: string;
  sku: string;
  timestamp: string;
  value: number;
}

export interface ShiftReworkDataType {
  id: string;
  line: string;
  sku: string;
  unit: string;
  value: number;
  created_at: string;
  created_by: string;
}

export interface ShiftRejectDataType {
  id: string;
  line: string;
  reason: string;
  sku: string;
  unit: string;
  value: number;
  created_at: string;
  created_by: string;
}

export interface ShiftSensorDataType {
  area: string;
  id: string;
  label: string;
  line: string;
  machine_id: string;
  action_type: string;
  quality: number;
  sku: string;
  timestamp: string;
  value: number;
}

export interface DowntimeDataByHierarchyIdDataType {
  factory: string;
  area: string;
  line: string;
  timestamp: string;
  id: string;
  action: { name: string }[];
  category: "UNPLANNED" | "SMALL_STOP" | "PLANNED";
  created_by: string;
  created_by_id: string;
  detail_reason: string;
  device_code: string;
  duration: number;
  end: string;
  has_reason: boolean;
  reason: string;
  start: string;
}

export interface DowntimeDataByHierarchyTimestampDataType {
  factory: string;
  area: string;
  line: string;
  timestamp: string;
  id: string;
  action: { name: string }[];
  category: "UNPLANNED" | "SMALL_STOP" | "PLANNED";
  created_by: string;
  created_by_id: string;
  detail_reason: string;
  device_code: string;
  duration: number;
  end: string;
  has_reason: boolean;
  reason: string;
  start: string;
}
