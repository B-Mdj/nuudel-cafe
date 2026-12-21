import { describe, expect, it } from "vitest";
import { validateBooking } from "./booking-validation";
import type { BookingValues } from "./booking-validation";

const today = "2026-12-22";
const valid: BookingValues = { date: today, time: "19:00", guests: "2", name: "Болор", phone: "99112233", note: "" };

function badFields(values: Partial<BookingValues>): string[] {
  const result = validateBooking({ ...valid, ...values }, today);
  return result.ok ? [] : [...result.bad].sort();
}

describe("validateBooking", () => {
  it("accepts a complete booking and drops an empty note", () => {
    const result = validateBooking({ ...valid, note: "   " }, today);
    expect(result).toEqual({ ok: true, booking: { date: today, time: "19:00", guests: 2, name: "Болор", phone: "99112233" } });
  });

  it("rejects past dates but allows today and later", () => {
    expect(badFields({ date: "2026-12-21" })).toEqual(["date"]);
    expect(badFields({ date: "2027-01-05" })).toEqual([]);
  });

  it("requires a name and exactly 8 phone digits", () => {
    expect(badFields({ name: "  ", phone: "9911223" })).toEqual(["name", "phone"]);
    expect(badFields({ phone: "991122334" })).toEqual(["phone"]);
  });

  it("limits guests to 1–12 and needs a valid time", () => {
    expect(badFields({ guests: "0" })).toEqual(["guests"]);
    expect(badFields({ guests: "13" })).toEqual(["guests"]);
    expect(badFields({ guests: "12" })).toEqual([]);
    expect(badFields({ time: "" })).toEqual(["time"]);
  });

  it("flags a missing date", () => {
    expect(badFields({ date: "" })).toEqual(["date"]);
  });
});
