import type { ReactElement } from "react";

interface CheckIconProps {
  /** Circle diameter in px. */
  readonly size: number;
}

/** A white tick on a green circle, for confirmed and paid states. */
export function CheckIcon({ size }: CheckIconProps): ReactElement {
  return (
    <span
      aria-hidden="true"
      className="flex flex-none items-center justify-center rounded-full bg-pine"
      style={{ width: size, height: size }}
    >
      <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-paper">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    </span>
  );
}
