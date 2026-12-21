import { createBookingSchema, makeRef } from "@nuudel/shared";
import type { BookingCreated } from "@nuudel/shared";
import { Router } from "express";
import { insertBooking } from "../db/bookings";
import { HttpError } from "../lib/http-error";
import { parseBody } from "../lib/parse-body";
import { todayInUlaanbaatar } from "../lib/ulaanbaatar-date";

export const bookingsRouter: Router = Router();

bookingsRouter.post("/", async (req, res) => {
  const booking = parseBody(createBookingSchema, req.body);
  // ISO dates sort as strings.
  if (booking.date < todayInUlaanbaatar()) {
    throw new HttpError(400, "Invalid request", { date: "Date is in the past" });
  }

  const reference = makeRef("NB");
  await insertBooking(reference, booking);
  // A real site would notify the staff about the booking here (SMS or Telegram).

  const body: BookingCreated = { reference };
  res.status(201).json(body);
});
