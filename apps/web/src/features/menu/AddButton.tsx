"use client";

import { useEffect, useState } from "react";
import type { ReactElement } from "react";
import { useCart } from "@/features/cart/cart-context";
import { TickMark } from "@/features/ui/TickMark";

const ADDED_FOR_MS = 1400;

interface AddButtonProps {
  readonly id: string;
  readonly label: string;
  readonly addedLabel: string;
  readonly ariaLabel: string;
}

export function AddButton({ id, label, addedLabel, ariaLabel }: AddButtonProps): ReactElement {
  const { dispatch } = useCart();
  // Bumped on every click so repeat clicks restart the "Added" timer.
  const [addedAt, setAddedAt] = useState(0);

  useEffect(() => {
    if (addedAt === 0) return;
    const timer = setTimeout(() => setAddedAt(0), ADDED_FOR_MS);
    return () => clearTimeout(timer);
  }, [addedAt]);

  const added = addedAt !== 0;
  return (
    <>
      {/* Outside the button: its aria-label would hide a live region inside it. */}
      <span role="status" className="sr-only">
        {added ? addedLabel : ""}
      </span>
      <button
        type="button"
        onClick={() => {
          dispatch({ type: "add", id });
          setAddedAt(Date.now());
        }}
        aria-label={ariaLabel}
        className={`inline-flex min-h-11 min-w-32 flex-none items-center justify-center gap-1.5 rounded border px-2 text-[15px] font-semibold transition-[color,background-color,border-color,scale] duration-150 motion-safe:active:scale-[0.97] ${
          added ? "border-pine bg-pine text-paper" : "border-mist/60 text-paper hover:border-gold hover:bg-gold hover:text-ink"
        }`}
      >
        {added ? <TickMark size={14} /> : null}
        {added ? addedLabel : label}
      </button>
    </>
  );
}
