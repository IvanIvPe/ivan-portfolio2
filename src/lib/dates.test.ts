import { describe, expect, it } from "vitest";

import { formatMonth, formatRange } from "./dates";

describe("formatMonth", () => {
  it("formats a year-month as short month and year", () => {
    expect(formatMonth("2026-04")).toBe("Apr 2026");
  });
});

describe("formatRange", () => {
  it("uses 'present' for an open-ended range", () => {
    expect(formatRange("2026-04", null)).toBe("Apr 2026 – present");
  });

  it("formats a closed range with an en dash", () => {
    expect(formatRange("2025-04", "2025-10")).toBe("Apr 2025 – Oct 2025");
  });
});
