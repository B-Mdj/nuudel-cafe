import Image from "next/image";
import type { ReactElement } from "react";
import { photos } from "@/assets/photos";
import type { Dictionary } from "@/content/dictionary";
import { buttonPrimary, displayHeading } from "@/features/ui/styles";

interface HeroProps {
  readonly texts: Dictionary["hero"];
  readonly alt: string;
}

// Lines the text up with the max-w-340 sections below while the photo runs to the right edge.
const alignLeft = "lg:pl-[max(1.25rem,calc((100%-85rem)/2+1.25rem))]";

export function Hero({ texts, alt }: HeroProps): ReactElement {
  return (
    <section className={`grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-14 ${alignLeft}`}>
      <div className="hero-rise flex flex-col items-start justify-center px-5 pt-9 pb-10 lg:px-0 lg:py-16">
        <h1 className={`${displayHeading} text-[clamp(36px,4.4vw,64px)] text-navy`}>{texts.title}</h1>
        <p className="mt-5 max-w-[36ch] text-lg leading-normal">{texts.line}</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-2">
          <a href="#menu" className={buttonPrimary}>
            {texts.ctaMenu}
          </a>
          <a
            href="#book"
            className="inline-flex min-h-11 items-center font-semibold text-navy underline decoration-gold decoration-2 underline-offset-6 hover:decoration-navy"
          >
            {texts.ctaBook}
          </a>
        </div>
        <p className="mt-8 text-[15px] text-slate-dark tabular-nums lg:mt-12">{texts.info}</p>
      </div>
      <div className="hero-photo relative aspect-[4/3] overflow-hidden bg-mist lg:aspect-auto lg:min-h-[clamp(520px,46vw,700px)]">
        <Image
          src={photos.hero}
          alt={alt}
          fill
          preload
          placeholder="blur"
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
