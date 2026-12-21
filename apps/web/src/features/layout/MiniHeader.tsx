import type { Locale } from "@nuudel/shared";
import type { ReactElement } from "react";
import { LanguageSwitch } from "./LanguageSwitch";
import { Wordmark } from "./Wordmark";

interface MiniHeaderProps {
  readonly lang: Locale;
  readonly path: string;
  readonly languageLabel: string;
}

/** The slim bar on the confirmation pages. */
export function MiniHeader({ lang, path, languageLabel }: MiniHeaderProps): ReactElement {
  return (
    <header className="border-b-2 border-ink">
      <div className="mx-auto flex max-w-340 items-center justify-between gap-3 px-5 py-2.5">
        <Wordmark href={`/${lang}`} />
        <LanguageSwitch lang={lang} path={path} label={languageLabel} />
      </div>
    </header>
  );
}
