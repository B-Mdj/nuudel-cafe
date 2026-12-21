import type { Locale } from "@nuudel/shared";
import type { ReactElement } from "react";
import type { Dictionary } from "@/content/dictionary";
import { displayHeading } from "@/features/ui/styles";
import { BookingForm } from "./BookingForm";

interface BookingSectionProps {
  readonly lang: Locale;
  readonly texts: Dictionary["booking"];
  readonly errors: Dictionary["errors"];
}

export function BookingSection({ lang, texts, errors }: BookingSectionProps): ReactElement {
  return (
    <section id="book" aria-labelledby="book-title" className="scroll-mt-28 lg:scroll-mt-20">
      <div className="mx-auto flex max-w-340 flex-wrap items-start gap-x-16 gap-y-8 px-5 pt-14 pb-16">
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
          <h2 id="book-title" className={`${displayHeading} text-[clamp(36px,5.6vw,88px)] leading-[1.02] text-navy`}>
            {texts.title}
          </h2>
          <p className="max-w-[36ch] text-lg leading-normal">{texts.lead}</p>
          <div className="flex max-w-115 flex-col gap-2 rounded bg-navy p-6 text-paper">
            <p className="font-display text-xl font-extrabold text-gold">{texts.groupTitle}</p>
            <p className="text-[15px] leading-normal text-mist">{texts.groupText}</p>
          </div>
        </div>
        <div className="min-w-0 flex-[1_1_520px]">
          <BookingForm lang={lang} texts={texts} errors={errors} />
        </div>
      </div>
    </section>
  );
}
