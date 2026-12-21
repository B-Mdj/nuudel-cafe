import { describe, expect, it } from "vitest";
import { minutesInUlaanbaatar, todayInUlaanbaatar } from "./time";

describe("Ulaanbaatar time", () => {
  it("rolls the date over at 16:00 UTC", () => {
    expect(todayInUlaanbaatar(Date.parse("2026-12-31T15:59:59Z"))).toBe("2026-12-31");
    expect(todayInUlaanbaatar(Date.parse("2026-12-31T16:00:00Z"))).toBe("2027-01-01");
  });
  it("gives minutes since local midnight", () => {
    expect(minutesInUlaanbaatar(Date.parse("2026-12-31T16:00:00Z"))).toBe(0);
    expect(minutesInUlaanbaatar(Date.parse("2026-12-31T04:45:00Z"))).toBe(12 * 60 + 45);
  });
});
