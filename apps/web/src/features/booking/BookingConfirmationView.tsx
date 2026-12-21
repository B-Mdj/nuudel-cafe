"use client";

import type { ReactElement } from "react";
import type { Dictionary } from "@/content/dictionary";
import { ConfirmationLayout } from "@/features/ui/ConfirmationLayout";
import { ReferenceCard } from "@/features/ui/ReferenceCard";
import { fill } from "@/lib/fill";
import { UNREAD, useSessionValue } from "@/lib/session-value";
import { BOOKING_CONFIRMATION_KEY, bookingConfirmationSchema, formatBookingDate } from "./booking-confirmation";

interface BookingConfirmationViewProps {
  readonly homeHref: string;
  readonly texts: Dictionary["booked"];
  readonly guestsOption: string;
  readonly shared: Dictionary["confirmation"];
}

export function BookingConfirmationView({ homeHref, texts, guestsOption, shared }: BookingConfirmationViewProps): ReactElement | null {
  const booking = useSessionValue(BOOKING_CONFIRMATION_KEY, bookingConfirmationSchema);
  if (booking === UNREAD) return null;
  if (booking === null) {
    return (
      <ConfirmationLayout homeHref={homeHref} texts={shared} title={shared.missingTitle}>
        <p className="text-[17px] leading-normal">{shared.missingText}</p>
      </ConfirmationLayout>
    );
  }

  const cells = [
    { term: texts.date, value: formatBookingDate(booking.date, texts) },
    { term: texts.time, value: booking.time },
    { term: texts.guests, value: fill(guestsOption, { count: booking.guests }) },
  ];
  return (
    <ConfirmationLayout homeHref={homeHref} texts={shared} badge={texts.badge} title={texts.title}>
      <p className="text-[17px] leading-normal">{fill(texts.text, { name: booking.name })}</p>
      <ReferenceCard label={texts.reference} reference={booking.reference} />
      <dl className="grid grid-cols-3 border-y-2 border-ink">
        {cells.map((cell, index) => (
          <div key={cell.term} className={`flex flex-col gap-1 py-3.5 ${index === 0 ? "pr-3" : "border-l border-mist px-3"}`}>
            <dt className="text-[13px] text-slate">{cell.term}</dt>
            <dd className="font-bold tabular-nums">{cell.value}</dd>
          </div>
        ))}
      </dl>
      <p className="text-[15px] leading-normal text-slate-dark">{texts.policy}</p>
    </ConfirmationLayout>
  );
}
