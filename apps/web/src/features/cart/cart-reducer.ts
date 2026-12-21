import { findMenuItem } from "@nuudel/shared";
import type { MenuItem } from "@nuudel/shared";

/** Menu item ID to quantity. Insertion order is the order lines appear in. */
export type CartState = Readonly<Record<string, number>>;

export type CartAction =
  | { readonly type: "add"; readonly id: string }
  | { readonly type: "set"; readonly id: string; readonly qty: number }
  | { readonly type: "clear" };

/** Matches the API's per-line limit in `createOrderSchema`. */
export const MAX_QTY = 20;

export const EMPTY_CART: CartState = {};

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "add":
      return setQty(state, action.id, (state[action.id] ?? 0) + 1);
    case "set":
      return setQty(state, action.id, action.qty);
    case "clear":
      return EMPTY_CART;
  }
}

function setQty(state: CartState, id: string, qty: number): CartState {
  if (!findMenuItem(id)) return state;
  const clamped = Math.min(MAX_QTY, Math.max(0, Math.trunc(qty)));
  if (clamped === 0) return Object.fromEntries(Object.entries(state).filter(([key]) => key !== id));
  return { ...state, [id]: clamped };
}

export interface CartLine {
  readonly item: MenuItem;
  readonly qty: number;
  readonly lineTotal: number;
}

export interface CartSummary {
  readonly lines: readonly CartLine[];
  readonly count: number;
  /** For display only: the API prices the order itself. */
  readonly total: number;
}

export function summarize(state: CartState): CartSummary {
  const lines = Object.entries(state).flatMap(([id, qty]) => {
    const item = findMenuItem(id);
    return item ? [{ item, qty, lineTotal: item.price * qty }] : [];
  });
  return {
    lines,
    count: lines.reduce((sum, line) => sum + line.qty, 0),
    total: lines.reduce((sum, line) => sum + line.lineTotal, 0),
  };
}
