import { z } from "zod";

export const orderCreatedSchema = z.object({
  reference: z.string(),
  invoiceId: z.string(),
  qrText: z.string(),
  amount: z.number(),
  mode: z.enum(["mock", "live"]),
});

export const paymentStatusSchema = z.object({
  status: z.enum(["PENDING", "PAID"]),
});

export const bookingCreatedSchema = z.object({
  reference: z.string(),
});

/** Every non-2xx API response has this shape. `fields` maps a dotted input path to a message. */
export const apiErrorSchema = z.object({
  error: z.string(),
  fields: z.record(z.string(), z.string()).optional(),
});

export type OrderCreated = z.infer<typeof orderCreatedSchema>;
export type PaymentStatus = z.infer<typeof paymentStatusSchema>;
export type BookingCreated = z.infer<typeof bookingCreatedSchema>;
export type ApiError = z.infer<typeof apiErrorSchema>;
