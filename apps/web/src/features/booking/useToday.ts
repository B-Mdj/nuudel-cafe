"use client";

import { todayInUlaanbaatar } from "@nuudel/shared";
import { useSyncExternalStore } from "react";

const noopSubscribe = (): (() => void) => () => {};

/** Today in Ulaanbaatar as YYYY-MM-DD, or "" during the server render and hydration. */
export function useToday(): string {
  return useSyncExternalStore(noopSubscribe, () => todayInUlaanbaatar(), () => "");
}
