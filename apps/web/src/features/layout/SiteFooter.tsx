import type { ReactElement } from "react";
import type { Dictionary } from "@/content/dictionary";

interface SiteFooterProps {
  readonly texts: Dictionary["footer"];
}

export function SiteFooter({ texts }: SiteFooterProps): ReactElement {
  return (
    <footer className="on-dark bg-ink text-paper">
      <div className="mx-auto flex max-w-340 flex-wrap items-end justify-between gap-x-12 gap-y-6 px-5 pt-12 pb-14">
        <div className="flex max-w-140 flex-col gap-4">
          <span className="font-display text-[40px] font-black tracking-[-0.02em] text-gold">Нүүдэл</span>
          <p className="text-[15px] leading-normal text-mist">{texts.text}</p>
        </div>
        <div className="flex flex-col items-start gap-1 text-[15px] sm:items-end">
          <p>{texts.madeBy}</p>
          <a href="https://unsplash.com" className="inline-flex min-h-11 items-center text-mist underline hover:text-paper">
            {texts.photoCredit}
          </a>
        </div>
      </div>
    </footer>
  );
}
