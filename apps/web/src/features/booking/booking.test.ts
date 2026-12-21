import { describe, expect, it } from "vitest";
import { en } from "../../content/en";
import { mn } from "../../content/mn";
import { BOOKING_TIMES, formatBookingDate } from "./booking-confirmation";

describe("booking helpers", () => {
  it("offers half-hour slots from 10:00 to 21:00", () => {
    expect(BOOKING_TIMES[0]).toBe("10:00");
    expect(BOOKING_TIMES[1]).toBe("10:30");
    expect(BOOKING_TIMES.at(-1)).toBe("21:00");
  });

  it("formats dates per locale", () => {
    expect(formatBookingDate("2026-12-24", mn.booked)).toBe("12.24, Пүрэв");
    expect(formatBookingDate("2026-12-24", en.booked)).toBe("Thu 24 Dec");
  });
});
