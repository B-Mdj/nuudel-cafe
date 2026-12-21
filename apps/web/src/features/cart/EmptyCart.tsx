import type { ReactElement } from "react";
import type { Dictionary } from "@/content/dictionary";
import { buttonPrimary } from "@/features/ui/styles";

interface EmptyCartProps {
  readonly texts: Dictionary["cart"];
  readonly onBrowse: () => void;
}

export function EmptyCart({ texts, onBrowse }: EmptyCartProps): ReactElement {
  return (
    <div className="flex flex-1 flex-col justify-center gap-4 px-6 py-8">
      <svg width="88" height="88" viewBox="0 0 88 88" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-navy">
        <path d="M10 40h68c0 20-15 34-34 34S10 60 10 40z" />
        <path d="M30 74h28" />
        <path d="M34 30c0-6 6-6 6-12M46 30c0-6 6-6 6-12" />
      </svg>
      <h3 className="font-display text-[28px] leading-tight font-extrabold text-navy">{texts.emptyTitle}</h3>
      <p className="max-w-[30ch] leading-normal">{texts.emptyText}</p>
      <a href="#menu" onClick={onBrowse} className={`${buttonPrimary} mt-2 min-h-13 self-start px-6 text-base`}>
        {texts.browse}
      </a>
    </div>
  );
}
