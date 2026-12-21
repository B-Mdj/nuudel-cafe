import { z } from "zod";
import { MN_PHONE_REGEX } from "./phone";

const TIME_REGEX = /^(?:[01]\d|2[0-3]):[0-5]\d$/;

const PICKUP_REGEX = new RegExp(`^asap$|${TIME_REGEX.source}`);

const nameSchema = z.string().trim().min(1, "Name is required").max(80);
const phoneSchema = z.string().trim().regex(MN_PHONE_REGEX, "Enter an 8-digit Mongolian phone number");
const timeSchema = z.string().regex(TIME_REGEX, "Use HH:MM");

export const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        id: z.string().min(1).max(64),
        qty: z.int().min(1).max(20),
      }),
    )
    .min(1, "Order at least one item")
    .max(30),
  name: nameSchema,
  phone: phoneSchema,
  /** "asap" or a time as HH:MM. */
  pickup: z.string().regex(PICKUP_REGEX, 'Use "asap" or HH:MM'),
});

export const createBookingSchema = z.object({
  date: z.iso.date(),
  time: timeSchema,
  guests: z.int().min(1).max(12),
  name: nameSchema,
  phone: phoneSchema,
  note: z.string().trim().max(500).optional(),
});

export const checkPaymentSchema = z.object({
  invoiceId: z.string().min(1).max(128),
});

export type CreateOrder = z.infer<typeof createOrderSchema>;
export type CreateBooking = z.infer<typeof createBookingSchema>;
export type CheckPayment = z.infer<typeof checkPaymentSchema>;
