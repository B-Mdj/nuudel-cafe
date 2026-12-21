import Image from "next/image";
import type { ReactElement } from "react";
import { photos } from "@/assets/photos";
import type { Dictionary } from "@/content/dictionary";
import { CAFE_PHONE } from "@/content/dictionary";
import { buttonPrimary, displayHeading } from "@/features/ui/styles";

interface VisitSectionProps {
  readonly texts: Dictionary["visit"];
  readonly alt: string;
}

export function VisitSection({ texts, alt }: VisitSectionProps): ReactElement {
  return (
    <section id="visit" aria-labelledby="visit-title" className="scroll-mt-28 border-t-2 border-ink lg:scroll-mt-20">
      <div className="mx-auto flex max-w-340 flex-wrap items-stretch gap-x-14 gap-y-10 px-5 pt-14 pb-16">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-6">
          <h2 id="visit-title" className={`${displayHeading} text-[clamp(40px,6.4vw,96px)] text-navy`}>
            {texts.title}
          </h2>
          <p className="font-display text-[clamp(22px,2.4vw,32px)] leading-tight font-semibold">{texts.address}</p>
          <p className="text-slate-dark">
            {texts.city} · {texts.walkIn}
          </p>
          <div className="flex max-w-115 flex-col border-t-2 border-ink">
            <h3 className="pt-3 pb-1 text-sm font-bold text-navy">{texts.hoursTitle}</h3>
            <dl>
              {texts.hours.map((row) => (
                <div key={row.day} className="flex justify-between gap-4 border-b border-mist py-3">
                  <dt>{row.day}</dt>
                  <dd className="font-bold tabular-nums">{row.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href={CAFE_PHONE.href} className={buttonPrimary}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
              </svg>
              {texts.call}
            </a>
            <span className="font-semibold tabular-nums">{CAFE_PHONE.display}</span>
          </div>
        </div>
        <div className="relative aspect-[4/3] min-w-0 flex-[1_1_440px] overflow-hidden rounded bg-mist">
          <Image
            src={photos.interior}
            alt={alt}
            fill
            placeholder="blur"
            sizes="(min-width: 1360px) 620px, (min-width: 1040px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
