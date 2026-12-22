import type { Locale } from "@nuudel/shared";
import type { ReactElement } from "react";
import type { Dictionary } from "@/content/dictionary";
import { CartButton } from "@/features/cart/CartButton";
import { LanguageSwitch } from "./LanguageSwitch";
import { Wordmark } from "./Wordmark";

interface SiteHeaderProps {
  readonly lang: Locale;
  readonly texts: Dictionary["header"];
}

const navLink =
  "group inline-flex min-h-11 min-w-11 items-center justify-center whitespace-nowrap text-ink no-underline hover:text-navy";

const navUnderline =
  "relative after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-gold forced-colors:after:bg-[LinkText] after:transition-[scale] after:duration-200 after:ease-settle group-hover:after:scale-x-100 motion-reduce:after:transition-none";

function NavLinks({ texts }: { readonly texts: Dictionary["header"] }): ReactElement {
  return (
    <>
      <a href="#menu" className={navLink}>
        <span className={navUnderline}>{texts.menu}</span>
      </a>
      <a href="#book" className={navLink}>
        <span className={navUnderline}>{texts.book}</span>
      </a>
      <a href="#visit" className={navLink}>
        <span className={navUnderline}>{texts.visit}</span>
      </a>
    </>
  );
}

export function SiteHeader({ lang, texts }: SiteHeaderProps): ReactElement {
  return (
    <header className="sticky top-0 z-20 border-b-2 border-ink bg-paper">
      <div className="mx-auto flex max-w-340 items-center gap-3 px-4 py-3">
        <Wordmark href={`/${lang}`} />
        <nav aria-label={texts.navLabel} className="ml-6 hidden gap-7 font-semibold lg:flex">
          <NavLinks texts={texts} />
        </nav>
        <div className="flex-1" />
        <LanguageSwitch lang={lang} path="" label={texts.languageLabel} />
        <CartButton label={texts.cart} ariaLabel={texts.cartAria} />
      </div>
      <nav aria-label={texts.navLabel} className="flex gap-6 overflow-x-auto px-5 pb-1 text-[15px] font-semibold lg:hidden">
        <NavLinks texts={texts} />
      </nav>
    </header>
  );
}
