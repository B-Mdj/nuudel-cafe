"use client";

import type { Locale } from "@nuudel/shared";
import type { ReactElement } from "react";
import type { Dictionary } from "@/content/dictionary";
import { useModalDialog } from "@/features/ui/useModalDialog";
import { useCart } from "./cart-context";
import { CartLineRow } from "./CartLineRow";
import { CheckoutForm } from "./CheckoutForm";
import { EmptyCart } from "./EmptyCart";

interface CartDrawerProps {
  readonly lang: Locale;
  readonly texts: Dictionary["cart"];
  readonly errors: Dictionary["errors"];
}

export function CartDrawer({ lang, texts, errors }: CartDrawerProps): ReactElement {
  const { summary, dispatch, isOpen, closeCart } = useCart();
  const dialogRef = useModalDialog(isOpen);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cart-title"
      onClose={closeCart}
      // A click on the dialog element itself is a click on the backdrop: the panel fills the rest.
      onClick={(event) => {
        if (event.target === event.currentTarget) closeCart();
      }}
      className="drawer fixed z-30 inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(100%,440px)] max-w-none bg-paper p-0 text-ink backdrop:bg-ink/60"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-3 border-b-2 border-ink px-5 py-4">
          <h2 id="cart-title" className="font-display text-2xl font-extrabold text-navy">
            {texts.title}
          </h2>
          <button type="button" onClick={closeCart} aria-label={texts.close} className="flex size-11 items-center justify-center rounded hover:bg-mist/40">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        {summary.count === 0 ? (
          <EmptyCart texts={texts} onBrowse={closeCart} />
        ) : (
          <CheckoutForm texts={texts} errors={errors}>
            <ul>
              {summary.lines.map((line) => (
                <CartLineRow
                  key={line.item.id}
                  line={line}
                  lang={lang}
                  texts={texts}
                  onQtyChange={(qty) => dispatch({ type: "set", id: line.item.id, qty })}
                />
              ))}
            </ul>
          </CheckoutForm>
        )}
      </div>
    </dialog>
  );
}
