// 32 symbols, so a random byte maps without modulo bias. I, O, 0 and 1 are left out because they are easy to misread.
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const LENGTH = 6;

export type ReferencePrefix = "NC" | "NB";

/** NC-XXXXXX for orders, NB-XXXXXX for bookings. */
export function makeRef(prefix: ReferencePrefix): string {
  const bytes = crypto.getRandomValues(new Uint8Array(LENGTH));
  const code = Array.from(bytes, (byte) => ALPHABET.charAt(byte % ALPHABET.length)).join("");
  return `${prefix}-${code}`;
}
