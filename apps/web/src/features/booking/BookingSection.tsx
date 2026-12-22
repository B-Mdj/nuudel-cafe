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
      <div className="mx-auto flex max-w-340 flex-wrap items-start gap-x-16 gap-y-8 px-5 pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-4">
          <h2 id="book-title" className={`${displayHeading} text-[clamp(30px,3.4vw,46px)] text-navy`}>
            {texts.title}
          </h2>
          <p className="max-w-[36ch] text-lg leading-normal">{texts.lead}</p>
          <p className="max-w-[44ch] leading-relaxed text-slate-dark">
            <strong className="font-semibold text-ink">{texts.groupTitle}</strong> {texts.groupText}
          </p>
        </div>
        <div className="min-w-0 flex-[1_1_520px]">
          <BookingForm lang={lang} texts={texts} errors={errors} />
        </div>
      </div>
    </section>
  );
}
