// Ulaanbaatar is UTC+8 with no daylight saving, so a fixed offset is exact.
const UTC_OFFSET_MS = 8 * 60 * 60 * 1000;

/** Today's date in Ulaanbaatar as YYYY-MM-DD. */
export function todayInUlaanbaatar(now: number = Date.now()): string {
  return new Date(now + UTC_OFFSET_MS).toISOString().slice(0, 10);
}

/** Minutes since midnight in Ulaanbaatar, 0–1439. */
export function minutesInUlaanbaatar(now: number = Date.now()): number {
  const local = new Date(now + UTC_OFFSET_MS);
  return local.getUTCHours() * 60 + local.getUTCMinutes();
}
