"use client";

import { formatMNT } from "@nuudel/shared";
import type { ReactElement, ReactNode } from "react";
import type { Dictionary } from "@/content/dictionary";
import { errorId, Field } from "@/features/ui/Field";
import { buttonPrimary } from "@/features/ui/styles";
import { fill } from "@/lib/fill";
import { useCart } from "./cart-context";
import { useCheckoutForm } from "./useCheckoutForm";

interface CheckoutFormProps {
  readonly texts: Dictionary["cart"];
  readonly errors: Dictionary["errors"];
  /** The cart lines, shown above the fields in the scrolling area. */
  readonly children: ReactNode;
}

export function CheckoutForm({ texts, errors, children }: CheckoutFormProps): ReactElement {
  const { summary } = useCart();
  const form = useCheckoutForm(texts, errors);

  return (
    <form onSubmit={form.submit} noValidate className="flex min-h-0 flex-1 flex-col">
      <div className="flex flex-1 flex-col overflow-y-auto px-5 pt-1 pb-4">
        {children}
        <div className="flex flex-col gap-3.5 pt-5">
          <Field id="checkout-name" label={texts.name} error={form.errors.name}>
            <input
              id="checkout-name"
              className="field"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={(event) => form.setName(event.target.value)}
              aria-invalid={form.errors.name !== null}
              aria-describedby={errorId("checkout-name")}
            />
          </Field>
          <Field id="checkout-phone" label={texts.phone} error={form.errors.phone}>
            <input
              id="checkout-phone"
              className="field tabular-nums"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder={texts.phonePlaceholder}
              value={form.phone}
              onChange={(event) => form.setPhone(event.target.value)}
              aria-invalid={form.errors.phone !== null}
              aria-describedby={errorId("checkout-phone")}
            />
          </Field>
          {form.isClosed ? (
            <p className="rounded border-2 border-gold bg-white p-3 text-[15px] leading-snug">{texts.closed}</p>
          ) : (
            <Field id="checkout-pickup" label={texts.pickup} error={form.errors.pickup}>
              <select id="checkout-pickup" className="field tabular-nums" value={form.pickup} onChange={(event) => form.setPickup(event.target.value)}>
                {form.options.asap ? <option value="asap">{texts.asap}</option> : null}
                {form.options.times.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </Field>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-3 border-t-2 border-ink px-5 pt-4 pb-5">
        <div className="flex items-baseline justify-between">
          <span className="font-semibold">
            {texts.total} <span className="font-normal text-slate tabular-nums">· {fill(texts.items, { count: summary.count })}</span>
          </span>
          <span className="font-display text-[26px] font-extrabold text-navy tabular-nums">{formatMNT(summary.total)}</span>
        </div>
        {form.errors.items || form.generalError ? (
          <p role="alert" className="text-[15px] font-semibold">
            {form.errors.items ?? form.generalError}
          </p>
        ) : null}
        <button type="submit" className={buttonPrimary} disabled={form.isClosed || form.submitting}>
          {form.submitting ? texts.paying : texts.pay}
        </button>
        <p className="text-[13px] leading-snug text-slate">{texts.payNote}</p>
      </div>
    </form>
  );
}
