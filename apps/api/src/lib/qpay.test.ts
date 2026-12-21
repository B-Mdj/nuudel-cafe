import { afterEach, describe, expect, it, vi } from "vitest";
import type { QPayLiveConfig } from "./parse-config";
import { createLiveClient } from "./qpay-live";
import { createMockClient } from "./qpay-mock";

describe("mock QPay", () => {
  it("reports PAID six seconds after the invoice was made", async () => {
    let now = 1_000_000;
    const client = createMockClient(() => now);
    const { invoiceId } = await client.createInvoice({ reference: "NC-ABC234", amount: 1 });
    expect(invoiceId).toBe("demo_1000000_NC-ABC234");
    now += 5_999;
    expect(await client.checkPayment(invoiceId, 1)).toBe("PENDING");
    now += 1;
    expect(await client.checkPayment(invoiceId, 1)).toBe("PAID");
  });
});

describe("live QPay", () => {
  const config: QPayLiveConfig = {
    mode: "live",
    username: "u",
    password: "p",
    invoiceCode: "c",
    baseUrl: "https://qpay.test/v2",
    callbackUrl: "https://example.com",
  };

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("needs the full amount and reuses the token", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(Response.json({ access_token: "t", expires_in: 3600 }))
      .mockResolvedValueOnce(Response.json({ count: 1, paid_amount: 50 }))
      .mockResolvedValueOnce(Response.json({ count: 1, paid_amount: 100 }));
    vi.stubGlobal("fetch", fetchMock);
    const client = createLiveClient(config);
    expect(await client.checkPayment("inv", 100)).toBe("PENDING");
    expect(await client.checkPayment("inv", 100)).toBe("PAID");
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it("fetches a new token after a rejected request", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(Response.json({ access_token: "old", expires_in: 3600 }))
      .mockResolvedValueOnce(new Response(null, { status: 401 }))
      .mockResolvedValueOnce(Response.json({ access_token: "new", expires_in: 3600 }))
      .mockResolvedValueOnce(Response.json({ count: 1, paid_amount: 100 }));
    vi.stubGlobal("fetch", fetchMock);
    const client = createLiveClient(config);
    await expect(client.checkPayment("inv", 100)).rejects.toMatchObject({ status: 502 });
    expect(await client.checkPayment("inv", 100)).toBe("PAID");
  });

  it("turns provider failures into a 502", async () => {
    vi.stubGlobal("fetch", vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 500 })));
    const invoice = createLiveClient(config).createInvoice({ reference: "NC-ABC234", amount: 1 });
    await expect(invoice).rejects.toMatchObject({ status: 502 });
  });
});
