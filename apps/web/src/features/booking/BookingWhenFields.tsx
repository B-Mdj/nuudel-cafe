"use client";

import type { ReactElement } from "react";
import type { Dictionary } from "@/content/dictionary";
import { Field } from "@/features/ui/Field";
import { fill } from "@/lib/fill";
import { BOOKING_TIMES, MAX_GUESTS } from "./booking-confirmation";
import type { BookingForm } from "./useBookingForm";

interface BookingWhenFieldsProps {
  readonly form: BookingForm;
  readonly texts: Dictionary["booking"];
  readonly invalid: (field: keyof BookingForm["errors"]) => { "aria-invalid": boolean; "aria-describedby": string };
}

const GUEST_COUNTS = Array.from({ length: MAX_GUESTS }, (_, i) => i + 1);

/** Date, time and party size. */
export function BookingWhenFields({ form, texts, invalid }: BookingWhenFieldsProps): ReactElement {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-[2fr_1fr_1fr]">
      <Field id="booking-date" label={texts.date} error={form.errors.date} className="col-span-2 sm:col-span-1">
        <input
          id="booking-date"
          type="date"
          className="field field-lg tabular-nums"
          value={form.values.date}
          min={form.today || undefined}
          onChange={(event) => form.set("date")(event.target.value)}
          {...invalid("date")}
        />
      </Field>
      <Field id="booking-time" label={texts.time} error={form.errors.time}>
        <select id="booking-time" className="field field-lg tabular-nums" value={form.values.time} onChange={(event) => form.set("time")(event.target.value)} {...invalid("time")}>
          {BOOKING_TIMES.map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
        </select>
      </Field>
      <Field id="booking-guests" label={texts.guests} error={form.errors.guests}>
        <select id="booking-guests" className="field field-lg tabular-nums" value={form.values.guests} onChange={(event) => form.set("guests")(event.target.value)} {...invalid("guests")}>
          {GUEST_COUNTS.map((count) => (
            <option key={count} value={count}>
              {fill(texts.guestsOption, { count })}
            </option>
          ))}
        </select>
      </Field>
    </div>
  );
}
