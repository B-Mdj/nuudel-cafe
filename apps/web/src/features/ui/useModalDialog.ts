"use client";

import { useEffect, useRef } from "react";
import type { RefObject } from "react";

/** Keeps a native <dialog> in step with `open`, so it gets the browser's focus trap, Esc and backdrop. */
export function useModalDialog(open: boolean): RefObject<HTMLDialogElement | null> {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return ref;
}
