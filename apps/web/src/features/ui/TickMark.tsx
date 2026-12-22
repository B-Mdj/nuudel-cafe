import type { ReactElement } from "react";

interface TickMarkProps {
  /** Width and height in px. */
  readonly size: number;
}

/** A tick that draws itself when it appears. */
export function TickMark({ size }: TickMarkProps): ReactElement {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none">
      <path d="M5 12.5l4.5 4.5L19 7.5" pathLength={1} className="tick-draw" />
    </svg>
  );
}
