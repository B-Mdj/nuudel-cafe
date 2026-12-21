import { describe, expect, it } from "vitest";
import { cartReducer, EMPTY_CART, MAX_QTY, summarize } from "./cart-reducer";
import { formatClock, pickupOptions, readyAt } from "./pickup-slots";

describe("cartReducer", () => {
  it("adds, sets and removes lines", () => {
    let cart = cartReducer(EMPTY_CART, { type: "add", id: "buuz" });
    cart = cartReducer(cart, { type: "add", id: "buuz" });
    cart = cartReducer(cart, { type: "add", id: "milk-tea" });
    expect(cart).toEqual({ buuz: 2, "milk-tea": 1 });
    cart = cartReducer(cart, { type: "set", id: "buuz", qty: 0 });
    expect(cart).toEqual({ "milk-tea": 1 });
    expect(cartReducer(cart, { type: "clear" })).toEqual({});
  });

  it("ignores unknown items and clamps quantities", () => {
    expect(cartReducer(EMPTY_CART, { type: "add", id: "pizza" })).toBe(EMPTY_CART);
    expect(cartReducer(EMPTY_CART, { type: "set", id: "buuz", qty: 99 })).toEqual({ buuz: MAX_QTY });
  });

  it("summarizes counts and display totals from menu prices", () => {
    expect(summarize({ buuz: 2, "milk-tea": 1 })).toMatchObject({ count: 3, total: 29_500 });
  });
});

describe("pickup slots", () => {
  it("offers asap and later half-hours during the day", () => {
    const { asap, times } = pickupOptions(12 * 60 + 10);
    expect(asap).toBe(true);
    expect(times[0]).toBe("13:00");
    expect(times.at(-1)).toBe("21:00");
  });

  it("starts at 10:00 before opening, without asap", () => {
    const { asap, times } = pickupOptions(8 * 60);
    expect(asap).toBe(false);
    expect(times[0]).toBe("10:00");
  });

  it("offers nothing after the kitchen closes", () => {
    expect(pickupOptions(21 * 60 + 20)).toEqual({ asap: false, times: [] });
  });

  it("formats clock times and wraps past midnight", () => {
    expect(formatClock(9 * 60 + 5)).toBe("09:05");
    expect(readyAt(23 * 60 + 50)).toBe("00:10");
  });
});
