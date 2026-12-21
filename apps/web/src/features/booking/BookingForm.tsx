"use client";

import type { Locale } from "@nuudel/shared";
import type { ReactElement } from "react";
import type { Dictionary } from "@/content/dictionary";
import { errorId, Field } from "@/features/ui/Field";
import { buttonPrimary } from "@/features/ui/styles";
import { BookingWhenFields } from "./BookingWhenFields";
import { useBookingForm } from "./useBookingForm";

interface BookingFormProps {
  readonly lang: Locale;
  readonly texts: Dictionary["booking"];
  readonly errors: Dictionary["errors"];
}

export function BookingForm({ lang, texts, errors }: BookingFormProps): ReactElement {
  const form = useBookingForm(lang, texts, errors);
  const invalid = (field: keyof typeof form.errors): { "aria-invalid": boolean; "aria-describedby": string } => ({
    "aria-invalid": form.errors[field] !== null,
    "aria-describedby": errorId(`booking-${field}`),
  });

  return (
    <form onSubmit={form.submit} noValidate className="flex flex-col gap-5">
      <BookingWhenFields form={form} texts={texts} invalid={invalid} />
      <Field id="booking-name" label={texts.name} error={form.errors.name}>
        <input id="booking-name" type="text" className="field field-lg" autoComplete="name" value={form.values.name} onChange={(event) => form.set("name")(event.target.value)} {...invalid("name")} />
      </Field>
      <Field id="booking-phone" label={texts.phone} error={form.errors.phone}>
        <input
          id="booking-phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          className="field field-lg tabular-nums"
          placeholder={texts.phonePlaceholder}
          value={form.values.phone}
          onChange={(event) => form.set("phone")(event.target.value)}
          {...invalid("phone")}
        />
      </Field>
      <Field id="booking-note" label={texts.note} hint={texts.optional} error={form.errors.note}>
        <textarea
          id="booking-note"
          rows={3}
          maxLength={500}
          className="field h-auto resize-y px-3.5 py-3 leading-snug"
          placeholder={texts.notePlaceholder}
          value={form.values.note}
          onChange={(event) => form.set("note")(event.target.value)}
          {...invalid("note")}
        />
      </Field>
      {form.generalError ? (
        <p role="alert" className="font-semibold">
          {form.generalError}
        </p>
      ) : null}
      <button type="submit" className={buttonPrimary} disabled={form.submitting}>
        {form.submitting ? texts.submitting : texts.submit}
      </button>
    </form>
  );
}
