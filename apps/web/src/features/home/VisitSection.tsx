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
      <div className="mx-auto grid max-w-340 items-center gap-x-16 gap-y-10 px-5 pt-10 pb-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:pt-16 lg:pb-24">
        <div className="flex min-w-0 flex-col gap-6 lg:order-last">
          <h2 id="visit-title" className={`${displayHeading} text-[clamp(32px,4vw,56px)] text-navy`}>
            {texts.address}
          </h2>
          <p className="text-slate-dark">
            {texts.city} · {texts.walkIn}
          </p>
          <div className="max-w-115">
            <h3 className="pb-1 font-semibold">{texts.hoursTitle}</h3>
            <dl>
              {texts.hours.map((row) => (
                <div key={row.day} className="flex justify-between gap-4 py-1.5">
                  <dt>{row.day}</dt>
                  <dd className="font-semibold tabular-nums">{row.time}</dd>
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
        <div className="photo-drift relative aspect-[3/2] overflow-hidden rounded bg-mist">
          <Image
            src={photos.interior}
            alt={alt}
            fill
            placeholder="blur"
            sizes="(min-width: 1360px) 730px, (min-width: 1024px) 55vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
