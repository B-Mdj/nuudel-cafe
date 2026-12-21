"use client";

import { createOrderSchema, minutesInUlaanbaatar } from "@nuudel/shared";
import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import type { Dictionary } from "@/content/dictionary";
import { createOrder } from "@/lib/api";
import type { ApiFailure } from "@/lib/api";
import { fill } from "@/lib/fill";
import { digitCount, failureFields, failureMessage, issueFields } from "@/lib/form-errors";
import { useCart } from "./cart-context";
import { pickupOptions, readyAt } from "./pickup-slots";
import type { PickupOptions } from "./pickup-slots";

type FieldName = "name" | "phone" | "pickup" | "items";
type FieldErrors = Readonly<Record<FieldName, string | null>>;

const SHOWN_FIELDS: ReadonlySet<string> = new Set<FieldName>(["name", "phone", "pickup", "items"]);
const NO_ERRORS: FieldErrors = { name: null, phone: null, pickup: null, items: null };

export interface CheckoutForm {
  readonly name: string;
  readonly phone: string;
  readonly pickup: string;
  readonly options: PickupOptions;
  readonly isClosed: boolean;
  readonly submitting: boolean;
  readonly errors: FieldErrors;
  readonly generalError: string | null;
  readonly setName: (value: string) => void;
  readonly setPhone: (value: string) => void;
  readonly setPickup: (value: string) => void;
  readonly submit: (event: FormEvent<HTMLFormElement>) => void;
}

function fieldErrors(bad: ReadonlySet<string>, phone: string, texts: Dictionary["cart"]["errors"]): FieldErrors {
  const digits = digitCount(phone);
  return {
    name: bad.has("name") ? texts.name : null,
    phone: bad.has("phone") ? (digits === 0 ? texts.phoneEmpty : fill(texts.phoneLength, { count: digits })) : null,
    pickup: bad.has("pickup") ? texts.pickup : null,
    items: bad.has("items") ? texts.items : null,
  };
}

export function useCheckoutForm(texts: Dictionary["cart"], apiErrors: Dictionary["errors"]): CheckoutForm {
  const { summary, isOpen, openedAt, startPayment } = useCart();
  // Read after the await: an order that comes back after the drawer was closed must not pop up QPay.
  const isOpenRef = useRef(isOpen);
  useEffect(() => {
    isOpenRef.current = isOpen;
  });
  const [values, setValues] = useState({ name: "", phone: "", pickup: "" });
  const [tried, setTried] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [failure, setFailure] = useState<ApiFailure | null>(null);

  const options = useMemo(() => pickupOptions(minutesInUlaanbaatar(openedAt)), [openedAt]);
  const offered = options.asap ? ["asap", ...options.times] : options.times;
  // A choice made before the drawer was reopened later in the day may no longer be offered.
  const pickup = offered.includes(values.pickup) ? values.pickup : (offered[0] ?? "");
  const input = { items: summary.lines.map(({ item, qty }) => ({ id: item.id, qty })), name: values.name, phone: values.phone, pickup };
  const parsed = createOrderSchema.safeParse(input);
  const bad = new Set([...(parsed.success ? [] : issueFields(parsed.error)), ...failureFields(failure)]);

  const edit = (field: keyof typeof values) => (value: string) => {
    setFailure(null);
    setValues((current) => ({ ...current, [field]: value }));
  };

  async function send(): Promise<void> {
    setSubmitting(true);
    setFailure(null);
    const result = await createOrder(input);
    setSubmitting(false);
    if (!result.ok) return setFailure(result.error);
    if (!isOpenRef.current) return;
    const readyTime = readyAt(minutesInUlaanbaatar());
    startPayment({ order: result.data, name: input.name.trim(), pickup, count: summary.count, readyAt: readyTime });
  }

  return {
    ...values,
    pickup,
    options,
    isClosed: offered.length === 0,
    submitting,
    errors: tried ? fieldErrors(bad, values.phone, texts.errors) : NO_ERRORS,
    generalError: failureMessage(failure, SHOWN_FIELDS, apiErrors),
    setName: edit("name"),
    setPhone: (value) => edit("phone")(value.replace(/\D/g, "").slice(0, 8)),
    setPickup: edit("pickup"),
    submit: (event) => {
      event.preventDefault();
      setTried(true);
      if (parsed.success && !submitting) void send();
    },
  };
}
