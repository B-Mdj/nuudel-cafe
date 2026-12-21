"use client";

import { formatMNT } from "@nuudel/shared";
import type { ReactElement } from "react";
import type { Dictionary } from "@/content/dictionary";
import { ConfirmationLayout } from "@/features/ui/ConfirmationLayout";
import { ReferenceCard } from "@/features/ui/ReferenceCard";
import { fill } from "@/lib/fill";
import { UNREAD, useSessionValue } from "@/lib/session-value";
import { ORDER_CONFIRMATION_KEY, orderConfirmationSchema } from "./order-confirmation";

interface OrderConfirmationViewProps {
  readonly homeHref: string;
  readonly texts: Dictionary["order"];
  readonly shared: Dictionary["confirmation"];
}

export function OrderConfirmationView({ homeHref, texts, shared }: OrderConfirmationViewProps): ReactElement | null {
  const order = useSessionValue(ORDER_CONFIRMATION_KEY, orderConfirmationSchema);
  if (order === UNREAD) return null;
  if (order === null) {
    return (
      <ConfirmationLayout homeHref={homeHref} texts={shared} title={shared.missingTitle}>
        <p className="text-[17px] leading-normal">{shared.missingText}</p>
      </ConfirmationLayout>
    );
  }

  const rows = [
    { term: texts.pickup, value: order.pickup === "asap" ? fill(texts.asapAt, { time: order.readyAt }) : order.pickup },
    { term: texts.where, value: texts.whereValue },
    { term: fill(texts.items, { count: order.count }), value: formatMNT(order.total) },
  ];
  return (
    <ConfirmationLayout homeHref={homeHref} texts={shared} badge={texts.badge} title={texts.title}>
      <p className="text-[17px] leading-normal">{fill(texts.thanks, { name: order.name })}</p>
      <ReferenceCard label={texts.reference} reference={order.reference} />
      <dl className="flex flex-col border-t-2 border-ink">
        {rows.map((row) => (
          <div key={row.term} className="flex justify-between gap-4 border-b border-mist py-3">
            <dt className="text-slate">{row.term}</dt>
            <dd className="text-right font-bold tabular-nums">{row.value}</dd>
          </div>
        ))}
      </dl>
    </ConfirmationLayout>
  );
}
