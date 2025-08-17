import { describe, expect, it } from "vitest";

import { formaTimeIntoMilitaryTime, formatNumber, formatTimeDisplay } from "./number.js";

describe("formatNumber [Happy Path]", () => {
  it("should format a number to 3 decimal places", () => {
    expect(formatNumber(123.456)).toBe(123.456);
  });

  it("should format a number to 2 decimal places", () => {
    expect(formatNumber(123.450)).toBe(123.45);
  });
});

describe("formatTimeDisplay [Happy Path]", () => {
  it("should format a number to time display [short][1]", () => {
    expect(formatTimeDisplay(48, "short")).toBe("02 d");
  });

  it("should format a number to time display [short][2]", () => {
    expect(formatTimeDisplay(721, "short")).toBe("30 d 01 h");
  });

  it("should format a number to time display [long][1]", () => {
    expect(formatTimeDisplay(48, "long")).toBe("02 d 00 s");
  });

  it("should format a number to time display [long][2]", () => {
    expect(formatTimeDisplay(721, "long")).toBe("30 d 01 h 00 m 00 s");
  });
});

describe("formaTimeIntoMilitaryTime [Happy Path]", () => {
  it("should format a number to time display [short][1]", () => {
    expect(formaTimeIntoMilitaryTime(48)).toBe("48:00:00");
  });

  it("should format a number to time display [short][2]", () => {
    expect(formaTimeIntoMilitaryTime(721)).toBe("721:00:00");
  });
});
