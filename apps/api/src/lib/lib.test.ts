import { createOrderSchema } from "@nuudel/shared";
import { describe, expect, it } from "vitest";
import { HttpError } from "./http-error";
import { parseBody } from "./parse-body";
import { parseConfig } from "./parse-config";
import { priceOrder } from "./price-order";
import { todayInUlaanbaatar } from "./ulaanbaatar-date";

describe("priceOrder", () => {
  it("totals from menu prices", () => {
    expect(priceOrder([{ id: "buuz", qty: 2 }, { id: "milk-tea", qty: 1 }]).total).toBe(29_500);
  });
  it("rejects unknown items", () => {
    expect(() => priceOrder([{ id: "pizza", qty: 1 }])).toThrow(HttpError);
  });
});

describe("parseBody", () => {
  it("reports errors by field path", () => {
    const body = { items: [{ id: "buuz", qty: 0 }], name: "", phone: "1", pickup: "x" };
    expect(() => parseBody(createOrderSchema, body)).toThrow(
      expect.objectContaining({
        status: 400,
        fields: {
          "items.0.qty": expect.any(String),
          name: "Name is required",
          phone: "Enter an 8-digit Mongolian phone number",
          pickup: 'Use "asap" or HH:MM',
        },
      }),
    );
  });
});

describe("todayInUlaanbaatar", () => {
  it("rolls over at 16:00 UTC", () => {
    expect(todayInUlaanbaatar(Date.parse("2026-12-31T15:59:59Z"))).toBe("2026-12-31");
    expect(todayInUlaanbaatar(Date.parse("2026-12-31T16:00:00Z"))).toBe("2027-01-01");
  });
});

describe("parseConfig", () => {
  const WEB_ORIGIN = "https://example.com/";

  it("defaults to mock, including when the variables are blank", () => {
    expect(parseConfig({ WEB_ORIGIN, QPAY_USERNAME: "", QPAY_BASE_URL: "" })).toEqual({
      webOrigin: "https://example.com",
      qpay: { mode: "mock" },
    });
  });
  it("goes live only with all credentials", () => {
    const credentials = { QPAY_USERNAME: "u", QPAY_PASSWORD: "p", QPAY_INVOICE_CODE: "c" };
    expect(parseConfig({ WEB_ORIGIN, ...credentials }).qpay).toMatchObject({
      mode: "live",
      baseUrl: "https://merchant.qpay.mn/v2",
    });
    expect(() => parseConfig({ WEB_ORIGIN, QPAY_USERNAME: "u" })).toThrow(/together/);
  });
});
