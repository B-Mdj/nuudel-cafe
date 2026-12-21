import { createBookingSchema } from "@nuudel/shared";
import { describe, expect, it } from "vitest";
import { mn } from "../content/mn";
import { failureFields, failureMessage, issueFields } from "./form-errors";

const shown = new Set(["name", "phone", "date"]);

describe("form errors", () => {
  it("collects top-level fields from zod issues", () => {
    const result = createBookingSchema.safeParse({ date: "x", time: "18:00", guests: 2, name: "", phone: "1" });
    expect(result.success).toBe(false);
    if (!result.success) expect([...issueFields(result.error)].sort()).toEqual(["date", "name", "phone"]);
  });

  it("maps API field paths to top-level fields", () => {
    expect([...failureFields({ kind: "validation", fields: { "items.0.qty": "Too big", phone: "Bad" } })]).toEqual([
      "items",
      "phone",
    ]);
    expect(failureFields(null).size).toBe(0);
  });

  it("only gives a general message when no shown field explains the failure", () => {
    expect(failureMessage({ kind: "validation", fields: { phone: "Bad" } }, shown, mn.errors)).toBeNull();
    expect(failureMessage({ kind: "validation", fields: { items: "Bad" } }, shown, mn.errors)).toBe(mn.errors.generic);
    expect(failureMessage({ kind: "network" }, shown, mn.errors)).toBe(mn.errors.network);
    expect(failureMessage({ kind: "http", status: 502, message: "QPay is down" }, shown, mn.errors)).toBe(
      mn.errors.generic,
    );
    expect(failureMessage(null, shown, mn.errors)).toBeNull();
  });
});
