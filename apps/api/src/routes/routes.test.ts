import type { Server } from "node:http";
import { todayInUlaanbaatar } from "@nuudel/shared";
import { env } from "cloudflare:workers";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { z } from "zod";
import { app } from "../app";
import { FakeD1 } from "../test/fake-d1";

// The stub from vitest.config.mjs; TypeScript sees the Workers type, so read it through this narrow view.
const stubEnv: { DB: unknown } = env;
let db: FakeD1;
let server: Server;
let baseUrl: string;

beforeAll(async () => {
  server = app.listen(0);
  await new Promise<void>((resolve) => server.once("listening", resolve));
  const address = server.address();
  if (address === null || typeof address === "string") throw new Error("Expected a TCP address");
  baseUrl = `http://127.0.0.1:${address.port}`;
});

afterAll(() => new Promise<void>((resolve) => server.close(() => resolve())));

beforeEach(() => {
  db = new FakeD1();
  stubEnv.DB = db;
});

const responseSchema = z.looseObject({ fields: z.record(z.string(), z.string()).optional() });

async function post(path: string, body: unknown): Promise<{ status: number; json: z.infer<typeof responseSchema> }> {
  const response = await fetch(`${baseUrl}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "https://web.example" },
    body: JSON.stringify(body),
  });
  return { status: response.status, json: responseSchema.parse(await response.json()) };
}

const order = {
  items: [
    { id: "buuz", qty: 2 },
    { id: "milk-tea", qty: 2 },
    { id: "boortsog", qty: 1 },
  ],
  name: "Болор",
  phone: "99112233",
  pickup: "asap",
};

describe("POST /orders", () => {
  it("prices the order from the menu and saves it as pending", async () => {
    const { status, json } = await post("/orders", order);
    expect(status).toBe(201);
    expect(json).toMatchObject({ amount: 37_000, mode: "mock" });
    expect(json.reference).toMatch(/^NC-[A-HJ-NP-Z2-9]{6}$/);
    expect(db.orders).toHaveLength(1);
    expect(db.orders[0]).toMatchObject({ reference: json.reference, total: 37_000, status: "PENDING", invoice_id: json.invoiceId });
  });

  it("ignores any amount the client sends", async () => {
    const { json } = await post("/orders", { ...order, total: 1, amount: 1 });
    expect(json.amount).toBe(37_000);
  });

  it("rejects invalid input with field errors and saves nothing", async () => {
    const { status, json } = await post("/orders", { items: [], name: "", phone: "991122", pickup: "later" });
    expect(status).toBe(400);
    expect(Object.keys(json.fields ?? {}).sort()).toEqual(["items", "name", "phone", "pickup"]);
    expect(db.orders).toHaveLength(0);
  });

  it("rejects items that are not on the menu", async () => {
    const { status } = await post("/orders", { ...order, items: [{ id: "pizza", qty: 1 }] });
    expect(status).toBe(400);
  });
});

describe("POST /payments/check", () => {
  it("stays pending until the mock invoice clears, then marks the order paid", async () => {
    const { json } = await post("/orders", order);
    expect((await post("/payments/check", { invoiceId: json.invoiceId })).json).toEqual({ status: "PENDING" });

    // A demo invoice carries its creation time and counts as paid 6 s later.
    const invoiceId = `demo_${Date.now() - 7_000}_NC-OLDINV`;
    const [saved] = db.orders;
    if (!saved) throw new Error("Expected the first order to be saved");
    db.orders.push({ ...saved, id: 2, reference: "NC-OLDINV", invoice_id: invoiceId });
    expect((await post("/payments/check", { invoiceId })).json).toEqual({ status: "PAID" });
    expect(db.orders[1]?.status).toBe("PAID");
    expect(db.orders[0]?.status).toBe("PENDING");
  });

  it("returns 404 for an unknown invoice", async () => {
    expect((await post("/payments/check", { invoiceId: "demo_1_NC-AAAAAA" })).status).toBe(404);
  });
});

describe("POST /bookings", () => {
  const booking = { date: "2099-01-31", time: "18:30", guests: 4, name: "Болор", phone: "99112233" };

  it("saves the booking and returns an NB reference", async () => {
    const { status, json } = await post("/bookings", { ...booking, note: "  " });
    expect(status).toBe(201);
    expect(json.reference).toMatch(/^NB-[A-HJ-NP-Z2-9]{6}$/);
    expect(db.bookings).toEqual([{ ...booking, reference: json.reference, note: null }]);
  });

  it("accepts today but rejects past dates", async () => {
    expect((await post("/bookings", { ...booking, date: todayInUlaanbaatar() })).status).toBe(201);
    const { status, json } = await post("/bookings", { ...booking, date: "2020-01-01" });
    expect(status).toBe(400);
    expect(json.fields).toEqual({ date: "Date is in the past" });
  });

  it("rejects bad guests, times and phones", async () => {
    const { status, json } = await post("/bookings", { ...booking, guests: 13, time: "25:00", phone: "123" });
    expect(status).toBe(400);
    expect(Object.keys(json.fields ?? {}).sort()).toEqual(["guests", "phone", "time"]);
    expect(db.bookings).toHaveLength(0);
  });
});
