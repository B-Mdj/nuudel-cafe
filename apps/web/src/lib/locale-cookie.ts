/** Remembers the visitor's last language so "/" can send them back to it. */
export const LOCALE_COOKIE = "nuudel-lang";

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

export function localeCookie(locale: string): string {
  return `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=${ONE_YEAR_SECONDS}; SameSite=Lax`;
}
