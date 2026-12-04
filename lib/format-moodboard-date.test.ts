import { describe, expect, it } from "vitest";
import { formatMoodboardDate } from "./format-moodboard-date";

describe("formatMoodboardDate", () => {
  it.each([
    ["2026-12-03T18:30:00Z", "4th December 2026 Friday"],
    ["2026-12-10T18:30:00Z", "11th December 2026 Friday"],
    ["2026-12-11T18:30:00Z", "12th December 2026 Saturday"],
    ["2026-12-12T18:30:00Z", "13th December 2026 Sunday"],
    ["2026-12-20T18:30:00Z", "21st December 2026 Monday"],
    ["2026-12-21T18:30:00Z", "22nd December 2026 Tuesday"],
  ])("formats %s as a Pune-local date", (instant, expected) => {
    expect(formatMoodboardDate(new Date(instant))).toBe(expected);
  });
});
