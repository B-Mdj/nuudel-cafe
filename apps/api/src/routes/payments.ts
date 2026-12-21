import { checkPaymentSchema } from "@nuudel/shared";
import type { PaymentStatus } from "@nuudel/shared";
import { Router } from "express";
import { findOrderByInvoice, markOrderPaid } from "../db/orders";
import { HttpError } from "../lib/http-error";
import { parseBody } from "../lib/parse-body";
import { qpay } from "../lib/qpay-client";

export const paymentsRouter: Router = Router();

async function settleOrder(invoiceId: string): Promise<PaymentStatus["status"]> {
  const order = await findOrderByInvoice(invoiceId);
  if (!order) throw new HttpError(404, "Invoice not found");
  if (order.status === "PAID") return "PAID";

  const status = await qpay.checkPayment(invoiceId, order.total);
  if (status === "PAID") {
    await markOrderPaid(order.id);
    // A real site would notify the kitchen here (SMS or Telegram), only when markOrderPaid returns true.
  }
  return status;
}

paymentsRouter.post("/check", async (req, res) => {
  const { invoiceId } = parseBody(checkPaymentSchema, req.body);
  const body: PaymentStatus = { status: await settleOrder(invoiceId) };
  res.json(body);
});
