import type { Locale } from "@nuudel/shared";
import { en } from "./en";
import { mn } from "./mn";
import type { Dictionary } from "./types";

export type { Dictionary } from "./types";

export const locales = ["mn", "en"] as const satisfies readonly Locale[];

export const defaultLocale: Locale = "mn";

export const dictionary: Readonly<Record<Locale, Dictionary>> = { mn, en };

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

/** The café's phone number is fictional; the zeros are deliberate. */
export const CAFE_PHONE = { href: "tel:+97600000000", display: "+976 0000 0000" } as const;
