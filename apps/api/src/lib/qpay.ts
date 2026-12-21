import type { OrderCreated, PaymentStatus } from "@nuudel/shared";
import type { QPayConfig } from "./parse-config";
import { createLiveClient } from "./qpay-live";
import { createMockClient } from "./qpay-mock";

export interface InvoiceRequest {
  readonly reference: string;
  readonly amount: number;
}

export interface Invoice {
  readonly invoiceId: string;
  readonly qrText: string;
}

export interface QPayClient {
  readonly mode: OrderCreated["mode"];
  createInvoice(request: InvoiceRequest): Promise<Invoice>;
  checkPayment(invoiceId: string, expectedAmount: number): Promise<PaymentStatus["status"]>;
}

export function createQPayClient(config: QPayConfig): QPayClient {
  return config.mode === "live" ? createLiveClient(config) : createMockClient();
}
