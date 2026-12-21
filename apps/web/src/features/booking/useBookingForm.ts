"use client";

import { createBookingSchema } from "@nuudel/shared";
import type { Locale } from "@nuudel/shared";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";
import type { Dictionary } from "@/content/dictionary";
import { createBooking } from "@/lib/api";
import type { ApiFailure } from "@/lib/api";
import { fill } from "@/lib/fill";
import { digitCount, failureFields, failureMessage, issueFields } from "@/lib/form-errors";
import { writeSessionValue } from "@/lib/session-value";
import { BOOKING_CONFIRMATION_KEY } from "./booking-confirmation";
import type { BookingConfirmation } from "./booking-confirmation";
import { useToday } from "./useToday";

type FieldName = "date" | "time" | "guests" | "name" | "phone" | "note";
type FieldErrors = Readonly<Record<FieldName, string | null>>;
type Values = Readonly<Record<FieldName, string>>;

const SHOWN_FIELDS: ReadonlySet<string> = new Set<FieldName>(["date", "time", "guests", "name", "phone", "note"]);
const NO_ERRORS: FieldErrors = { date: null, time: null, guests: null, name: null, phone: null, note: null };
const INITIAL: Values = { date: "", time: "19:00", guests: "2", name: "", phone: "", note: "" };

export interface BookingForm {
  readonly values: Values;
  readonly today: string;
  readonly submitting: boolean;
  readonly errors: FieldErrors;
  readonly generalError: string | null;
  readonly set: (field: FieldName) => (value: string) => void;
  readonly submit: (event: FormEvent<HTMLFormElement>) => void;
}

function fieldErrors(bad: ReadonlySet<string>, phone: string, texts: Dictionary["booking"]["errors"]): FieldErrors {
  const digits = digitCount(phone);
  const pick = (field: FieldName, text: string): string | null => (bad.has(field) ? text : null);
  return {
    date: pick("date", texts.date),
    time: pick("time", texts.time),
    guests: pick("guests", texts.guests),
    name: pick("name", texts.name),
    phone: pick("phone", digits === 0 ? texts.phoneEmpty : fill(texts.phoneLength, { count: digits })),
    note: pick("note", texts.note),
  };
}

export function useBookingForm(lang: Locale, texts: Dictionary["booking"], apiErrors: Dictionary["errors"]): BookingForm {
  const router = useRouter();
  const today = useToday();
  const [entered, setEntered] = useState<Values>(INITIAL);
  const [tried, setTried] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [failure, setFailure] = useState<ApiFailure | null>(null);

  // The date defaults to today, which is only known once the page runs in the browser.
  const values = { ...entered, date: entered.date || today };
  const note = values.note.trim();
  const input = { ...values, guests: Number(values.guests), note: note === "" ? undefined : note };
  const parsed = createBookingSchema.safeParse(input);
  const bad = new Set([...(parsed.success ? [] : issueFields(parsed.error)), ...failureFields(failure)]);
  // ISO dates sort as strings. The API checks this too, against its own clock.
  if (today !== "" && values.date < today) bad.add("date");

  async function send(): Promise<void> {
    if (!parsed.success) return;
    setSubmitting(true);
    setFailure(null);
    const result = await createBooking(parsed.data);
    if (!result.ok) {
      setSubmitting(false);
      return setFailure(result.error);
    }
    const { reference } = result.data;
    const confirmation: BookingConfirmation = { reference, name: parsed.data.name, date: parsed.data.date, time: parsed.data.time, guests: parsed.data.guests };
    writeSessionValue(BOOKING_CONFIRMATION_KEY, confirmation);
    router.push(`/${lang}/booking`);
  }

  return {
    values,
    today,
    submitting,
    errors: tried ? fieldErrors(bad, values.phone, texts.errors) : NO_ERRORS,
    generalError: failureMessage(failure, SHOWN_FIELDS, apiErrors),
    set: (field) => (value) => {
      setFailure(null);
      setEntered((current) => ({ ...current, [field]: field === "phone" ? value.replace(/\D/g, "").slice(0, 8) : value }));
    },
    submit: (event) => {
      event.preventDefault();
      setTried(true);
      if (bad.size === 0 && !submitting) void send();
    },
  };
}
