import type { ReactElement } from "react";
import type { Dictionary } from "@/content/dictionary";

interface SiteFooterProps {
  readonly texts: Dictionary["footer"];
}

export function SiteFooter({ texts }: SiteFooterProps): ReactElement {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto flex max-w-340 flex-wrap items-end justify-between gap-x-12 gap-y-6 px-5 pt-12 pb-14">
        <div className="flex max-w-140 flex-col gap-4">
          <span className="font-display text-[40px] font-black tracking-[-0.02em] text-gold">Нүүдэл</span>
          <p className="text-[15px] leading-normal text-mist">{texts.text}</p>
        </div>
        <p className="text-[15px]">{texts.madeBy}</p>
      </div>
    </footer>
  );
}
