import type { ReactElement } from "react";
import type { Dictionary } from "@/content/dictionary";
import { buttonOutline, buttonPrimary, displayHeading } from "@/features/ui/styles";

interface HeroProps {
  readonly texts: Dictionary["hero"];
}

const cta = "max-w-70 flex-[1_1_200px]";

export function Hero({ texts }: HeroProps): ReactElement {
  return (
    <section className="mx-auto flex max-w-340 flex-wrap items-end gap-x-14 gap-y-8 px-5 pt-8 pb-12">
      <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-5">
        <p className="text-[15px] font-semibold text-navy">{texts.eyebrow}</p>
        <h1 className={`${displayHeading} text-[clamp(40px,7.4vw,112px)] leading-[1.02] text-navy`}>{texts.title}</h1>
        <p className="max-w-[34ch] text-[clamp(18px,1.6vw,22px)] leading-[1.45]">{texts.line}</p>
        <div className="mt-2 flex flex-wrap gap-3">
          <a href="#menu" className={`${buttonPrimary} ${cta}`}>
            {texts.ctaMenu}
          </a>
          <a href="#book" className={`${buttonOutline} ${cta}`}>
            {texts.ctaBook}
          </a>
        </div>
      </div>
      {/* Stands in for the hero photo in the design until real photos exist. */}
      <div aria-hidden="true" className="hidden aspect-[4/5] max-h-170 min-w-0 flex-[1_1_440px] flex-col overflow-hidden rounded bg-navy md:flex">
        <div className="bg-alkhan-deep flex-1" />
        <div className="h-9 border-t-2 border-ink bg-gold pt-1">
          <div className="bg-alkhan-large h-7" />
        </div>
      </div>
    </section>
  );
}
