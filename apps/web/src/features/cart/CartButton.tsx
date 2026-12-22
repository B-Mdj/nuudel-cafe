"use client";

import type { ReactElement } from "react";
import { fill } from "@/lib/fill";
import { useCart } from "./cart-context";

interface CartButtonProps {
  readonly label: string;
  /** {count} */
  readonly ariaLabel: string;
}

export function CartButton({ label, ariaLabel }: CartButtonProps): ReactElement {
  const { summary, openCart } = useCart();
  const hasItems = summary.count > 0;
  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={fill(ariaLabel, { count: summary.count })}
      className="flex h-11 items-center gap-2 rounded bg-navy px-3.5 text-[15px] font-semibold text-paper hover:bg-navy-deep"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </svg>
      <span className="hidden lg:inline">{label}</span>
      {/* The key remounts the badge, which replays its pop each time the count changes. */}
      <span
        key={summary.count}
        aria-hidden="true"
        className={`flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-[13px] font-bold text-ink tabular-nums ${hasItems ? "count-pop bg-gold" : "bg-mist"}`}
      >
        {summary.count}
      </span>
    </button>
  );
}
