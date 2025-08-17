export function formatNumber(value: number): number {
  return Number(value.toFixed(3));
}

export function formatNumberWithDecimal(value: string | number) {
  // Convert to number first
  const num = typeof value === "string" ? Number.parseFloat(value) : value;

  // Format with commas instead of decimal points
  return num.toFixed(2).replace(".", ",");
};

export function convertLongTimestamp(timestamp: any): string {
  let date: Date | null = null;
  if (typeof timestamp === "object" && timestamp?.low !== undefined && timestamp?.high !== undefined) {
    // Handle Long object format
    const milliseconds = (timestamp.high * 2 ** 32 + (timestamp.low >>> 0));
    date = new Date(milliseconds);
  }
  else if (typeof timestamp === "string") {
    // Handle ISO string format
    // Check if string is a valid date
    const parsedDate = new Date(timestamp);
    if (!Number.isNaN(parsedDate.getTime())) {
      return timestamp;
    }
  }
  else if (typeof timestamp === "number") {
    // Handle numeric timestamp
    date = new Date(timestamp);
  }
  if (date && !Number.isNaN(date.getTime())) {
    return date.toISOString();
  }
  return timestamp;
}

export function convertHoursToMinutes(hours: number): number {
  return formatNumber(hours * 60);
}

export function NaNToZero(value: number): number {
  return Number.isNaN(value) ? 0 : value;
}

// format into HH:MM:SS
export function formaTimeIntoMilitaryTime(timeInHours: number): string {
  const hours = Math.floor(timeInHours);
  const minutes = Math.floor((timeInHours % 1) * 60);
  const seconds = Math.floor((((timeInHours % 1) * 60) - minutes) * 60);
  return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}

export function formatTimeDisplay(timeInHours: number, mode: "short" | "long" = "long"): string {
  const isNegative = timeInHours < 0;
  const absoluteTimeInHours = Math.abs(timeInHours);

  const days = Math.floor(absoluteTimeInHours / 24);
  const hours = Math.floor(absoluteTimeInHours % 24);
  const minutes = Math.floor((absoluteTimeInHours - Math.floor(absoluteTimeInHours)) * 60);
  const seconds = Math.floor((((absoluteTimeInHours - Math.floor(absoluteTimeInHours)) * 60) - minutes) * 60);

  const sign = isNegative ? "-" : "";

  let result = sign;
  if (mode === "short") {
    if (days > 0) {
      result += `${days.toString().padStart(2, "0")} d`;
    }
    if (hours > 0) {
      result += " ";
      result += `${hours.toString().padStart(2, "0")} h`;
    }
    return result;
  }
  else if (mode === "long") {
    if (days > 0) {
      result += `${days.toString().padStart(2, "0")} d `;
    }
    if (hours > 0) {
      result += `${hours.toString().padStart(2, "0")} h ${minutes.toString().padStart(2, "0")} m ${seconds.toString().padStart(2, "0")} s`;
    }
    else if (minutes > 0) {
      result += `${minutes.toString().padStart(2, "0")} m ${seconds.toString().padStart(2, "0")} s`;
    }
    else {
      result += `${seconds.toString().padStart(2, "0")} s`;
    }
    return result;
  }
  else {
    return `${timeInHours} h`;
  }
}
