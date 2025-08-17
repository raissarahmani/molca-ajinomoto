/**
 * Get a list of months for a fiscal year that runs from April to March
 * @param year - The fiscal year (e.g., 2025 means April 2025 - March 2026)
 * @returns Array of month objects with year and month information
 */
export function getFiscalYearMonths(year: number) {
  const months = [];

  // Fiscal year starts in April of the given year
  // and ends in March of the next year
  const startYear = year;
  const endYear = year + 1;

  // Add months from April to December of the start year
  for (let month = 4; month <= 12; month++) {
    months.push({
      year: startYear,
      month,
      monthName: getMonthName(month),
      fiscalYear: year,
    });
  }

  // Add months from January to March of the end year
  for (let month = 1; month <= 3; month++) {
    months.push({
      year: endYear,
      month,
      monthName: getMonthName(month),
      fiscalYear: year,
    });
  }

  return months;
}

/**
 * Get month name from month number
 * @param month - Month number (1-12)
 * @returns Month name
 */
function getMonthName(month: number): string {
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  return monthNames[month - 1];
}

/**
 * Get the number of days in a month
 * @param month - Month number (1-12)
 * @param year - Year (needed for leap year calculation)
 * @returns Number of days in the month
 */
function getDaysInMonth(month: number, year: number): number {
  return new Date(year, month, 0).getDate();
}

/**
 * Get array of dates from month and year
 * @param month - Month number (1-12)
 * @param year - Year
 * @returns Array of Date objects for each day in the month
 */
export function getDateFromMonthAndYear(month: number, year: number): Date[] {
  const dates = [];
  const daysInMonth = getDaysInMonth(month, year);

  for (let day = 1; day <= daysInMonth; day++) {
    dates.push(new Date(year, month - 1, day));
  }

  return dates;
}

export function getYearsOnlyFiscalYear(now: Date): [number, number] {
  const year = now.getFullYear();
  const month = now.getMonth() + 1;

  if (month >= 4) {
    return [year, year + 1];
  }

  return [year - 1, year];
}
