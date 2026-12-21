import { z } from "zod";

export const ORDER_CONFIRMATION_KEY = "nuudel.order";

export const orderConfirmationSchema = z.object({
  reference: z.string(),
  name: z.string(),
  /** "asap" or HH:MM. */
  pickup: z.string(),
  readyAt: z.string(),
  count: z.int(),
  /** The amount the API charged. */
  total: z.number(),
});

export type OrderConfirmation = z.infer<typeof orderConfirmationSchema>;
