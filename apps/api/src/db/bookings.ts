import { env } from "cloudflare:workers";
import type { CreateBooking } from "@nuudel/shared";

export async function insertBooking(reference: string, booking: CreateBooking): Promise<void> {
  const { date, time, guests, name, phone, note } = booking;
  await env.DB.prepare(
    "INSERT INTO table_bookings (reference, date, time, guests, name, phone, note) VALUES (?, ?, ?, ?, ?, ?, ?)",
  )
    .bind(reference, date, time, guests, name, phone, note || null)
    .run();
}
