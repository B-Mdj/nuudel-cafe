const UTC_OFFSET_MS = 8 * 60 * 60 * 1000;

/** Today's date in Ulaanbaatar (UTC+8, no daylight saving) as YYYY-MM-DD. */
export function todayInUlaanbaatar(now: number = Date.now()): string {
  return new Date(now + UTC_OFFSET_MS).toISOString().slice(0, 10);
}
