import {
  apiErrorSchema,
  bookingCreatedSchema,
  orderCreatedSchema,
  paymentStatusSchema,
} from "@nuudel/shared";
import type {
  BookingCreated,
  CheckPayment,
  CreateBooking,
  CreateOrder,
  OrderCreated,
  PaymentStatus,
} from "@nuudel/shared";
import { z } from "zod";

export type ApiFailure =
  | { readonly kind: "validation"; readonly fields: Readonly<Record<string, string>> }
  | { readonly kind: "http"; readonly status: number; readonly message: string }
  | { readonly kind: "network" }
  | { readonly kind: "invalid-response" };

export type ApiResult<T> =
  | { readonly ok: true; readonly data: T }
  | { readonly ok: false; readonly error: ApiFailure };

const TIMEOUT_MS = 15_000;

// Next inlines NEXT_PUBLIC_* only when it is written out in full.
const apiUrl = z
  .url("NEXT_PUBLIC_API_URL must be set at build time")
  .parse(process.env.NEXT_PUBLIC_API_URL)
  .replace(/\/+$/, "");

function toFailure(status: number, payload: unknown): ApiFailure {
  const parsed = apiErrorSchema.safeParse(payload);
  if (!parsed.success) return { kind: "http", status, message: "Unexpected error" };
  const { error, fields } = parsed.data;
  return fields ? { kind: "validation", fields } : { kind: "http", status, message: error };
}

async function post<Schema extends z.ZodType>(
  path: string,
  body: unknown,
  schema: Schema,
): Promise<ApiResult<z.output<Schema>>> {
  let response: Response;
  try {
    response = await fetch(`${apiUrl}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    return { ok: false, error: { kind: "network" } };
  }

  // A body that is not JSON becomes undefined and fails the schema checks below.
  const payload: unknown = await response.json().catch(() => undefined);
  if (!response.ok) return { ok: false, error: toFailure(response.status, payload) };
  const parsed = schema.safeParse(payload);
  return parsed.success
    ? { ok: true, data: parsed.data }
    : { ok: false, error: { kind: "invalid-response" } };
}

export function createOrder(input: CreateOrder): Promise<ApiResult<OrderCreated>> {
  return post("/orders", input, orderCreatedSchema);
}

export function checkPayment(input: CheckPayment): Promise<ApiResult<PaymentStatus>> {
  return post("/payments/check", input, paymentStatusSchema);
}

export function createBooking(input: CreateBooking): Promise<ApiResult<BookingCreated>> {
  return post("/bookings", input, bookingCreatedSchema);
}
