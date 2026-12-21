import { z } from "zod";
import { fill } from "../../lib/fill";

export const BOOKING_CONFIRMATION_KEY = "nuudel.booking";

export const bookingConfirmationSchema = z.object({
  reference: z.string(),
  name: z.string(),
  date: z.iso.date(),
  time: z.string(),
  guests: z.int(),
});

export type BookingConfirmation = z.infer<typeof bookingConfirmationSchema>;

export const BOOKING_TIMES: readonly string[] = Array.from({ length: 23 }, (_, i) => {
  const minutes = 10 * 60 + i * 30;
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${minutes % 60 === 0 ? "00" : "30"}`;
});

export const MAX_GUESTS = 12;

interface DateTexts {
  readonly dateFormat: string;
  readonly weekdays: readonly string[];
  readonly monthNames: readonly string[];
}

/** Formats YYYY-MM-DD with the dictionary's pattern, without Intl so server and client agree. */
export function formatBookingDate(date: string, texts: DateTexts): string {
  const [year = "", month = "", day = ""] = date.split("-");
  const weekday = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day))).getUTCDay();
  return fill(texts.dateFormat, {
    weekday: texts.weekdays[weekday] ?? "",
    day: String(Number(day)),
    month,
    monthName: texts.monthNames[Number(month) - 1] ?? "",
  });
}
