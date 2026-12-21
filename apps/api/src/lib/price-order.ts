import { findMenuItem } from "@nuudel/shared";
import type { CreateOrder } from "@nuudel/shared";
import { HttpError } from "./http-error";

export interface OrderLine {
  readonly id: string;
  readonly qty: number;
  readonly price: number;
}

export interface PricedOrder {
  readonly lines: readonly OrderLine[];
  readonly total: number;
}

/** Prices always come from the shared menu, never from the client. */
export function priceOrder(items: CreateOrder["items"]): PricedOrder {
  const lines = items.map(({ id, qty }, index): OrderLine => {
    const item = findMenuItem(id);
    if (!item) {
      throw new HttpError(400, "Invalid request", { [`items.${index}.id`]: "Unknown menu item" });
    }
    return { id, qty, price: item.price };
  });
  return { lines, total: lines.reduce((sum, line) => sum + line.price * line.qty, 0) };
}
