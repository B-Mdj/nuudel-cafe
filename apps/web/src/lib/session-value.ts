"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { z } from "zod";

/** Not yet read: the server render and hydration see this. */
export const UNREAD = Symbol("unread");

function readRaw(key: string): string | null {
  try {
    return sessionStorage.getItem(key);
  } catch {
    // Storage can be blocked (private mode, disabled cookies). Treat it as empty.
    return null;
  }
}

const noopSubscribe = (): (() => void) => () => {};

/** Reads a JSON value written by `writeSessionValue`, validated with `schema`. */
export function useSessionValue<Schema extends z.ZodType>(
  key: string,
  schema: Schema,
): z.output<Schema> | null | typeof UNREAD {
  const raw = useSyncExternalStore<string | null | typeof UNREAD>(
    noopSubscribe,
    () => readRaw(key),
    () => UNREAD,
  );
  return useMemo(() => {
    if (raw === UNREAD || raw === null) return raw;
    try {
      const parsed = schema.safeParse(JSON.parse(raw));
      return parsed.success ? parsed.data : null;
    } catch {
      return null;
    }
  }, [raw, schema]);
}

export function writeSessionValue(key: string, value: unknown): void {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The confirmation page falls back to its generic text when nothing was saved.
  }
}
