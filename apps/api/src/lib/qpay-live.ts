import { z } from "zod";
import { HttpError } from "./http-error";
import type { QPayLiveConfig } from "./parse-config";
import type { QPayClient } from "./qpay";

// QPay Merchant API v2. Written without merchant credentials, so it has not been run against QPay:
// verify endpoints, payloads and response fields at https://developer.qpay.mn before going live.

const TIMEOUT_MS = 10_000;
const TOKEN_MARGIN_MS = 60_000;

const tokenSchema = z.object({ access_token: z.string().min(1), expires_in: z.number() });
const invoiceSchema = z.object({ invoice_id: z.string().min(1), qr_text: z.string().min(1) });
const paymentSchema = z.object({ paid_amount: z.coerce.number().nullish() });

interface CachedToken {
  readonly value: string;
  readonly expiresAt: number;
}

/** Handles expires_in as either a Unix timestamp or a duration in seconds. */
function toExpiryMs(expiresIn: number): number {
  return expiresIn > 1_000_000_000 ? expiresIn * 1000 : Date.now() + expiresIn * 1000;
}

async function post<Schema extends z.ZodType>(
  url: string,
  authorization: string,
  schema: Schema,
  body?: unknown,
): Promise<z.output<Schema>> {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { Authorization: authorization, "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`QPay responded with ${response.status}`);
    return schema.parse(await response.json());
  } catch (cause) {
    throw new HttpError(502, "Payment provider is unavailable", undefined, { cause });
  }
}

export function createLiveClient(config: QPayLiveConfig): QPayClient {
  let cachedToken: CachedToken | undefined;

  async function authorize(): Promise<string> {
    if (!cachedToken || cachedToken.expiresAt - TOKEN_MARGIN_MS <= Date.now()) {
      const basic = Buffer.from(`${config.username}:${config.password}`).toString("base64");
      const token = await post(`${config.baseUrl}/auth/token`, `Basic ${basic}`, tokenSchema);
      cachedToken = { value: token.access_token, expiresAt: toExpiryMs(token.expires_in) };
    }
    return `Bearer ${cachedToken.value}`;
  }

  async function call<Schema extends z.ZodType>(path: string, schema: Schema, body: unknown): Promise<z.output<Schema>> {
    const authorization = await authorize();
    try {
      return await post(`${config.baseUrl}${path}`, authorization, schema, body);
    } catch (error) {
      // The token may have been revoked, so the next request fetches a new one.
      cachedToken = undefined;
      throw error;
    }
  }

  return {
    mode: "live",
    async createInvoice({ reference, amount }) {
      const invoice = await call("/invoice", invoiceSchema, {
        invoice_code: config.invoiceCode,
        sender_invoice_no: reference,
        invoice_receiver_code: "terminal",
        invoice_description: `Nuudel Café ${reference}`,
        amount,
        // Sent because QPay expects one, but unused here: the frontend polls POST /payments/check.
        callback_url: config.callbackUrl,
      });
      return { invoiceId: invoice.invoice_id, qrText: invoice.qr_text };
    },
    async checkPayment(invoiceId, expectedAmount) {
      const payment = await call("/payment/check", paymentSchema, {
        object_type: "INVOICE",
        object_id: invoiceId,
        offset: { page_number: 1, page_limit: 100 },
      });
      return (payment.paid_amount ?? 0) >= expectedAmount ? "PAID" : "PENDING";
    },
  };
}
