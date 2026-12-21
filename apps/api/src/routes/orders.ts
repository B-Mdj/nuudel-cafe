import { createOrderSchema, makeRef } from "@nuudel/shared";
import type { OrderCreated } from "@nuudel/shared";
import { Router } from "express";
import { attachInvoice, insertPendingOrder } from "../db/orders";
import { parseBody } from "../lib/parse-body";
import { priceOrder } from "../lib/price-order";
import { qpay } from "../lib/qpay-client";

export const ordersRouter: Router = Router();

ordersRouter.post("/", async (req, res) => {
  const { items, name, phone, pickup } = parseBody(createOrderSchema, req.body);
  const { lines, total } = priceOrder(items);
  const reference = makeRef("NC");

  // Saved before the invoice so a QPay failure still leaves a traceable order.
  await insertPendingOrder({ reference, lines, total, name, phone, pickup });
  const { invoiceId, qrText } = await qpay.createInvoice({ reference, amount: total });
  await attachInvoice(reference, invoiceId);

  const body: OrderCreated = { reference, invoiceId, qrText, amount: total, mode: qpay.mode };
  res.status(201).json(body);
});
