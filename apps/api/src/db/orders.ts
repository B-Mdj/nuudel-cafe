import { env } from "cloudflare:workers";
import type { PaymentStatus } from "@nuudel/shared";
import type { OrderLine } from "../lib/price-order";

export interface NewOrder {
  readonly reference: string;
  readonly lines: readonly OrderLine[];
  readonly total: number;
  readonly name: string;
  readonly phone: string;
  readonly pickup: string;
}

export interface OrderPayment {
  readonly id: number;
  readonly total: number;
  readonly status: PaymentStatus["status"];
}

export async function insertPendingOrder(order: NewOrder): Promise<void> {
  await env.DB.prepare(
    "INSERT INTO orders (reference, items_json, total, name, phone, pickup, status) VALUES (?, ?, ?, ?, ?, ?, 'PENDING')",
  )
    .bind(order.reference, JSON.stringify(order.lines), order.total, order.name, order.phone, order.pickup)
    .run();
}

export async function attachInvoice(reference: string, invoiceId: string): Promise<void> {
  await env.DB.prepare("UPDATE orders SET invoice_id = ? WHERE reference = ?").bind(invoiceId, reference).run();
}

export async function findOrderByInvoice(invoiceId: string): Promise<OrderPayment | null> {
  return env.DB.prepare("SELECT id, total, status FROM orders WHERE invoice_id = ?")
    .bind(invoiceId)
    .first<OrderPayment>();
}

/** Returns true only for the call that moved the order to PAID, so concurrent checks act on it once. */
export async function markOrderPaid(id: number): Promise<boolean> {
  const result = await env.DB.prepare("UPDATE orders SET status = 'PAID' WHERE id = ? AND status = 'PENDING'")
    .bind(id)
    .run();
  return result.meta.changes > 0;
}
