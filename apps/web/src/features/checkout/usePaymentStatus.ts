"use client";

import type { PaymentStatus } from "@nuudel/shared";
import { useCallback, useEffect, useRef, useState } from "react";
import { checkPayment } from "@/lib/api";

const POLL_MS = 2_000;

interface CheckResult {
  readonly invoiceId: string;
  readonly status: PaymentStatus["status"];
  readonly failed: boolean;
}

export interface PaymentStatusState {
  readonly status: PaymentStatus["status"];
  /** The last check could not reach the API or got an unexpected answer. */
  readonly failed: boolean;
  readonly checkNow: () => void;
}

/** Polls the API until the invoice is paid. `onPaid` runs once per invoice. */
export function usePaymentStatus(invoiceId: string | null, onPaid: () => void): PaymentStatusState {
  const [result, setResult] = useState<CheckResult | null>(null);
  const paidInvoice = useRef<string | null>(null);
  // The invoice the open dialog is waiting on. A response for any other (a dismissed dialog) is ignored.
  const activeInvoice = useRef<string | null>(null);
  const onPaidRef = useRef(onPaid);
  useEffect(() => {
    onPaidRef.current = onPaid;
  });

  /** Resolves true once the invoice is paid, whichever check saw it first. */
  const check = useCallback(async (id: string): Promise<boolean> => {
    const response = await checkPayment({ invoiceId: id });
    if (activeInvoice.current !== id) return false;
    if (paidInvoice.current === id) return true;
    const status = response.ok ? response.data.status : "PENDING";
    setResult({ invoiceId: id, status, failed: !response.ok });
    if (status !== "PAID") return false;
    paidInvoice.current = id;
    onPaidRef.current();
    return true;
  }, []);

  useEffect(() => {
    if (invoiceId === null) return;
    activeInvoice.current = invoiceId;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const tick = async (): Promise<void> => {
      const paid = await check(invoiceId);
      if (!cancelled && !paid) timer = setTimeout(() => void tick(), POLL_MS);
    };
    timer = setTimeout(() => void tick(), POLL_MS);
    return () => {
      cancelled = true;
      activeInvoice.current = null;
      clearTimeout(timer);
    };
  }, [invoiceId, check]);

  const current = result?.invoiceId === invoiceId ? result : null;
  return {
    status: current?.status ?? "PENDING",
    failed: current?.failed ?? false,
    checkNow: () => {
      if (invoiceId !== null) void check(invoiceId);
    },
  };
}
