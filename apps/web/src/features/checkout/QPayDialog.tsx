"use client";

import type { Locale } from "@nuudel/shared";
import { useRouter } from "next/navigation";
import type { ReactElement } from "react";
import type { Dictionary } from "@/content/dictionary";
import { useCart } from "@/features/cart/cart-context";
import { useModalDialog } from "@/features/ui/useModalDialog";
import { writeSessionValue } from "@/lib/session-value";
import { ORDER_CONFIRMATION_KEY } from "./order-confirmation";
import type { OrderConfirmation } from "./order-confirmation";
import { PaidView } from "./PaidView";
import { usePaymentStatus } from "./usePaymentStatus";
import { WaitingView } from "./WaitingView";

interface QPayDialogProps {
  readonly lang: Locale;
  readonly texts: Dictionary["qpay"];
}

export function QPayDialog({ lang, texts }: QPayDialogProps): ReactElement {
  const { payment, endPayment, dispatch } = useCart();
  const router = useRouter();
  const dialogRef = useModalDialog(payment !== null);

  const { status, failed, checkNow } = usePaymentStatus(payment?.order.invoiceId ?? null, () => {
    if (!payment) return;
    const confirmation: OrderConfirmation = {
      reference: payment.order.reference,
      name: payment.name,
      pickup: payment.pickup,
      readyAt: payment.readyAt,
      count: payment.count,
      total: payment.order.amount,
    };
    writeSessionValue(ORDER_CONFIRMATION_KEY, confirmation);
    dispatch({ type: "clear" });
  });
  const paid = status === "PAID";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="qpay-title"
      // Esc while waiting goes back to the cart; once paid, the cart is already empty.
      onClose={() => payment && endPayment(!paid)}
      className="dialog-pop m-auto w-[min(calc(100%-32px),420px)] max-w-none overflow-hidden rounded-md bg-paper p-0 text-ink backdrop:bg-ink/60"
    >
      <div className="on-dark flex items-center justify-between gap-3 bg-navy py-3.5 pr-4 pl-5 text-paper">
        <h2 id="qpay-title" className="font-display text-lg font-extrabold">
          {texts.title}
        </h2>
        {paid ? null : (
          <button
            type="button"
            onClick={() => endPayment(true)}
            aria-label={texts.back}
            className="flex size-11 items-center justify-center rounded hover:bg-navy-deep"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        )}
      </div>
      {payment === null ? null : paid ? (
        <PaidView
          order={payment.order}
          texts={texts}
          onViewOrder={() => {
            endPayment(false);
            router.push(`/${lang}/order`);
          }}
        />
      ) : (
        <WaitingView order={payment.order} texts={texts} failed={failed} onCheckNow={checkNow} />
      )}
    </dialog>
  );
}
