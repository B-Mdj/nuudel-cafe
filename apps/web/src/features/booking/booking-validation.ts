import { createBookingSchema } from "@nuudel/shared";
import type { CreateBooking } from "@nuudel/shared";
import { issueFields } from "../../lib/form-errors";

export type BookingField = "date" | "time" | "guests" | "name" | "phone" | "note";
export type BookingValues = Readonly<Record<BookingField, string>>;

export type BookingCheck =
  | { readonly ok: true; readonly booking: CreateBooking }
  | { readonly ok: false; readonly bad: ReadonlySet<string> };

/** `today` is YYYY-MM-DD in Ulaanbaatar, or "" before it is known (then any valid date passes here; the API re-checks). */
export function validateBooking(values: BookingValues, today: string): BookingCheck {
  const note = values.note.trim();
  const parsed = createBookingSchema.safeParse({
    ...values,
    guests: Number(values.guests),
    note: note === "" ? undefined : note,
  });
  const bad = new Set(parsed.success ? [] : issueFields(parsed.error));
  // ISO dates sort as strings.
  if (today !== "" && values.date < today) bad.add("date");
  return parsed.success && bad.size === 0 ? { ok: true, booking: parsed.data } : { ok: false, bad };
}
