import type { ReactElement } from "react";
import { TickMark } from "./TickMark";

interface CheckIconProps {
  /** Circle diameter in px. */
  readonly size: number;
}

/** A white tick on a green circle, for confirmed and paid states. */
export function CheckIcon({ size }: CheckIconProps): ReactElement {
  return (
    <span
      aria-hidden="true"
      className="flex flex-none items-center justify-center rounded-full bg-pine text-paper"
      style={{ width: size, height: size }}
    >
      <TickMark size={size * 0.55} />
    </span>
  );
}
