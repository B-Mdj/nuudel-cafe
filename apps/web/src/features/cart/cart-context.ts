"use client";

import type { OrderCreated } from "@nuudel/shared";
import { createContext, useContext } from "react";
import type { CartAction, CartState, CartSummary } from "./cart-reducer";

export interface PendingPayment {
  readonly order: OrderCreated;
  readonly name: string;
  /** "asap" or HH:MM. */
  readonly pickup: string;
  readonly count: number;
  /** HH:MM, for "asap" orders. */
  readonly readyAt: string;
}

export interface CartContextValue {
  readonly quantities: CartState;
  readonly summary: CartSummary;
  readonly dispatch: (action: CartAction) => void;
  readonly isOpen: boolean;
  /** Epoch ms when the drawer last opened; pickup times are counted from it. */
  readonly openedAt: number;
  readonly openCart: () => void;
  readonly closeCart: () => void;
  readonly payment: PendingPayment | null;
  readonly startPayment: (payment: PendingPayment) => void;
  /** Leaves the QPay dialog; `backToCart` reopens the drawer. */
  readonly endPayment: (backToCart: boolean) => void;
}

export const CartContext = createContext<CartContextValue | null>(null);

export function useCart(): CartContextValue {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside <CartProvider>");
  return value;
}
