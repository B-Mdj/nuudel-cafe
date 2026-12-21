"use client";

import type { Locale } from "@nuudel/shared";
import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import type { ReactElement, ReactNode } from "react";
import type { Dictionary } from "@/content/dictionary";
import { QPayDialog } from "@/features/checkout/QPayDialog";
import { CartContext } from "./cart-context";
import type { CartContextValue, PendingPayment } from "./cart-context";
import { summarize } from "./cart-reducer";
import { cartStore } from "./cart-store";
import { CartDrawer } from "./CartDrawer";

interface CartProviderProps {
  readonly lang: Locale;
  readonly texts: Pick<Dictionary, "cart" | "qpay" | "errors">;
  readonly children: ReactNode;
}

export function CartProvider({ lang, texts, children }: CartProviderProps): ReactElement {
  const quantities = useSyncExternalStore(cartStore.subscribe, cartStore.getSnapshot, cartStore.getServerSnapshot);
  const [isOpen, setIsOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(0);
  const [payment, setPayment] = useState<PendingPayment | null>(null);

  const openCart = useCallback(() => {
    setOpenedAt(Date.now());
    setIsOpen(true);
  }, []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const startPayment = useCallback((next: PendingPayment) => {
    setIsOpen(false);
    setPayment(next);
  }, []);
  const endPayment = useCallback((backToCart: boolean) => {
    setPayment(null);
    if (backToCart) {
      setOpenedAt(Date.now());
      setIsOpen(true);
    }
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      quantities,
      summary: summarize(quantities),
      dispatch: cartStore.dispatch,
      isOpen,
      openedAt,
      openCart,
      closeCart,
      payment,
      startPayment,
      endPayment,
    }),
    [quantities, isOpen, openedAt, openCart, closeCart, payment, startPayment, endPayment],
  );

  return (
    <CartContext value={value}>
      {children}
      <CartDrawer lang={lang} texts={texts.cart} errors={texts.errors} />
      <QPayDialog lang={lang} texts={texts.qpay} />
    </CartContext>
  );
}
