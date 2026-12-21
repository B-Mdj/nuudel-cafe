import type { QPayClient } from "./qpay";

const PAID_AFTER_MS = 6_000;
const INVOICE_ID_REGEX = /^demo_(\d+)_/;

/** Stateless: the invoice ID carries its creation time, so any Worker instance can answer a check. */
export function createMockClient(now: () => number = Date.now): QPayClient {
  return {
    mode: "mock",
    createInvoice({ reference, amount }) {
      return Promise.resolve({
        invoiceId: `demo_${now()}_${reference}`,
        qrText: `NUUDEL-DEMO|${reference}|${amount}`,
      });
    },
    checkPayment(invoiceId) {
      const createdAt = INVOICE_ID_REGEX.exec(invoiceId)?.[1];
      const isPaid = createdAt !== undefined && now() - Number(createdAt) >= PAID_AFTER_MS;
      return Promise.resolve(isPaid ? "PAID" : "PENDING");
    },
  };
}
