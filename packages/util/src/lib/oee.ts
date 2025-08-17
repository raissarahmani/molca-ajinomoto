import dayjs from "dayjs";

export interface DowntimeRow {
  has_reason: boolean;
  category: string;
  duration: number;
  end: Date | null;
}

export interface ReworkRejectRow {
  unit: string;
  value: number;
}

export const MS_TO_HOURS = 1000 * 60 * 60;

function formatNumber(value: number): number {
  return Number(value.toFixed(3));
}

export function calculateShiftDuration(start: Date, end: Date): number {
  return formatNumber(((end.getTime() - start.getTime()) / MS_TO_HOURS));
}

export function calculateAvailableTime(workingTime: number, calendarTime: number, shiftDuration: number): number {
  return formatNumber(workingTime * calendarTime * shiftDuration);
}

export function calculatePlannedDowntime(downtimes: DowntimeRow[]): number {
  return formatNumber(downtimes
    .filter(downtime => downtime.category === "PLANNED")
    .reduce((acc, downtime) => {
      const DURATION_MS = Number(downtime.duration);

      const hours = dayjs(DURATION_MS).diff(dayjs(0), "hour");
      const minutes = dayjs(DURATION_MS).diff(dayjs(0), "minute") % 60;
      const seconds = dayjs(DURATION_MS).diff(dayjs(0), "second") % 60;

      const DECIMAL_DURATION = formatNumber((hours + minutes / 60 + seconds / 3600));

      return acc + DECIMAL_DURATION;
    }, 0));
}

export function calculateUnplannedDowntime(downtimes: DowntimeRow[]): number {
  return formatNumber(downtimes
    .filter(downtime => downtime.end !== null && downtime.duration !== null && downtime.category === "UNPLANNED")
    .reduce((acc, downtime) => {
      const DURATION_MS = Number(downtime.duration);

      const hours = dayjs(DURATION_MS).diff(dayjs(0), "hour");
      const minutes = dayjs(DURATION_MS).diff(dayjs(0), "minute") % 60;
      const seconds = dayjs(DURATION_MS).diff(dayjs(0), "second") % 60;

      const DECIMAL_DURATION = formatNumber((hours + minutes / 60 + seconds / 3600));

      return acc + DECIMAL_DURATION;
    }, 0));
}

export function calculateSmallStopDowntime(downtimes: DowntimeRow[]): number {
  return formatNumber(downtimes
    .filter(downtime => downtime.category === "SMALL_STOP")
    .reduce((acc, downtime) => {
      const DURATION_MS = Number(downtime.duration);

      const hours = dayjs(DURATION_MS).diff(dayjs(0), "hour");
      const minutes = dayjs(DURATION_MS).diff(dayjs(0), "minute") % 60;
      const seconds = dayjs(DURATION_MS).diff(dayjs(0), "second") % 60;

      const DECIMAL_DURATION = formatNumber((hours + minutes / 60 + seconds / 3600));

      return acc + DECIMAL_DURATION;
    }, 0));
}

export function calculatePlannedDowntimeMinutes(downtimes: DowntimeRow[]): number {
  return formatNumber(downtimes
    .filter(downtime => downtime.category === "PLANNED")
    .reduce((acc, downtime) => {
      const minutes = Number(downtime.duration);
      const hours = formatNumber(minutes / 60);

      return acc + hours;
    }, 0));
}

export function calculateUnplannedDowntimeMinutes(downtimes: DowntimeRow[]): number {
  return formatNumber(downtimes
    .filter(downtime => downtime.end !== null && downtime.duration !== null && downtime.category === "UNPLANNED")
    .reduce((acc, downtime) => {
      const minutes = Number(downtime.duration);
      const hours = formatNumber(minutes / 60);

      return acc + hours;
    }, 0));
}

export function calculateSmallStopDowntimeMinutes(downtimes: DowntimeRow[]): number {
  return formatNumber(downtimes
    .filter(downtime => downtime.category === "SMALL_STOP")
    .reduce((acc, downtime) => {
      const minutes = Number(downtime.duration);
      const hours = formatNumber(minutes / 60);

      return acc + hours;
    }, 0));
}

export function calculateRealTargetProduction(
  productionTime: number,
  cycleTime: number,
): number {
  return formatNumber(productionTime * cycleTime);
}

export function calculateFullTargetProduction(
  operationTime: number,
  cycleTime: number,
): number {
  return formatNumber(operationTime * cycleTime);
}

export function calculateProductionTime(availableTime: number, plannedDowntimes: number): number {
  return formatNumber(availableTime - plannedDowntimes);
}

export function calculateOperationTime(productionTime: number, unplannedDowntimes: number): number {
  return formatNumber(productionTime - unplannedDowntimes);
}

export function calculateReduceSpeed(actualRunningDuration: number, actualProduction: number, cycleTime: number): number {
  return formatNumber((actualRunningDuration - actualProduction) / cycleTime);
}

export function calculateNetOperationTime(operationTime: number, reduceSpeed: number): number {
  return formatNumber(operationTime - reduceSpeed);
}

export function calculateRunningTimeInHour(startTime: Date, endTime: Date): number {
  return formatNumber((endTime.getTime() - startTime.getTime()) / MS_TO_HOURS);
}

export function calculateActualRunningProduction(runningTimeInHour: number, cycleTime: number, plannedDowntimes: number, unplannedDowntimes: number, smallStopDowntimes: number): number {
  return formatNumber((runningTimeInHour - plannedDowntimes - unplannedDowntimes - smallStopDowntimes) * cycleTime);
}

export function calculateConvertedCount(
  rows: ReworkRejectRow[],
  mainUnit: { package: string },
  otherUnits: { package: string }[],
  conversions: { unit: string; value: string }[],
): number {
  const result = rows.map((row) => {
    if (row.unit === mainUnit.package) {
      return row.value * 1;
    }
    else if (otherUnits.some(unit => unit.package === row.unit)) {
      const convertValue = conversions.find(
        conversion => conversion.unit === `${mainUnit.package}/${row.unit}`,
      )?.value ?? 0;
      return row.value * Number(convertValue);
    }
    else {
      return row.value * 0;
    }
  }).reduce((acc, curr) => acc + curr, 0);

  return formatNumber(result);
}

export function calculateGPTotalProduction(
  endLineCount: number,
  rejectCount: number,
  reworkCount: number,
  cartonConversionValue: number,
): number {
  return formatNumber((Number(endLineCount) * Number(cartonConversionValue)) + Number(rejectCount) - Number(reworkCount));
}

export function calculateGPFinishGood(
  endLineCount: number,
  rejectCount: number,
  cartonConversionValue: number,
): number {
  return formatNumber((Number(endLineCount) - Number(rejectCount)) * Number(cartonConversionValue));
}

export function calculatePBFinishGood(endLineCount: number, rejectCount: number): number {
  return formatNumber(Number(endLineCount) - Number(rejectCount));
}

export function calculateOEEMetrics(
  operationTime: number,
  productionTime: number,
  netOperationTime: number,
  valueAddedOperationTime: number,
  availableTime: number,
) {
  const availability = operationTime / productionTime;
  const performance = netOperationTime / operationTime;
  const quality = valueAddedOperationTime / netOperationTime;
  const oee = availability * performance * quality;
  const utilization = availableTime / 24;
  const teep = oee * utilization;

  return {
    availability: formatNumber(availability * 100),
    performance: formatNumber(performance * 100),
    quality: formatNumber(quality * 100),
    oee: formatNumber(oee * 100),
    utilization: formatNumber(utilization * 100),
    teep: formatNumber(teep * 100),
  };
}

export function calculateMTBF(downtimeFreq: number, runningDuration: number, unplannedDowntime: number): number {
  if (downtimeFreq === 0) {
    return 0;
  }
  return formatNumber((runningDuration - unplannedDowntime) / downtimeFreq);
}

export function calculateMTTR(downtimeFreq: number, unplannedDowntime: number): number {
  if (downtimeFreq === 0) {
    return 0;
  }
  return formatNumber(unplannedDowntime / downtimeFreq);
}

export function calculateMTTF(mtbf: number, mttr: number): number {
  if (mtbf === 0 || mttr === 0) {
    return 0;
  }
  return formatNumber(Math.abs(mtbf - mttr));
}
