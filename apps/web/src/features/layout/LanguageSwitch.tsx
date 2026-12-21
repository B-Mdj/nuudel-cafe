import type { Locale } from "@nuudel/shared";
import Link from "next/link";
import type { ReactElement } from "react";
import { locales } from "@/content/dictionary";

interface LanguageSwitchProps {
  readonly lang: Locale;
  /** The current path after the locale, such as "" or "/order". */
  readonly path: string;
  readonly label: string;
}

export function LanguageSwitch({ lang, path, label }: LanguageSwitchProps): ReactElement {
  return (
    <nav aria-label={label} className="flex overflow-hidden rounded border-2 border-ink">
      {locales.map((locale) => {
        const current = locale === lang;
        return (
          <Link
            key={locale}
            href={`/${locale}${path}`}
            hrefLang={locale}
            lang={locale}
            aria-current={current ? "page" : undefined}
            className={`flex h-11 min-w-11 items-center justify-center text-sm font-semibold uppercase ${
              current ? "bg-ink text-paper" : "text-ink hover:bg-mist/50"
            }`}
          >
            {locale}
          </Link>
        );
      })}
    </nav>
  );
}
