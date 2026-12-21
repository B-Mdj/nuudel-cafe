const OPENS = 10 * 60;
const KITCHEN_CLOSES = 21 * 60 + 30;
const LAST_PICKUP = 21 * 60;
const PREP_MINUTES = 20;
const LEAD_MINUTES = 30;
const STEP_MINUTES = 30;

export interface PickupOptions {
  /** Whether "as soon as possible" can be offered right now. */
  readonly asap: boolean;
  /** HH:MM times later today, every half hour. */
  readonly times: readonly string[];
}

export function formatClock(minutes: number): string {
  const wrapped = ((minutes % 1440) + 1440) % 1440;
  const hours = Math.floor(wrapped / 60).toString().padStart(2, "0");
  const mins = (wrapped % 60).toString().padStart(2, "0");
  return `${hours}:${mins}`;
}

/** `now` is minutes since midnight in Ulaanbaatar. */
export function pickupOptions(now: number): PickupOptions {
  const asap = now >= OPENS && now + PREP_MINUTES <= KITCHEN_CLOSES;
  const earliest = Math.ceil((now + LEAD_MINUTES) / STEP_MINUTES) * STEP_MINUTES;
  const times: string[] = [];
  for (let t = Math.max(OPENS + LEAD_MINUTES, earliest); t <= LAST_PICKUP; t += STEP_MINUTES) {
    times.push(formatClock(t));
  }
  return { asap, times };
}

/** When an "as soon as possible" order placed at `now` should be ready. */
export function readyAt(now: number): string {
  return formatClock(now + PREP_MINUTES);
}
