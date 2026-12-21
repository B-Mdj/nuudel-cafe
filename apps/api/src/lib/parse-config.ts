import { z } from "zod";

const DEFAULT_QPAY_BASE_URL = "https://merchant.qpay.mn/v2";

// Blank lines copied from .dev.vars.example count as unset.
const blankAsUnset = (value: unknown): unknown =>
  typeof value === "string" && value.trim() === "" ? undefined : value;
const optionalString = z.preprocess(blankAsUnset, z.string().trim().optional());

const envSchema = z.object({
  WEB_ORIGIN: z.url(),
  QPAY_USERNAME: optionalString,
  QPAY_PASSWORD: optionalString,
  QPAY_INVOICE_CODE: optionalString,
  QPAY_BASE_URL: z.preprocess(blankAsUnset, z.url().default(DEFAULT_QPAY_BASE_URL)),
});

export interface QPayLiveConfig {
  readonly mode: "live";
  readonly username: string;
  readonly password: string;
  readonly invoiceCode: string;
  readonly baseUrl: string;
  readonly callbackUrl: string;
}

export type QPayConfig = { readonly mode: "mock" } | QPayLiveConfig;

export interface Config {
  readonly webOrigin: string;
  readonly qpay: QPayConfig;
}

export function parseConfig(source: unknown): Config {
  const vars = envSchema.parse(source);
  // Browsers send Origin without a trailing slash or path.
  const webOrigin = new URL(vars.WEB_ORIGIN).origin;
  const { QPAY_USERNAME: username, QPAY_PASSWORD: password, QPAY_INVOICE_CODE: invoiceCode } = vars;

  if (username && password && invoiceCode) {
    const baseUrl = vars.QPAY_BASE_URL.replace(/\/+$/, "");
    return {
      webOrigin,
      qpay: { mode: "live", username, password, invoiceCode, baseUrl, callbackUrl: webOrigin },
    };
  }
  // Falling back to mock here would mark real orders as paid.
  if (username || password || invoiceCode) {
    throw new Error("Set QPAY_USERNAME, QPAY_PASSWORD and QPAY_INVOICE_CODE together, or none of them");
  }
  return { webOrigin, qpay: { mode: "mock" } };
}
