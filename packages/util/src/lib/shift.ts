import dayjs from "dayjs";

import { formatTimeDisplay } from "./number.js";

/*
SHIFT:
- start >= 07:00 - end < 15:00 = SHIFT 1
- start >= 15:00 - end < 23:00 = SHIFT 2
- start >= 23:00 - end < 07:00 = SHIFT 3
*/
export const SHIFTS = {
  SHIFT_1: "shift 1",
  SHIFT_2: "shift 2",
  SHIFT_3: "shift 3",
} as const;

export const SHIFT_IDS = {
  SHIFT_1: 1,
  SHIFT_2: 2,
  SHIFT_3: 3,
} as const;

export const SHIFT_OPTIONS = Object.values(SHIFT_IDS).map(shift => ({
  value: shift,
  label: `Shift ${shift}`,
}));

export const CALENDAR_TIME = 1;
export const SHIFT_TIME = 8;
export const TOTAL_SHIFT = 3;

export type Shift = typeof SHIFTS[keyof typeof SHIFTS];
export type ShiftId = typeof SHIFT_IDS[keyof typeof SHIFT_IDS];

export function getShift(start: Date, end: Date): [Shift, Shift] {
  if (!(start instanceof Date) || !(end instanceof Date)) {
    throw new TypeError("Invalid date inputs");
  }

  const startHours = start.getHours();
  const endHours = end.getHours();

  function getSingleShift(hours: number): Shift {
    if (hours >= 7 && hours < 15) {
      return SHIFTS.SHIFT_1;
    }
    else if (hours >= 15 && hours < 23) {
      return SHIFTS.SHIFT_2;
    }
    else {
      return SHIFTS.SHIFT_3;
    }
  }

  return [getSingleShift(startHours), getSingleShift(endHours)];
}

export function getShiftId(shift: Shift): ShiftId {
  switch (shift) {
    case SHIFTS.SHIFT_1:
      return SHIFT_IDS.SHIFT_1;
    case SHIFTS.SHIFT_2:
      return SHIFT_IDS.SHIFT_2;
    case SHIFTS.SHIFT_3:
      return SHIFT_IDS.SHIFT_3;
  }
}

export function getShiftIdFromNow(now: Date): ShiftId {
  const [start, _] = getShift(now, now);
  return getShiftId(start);
}

export function getTimeShiftStart(now: Date): Date {
  const hours = now.getHours();
  const result = new Date(now);

  if (hours >= 7 && hours < 15) {
    // Shift 1 starts at 07:00
    result.setHours(7, 0, 0, 0);
  }
  else if (hours >= 15 && hours < 23) {
    // Shift 2 starts at 15:00
    result.setHours(15, 0, 0, 0);
  }
  else {
    // Shift 3 starts at 23:00
    if (hours < 7) {
      result.setDate(result.getDate() - 1);
    }
    result.setHours(23, 0, 0, 0);
  }

  return result;
}

export function getTimeShiftEnd(now: Date): Date {
  const hours = now.getHours();
  const result = new Date(now);

  if (hours >= 7 && hours < 15) {
    // Shift 1 ends at 15:00
    result.setHours(15, 0, 0, 0);
  }
  else if (hours >= 15 && hours < 23) {
    // Shift 2 ends at 23:00
    result.setHours(23, 0, 0, 0);
  }
  else {
    // Shift 3 ends at 07:00 next day
    result.setHours(7, 0, 0, 0);
    if (hours >= 23) {
      result.setDate(result.getDate() + 1);
    }
  }

  return result;
}

export function getShiftHourStartAndEndFromId(shiftId: number, date: Date): [Date, Date] {
  const hours = date.getHours();

  // Adjust the date for shift 3 if we're in the early hours of the next day
  const adjustedDate = new Date(date);
  if (shiftId === SHIFT_IDS.SHIFT_3 && hours < 7) {
    adjustedDate.setDate(adjustedDate.getDate() - 1);
  }

  // Create separate Date objects for start and end times
  const startDate = new Date(adjustedDate.getFullYear(), adjustedDate.getMonth(), adjustedDate.getDate());
  const endDate = new Date(adjustedDate.getFullYear(), adjustedDate.getMonth(), adjustedDate.getDate());

  let startTime, endTime;

  switch (shiftId) {
    case SHIFT_IDS.SHIFT_1:
      startTime = startDate.setHours(7, 0, 0, 0);
      endTime = endDate.setHours(15, 0, 0, 0);
      break;
    case SHIFT_IDS.SHIFT_2:
      startTime = startDate.setHours(15, 0, 0, 0);
      endTime = endDate.setHours(23, 0, 0, 0);
      break;
    case SHIFT_IDS.SHIFT_3:
      startTime = startDate.setHours(23, 0, 0, 0);
      // For shift 3, end time is on the next day
      endDate.setDate(endDate.getDate() + 1);
      endTime = endDate.setHours(7, 0, 0, 0);
      break;
    default:
      throw new Error("Invalid shift id");
  }

  return [new Date(startTime), new Date(endTime)];
}

export function getShiftHourStartAndEndFromIdForDateString(shiftId: number, dateString: string): [Date, Date] {
  const date = new Date(dateString);

  // Create separate Date objects for start and end times
  const startDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const endDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());

  let startTime, endTime;

  switch (shiftId) {
    case SHIFT_IDS.SHIFT_1:
      startTime = startDate.setHours(7, 0, 0, 0);
      endTime = endDate.setHours(15, 0, 0, 0);
      break;
    case SHIFT_IDS.SHIFT_2:
      startTime = startDate.setHours(15, 0, 0, 0);
      endTime = endDate.setHours(23, 0, 0, 0);
      break;
    case SHIFT_IDS.SHIFT_3:
      startTime = startDate.setHours(23, 0, 0, 0);
      // For shift 3, end time is on the next day
      endDate.setDate(endDate.getDate() + 1);
      endTime = endDate.setHours(7, 0, 0, 0);
      break;
    default:
      throw new Error("Invalid shift id");
  }

  return [new Date(startTime), new Date(endTime)];
}

export function totalAggregateShift(start: Date, end: Date): number {
  if (!(start instanceof Date) || !(end instanceof Date)) {
    throw new TypeError("Invalid date inputs");
  }

  const diffMs = end.getTime() - start.getTime();
  const diffHours = diffMs / (1000 * 60 * 60);

  // Each shift is 8 hours, so divide total hours by 8 and round up
  // We round up because even a partial shift counts as a full shift
  return Math.ceil(diffHours / 8);
}

export function getShiftsBetweenDates(startDate: Date, endDate: Date) {
  const shifts: Array<{ shiftId: number; shiftStartTime: Date; shiftEndTime: Date; startTime: Date; endTime: Date }> = [];
  const totalDays = dayjs(endDate).diff(dayjs(startDate), "days");

  for (let dayOffset = 0; dayOffset <= totalDays; dayOffset++) {
    const currentDate = dayjs(startDate).add(dayOffset, "days").toDate();

    // For each day, check all 3 shifts
    [SHIFT_IDS.SHIFT_1, SHIFT_IDS.SHIFT_2, SHIFT_IDS.SHIFT_3].forEach((shiftId) => {
      const [shiftStart, shiftEnd] = getShiftHourStartAndEndFromId(shiftId, currentDate);

      // Only include shifts that overlap with our date range
      // A shift overlaps if:
      // 1. The shift starts before or at the end of the production plan AND
      // 2. The shift ends after or at the start of the production plan
      if (shiftStart <= endDate && shiftEnd >= startDate) {
        // Only include the shift if there is actual overlap in the time period
        const overlapStart = new Date(Math.max(shiftStart.getTime(), startDate.getTime()));
        const overlapEnd = new Date(Math.min(shiftEnd.getTime(), endDate.getTime()));

        if (overlapStart < overlapEnd) {
          shifts.push({
            shiftStartTime: shiftStart,
            shiftEndTime: shiftEnd,
            shiftId,
            startTime: overlapStart,
            endTime: overlapEnd,
          });
        }
      }
    });
  }

  return shifts;
}

export function getRemainingShiftTimeFromNow(now: Date): string {
  const endTime = getTimeShiftEnd(now);
  endTime.setMinutes(endTime.getMinutes() + 15);
  const diff = dayjs(endTime).diff(dayjs(now), "hours", true);
  return formatTimeDisplay(diff);
}

export function getRemainingDayBasedOnShiftTimeFromNow(now: Date): string {
  const [_, end] = getShiftHourStartAndEndFromId(SHIFT_IDS.SHIFT_3, now);
  end.setMinutes(end.getMinutes() + 15);
  const diff = dayjs(end).diff(dayjs(now), "hours", true);
  return formatTimeDisplay(diff);
}

export function getShiftHourStartAndEndFromDateString(dateString: string): [Date, Date] {
  const date = new Date(dateString);

  // Create separate Date objects for start and end times
  const startDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const endDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());

  const startTime = startDate.setHours(7, 0, 0, 0);
  endDate.setDate(endDate.getDate() + 1);
  const endTime = endDate.setHours(7, 0, 0, 0);

  return [new Date(startTime), new Date(endTime)];
}

export function getShiftHourStartAndEndFromMonthString(monthString: string): [Date, Date] {
  // monthString format: YYYY-MM
  const [year, month] = monthString.split("-");
  const startDate = new Date(Number.parseInt(year), Number.parseInt(month) - 1, 1);
  startDate.setHours(7, 0, 0, 0);
  const endDate = new Date(Number.parseInt(year), Number.parseInt(month), 1);
  endDate.setHours(7, 0, 0, 0);

  return [startDate, endDate];
}

// i want to create a function that will return boolean
// to check if the date is on same day from shift 1 to 3
export function isSameDay(date1: Date, date2: Date): boolean {
  if (!(date1 instanceof Date) || !(date2 instanceof Date)) {
    throw new TypeError("Invalid date inputs");
  }

  // Get the day boundaries for both dates (from 07:00 to 07:00 next day)
  const [start1, end1] = getShiftHourStartAndEndFromDateString(date1.toISOString().split("T")[0]);
  const [start2, end2] = getShiftHourStartAndEndFromDateString(date2.toISOString().split("T")[0]);

  // Check if both dates fall within the same day boundaries
  return date1 >= start1 && date1 <= end1 && date2 >= start2 && date2 <= end2
    && start1.getTime() === start2.getTime();
}
