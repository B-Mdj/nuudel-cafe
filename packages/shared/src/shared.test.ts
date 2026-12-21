import { describe, expect, it } from "vitest";
import { createBookingSchema, createOrderSchema, formatMNT, makeRef, menu, MN_PHONE_REGEX } from "./index";

describe("MN_PHONE_REGEX", () => {
  it.each(["99112233", "+97699112233", "+976 99112233", "+976-99112233"])("accepts %s", (phone) => {
    expect(MN_PHONE_REGEX.test(phone)).toBe(true);
  });
  it.each(["9911223", "991122334", "97699112233", "+1 99112233", "9911 2233", ""])("rejects %j", (phone) => {
    expect(MN_PHONE_REGEX.test(phone)).toBe(false);
  });
});

describe("helpers", () => {
  it("formats tögrög", () => {
    expect([0, 500, 13_000, 1_234_567].map(formatMNT)).toEqual(["₮0", "₮500", "₮13,000", "₮1,234,567"]);
  });
  it("makes prefixed references", () => {
    expect(makeRef("NC")).toMatch(/^NC-[A-HJ-NP-Z2-9]{6}$/);
    expect(makeRef("NB")).toMatch(/^NB-/);
  });
  it("has unique menu ids", () => {
    const ids = menu.flatMap((category) => category.items.map((item) => item.id));
    expect(ids).toHaveLength(12);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("schemas", () => {
  const order = { items: [{ id: "buuz", qty: 1 }], name: "Бат", phone: "99112233", pickup: "asap" };
  const booking = { date: "2030-01-31", time: "18:30", guests: 4, name: "Бат", phone: "99112233" };

  it.each(["asap", "00:00", "23:59"])("accepts pickup %s", (pickup) => {
    expect(createOrderSchema.safeParse({ ...order, pickup }).success).toBe(true);
  });
  it.each(["24:00", "9:00", "later"])("rejects pickup %s", (pickup) => {
    expect(createOrderSchema.safeParse({ ...order, pickup }).success).toBe(false);
  });
  it("rejects empty orders and bad quantities", () => {
    expect(createOrderSchema.safeParse({ ...order, items: [] }).success).toBe(false);
    for (const qty of [0, -1, 1.5, 21]) {
      expect(createOrderSchema.safeParse({ ...order, items: [{ id: "buuz", qty }] }).success).toBe(false);
    }
  });
  it("limits guests to 1–12 and rejects impossible dates", () => {
    expect(createBookingSchema.safeParse(booking).success).toBe(true);
    expect(createBookingSchema.safeParse({ ...booking, guests: 0 }).success).toBe(false);
    expect(createBookingSchema.safeParse({ ...booking, guests: 13 }).success).toBe(false);
    expect(createBookingSchema.safeParse({ ...booking, date: "2030-02-30" }).success).toBe(false);
  });
});
