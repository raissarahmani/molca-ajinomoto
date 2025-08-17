import { expect, it } from "vitest";

import { calculateShiftDuration } from "./oee.js";

it.each([
  [new Date("2021-01-01 07:00:00"), new Date("2021-01-01 15:00:00"), 8],
  [new Date("2021-01-01 07:00:00"), new Date("2021-01-01 23:00:00"), 16],
])("(%s - %s) -> %i hours", (start, end, expected) => {
  const shiftDuration = calculateShiftDuration(start, end);
  expect(shiftDuration).toBe(expected);
});

it.todo("calculateConvertedCount");
