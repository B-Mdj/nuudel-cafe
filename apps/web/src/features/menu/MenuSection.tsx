import { menu } from "@nuudel/shared";
import type { Locale } from "@nuudel/shared";
import type { ReactElement } from "react";
import { categoryPhotos } from "@/assets/photos";
import type { Dictionary } from "@/content/dictionary";
import { displayHeading } from "@/features/ui/styles";
import { MenuCategoryBlock } from "./MenuCategoryBlock";

interface MenuSectionProps {
  readonly lang: Locale;
  readonly texts: Dictionary["menu"];
  readonly photoAlts: Readonly<Record<string, string>>;
}

export function MenuSection({ lang, texts, photoAlts }: MenuSectionProps): ReactElement {
  return (
    <section id="menu" aria-labelledby="menu-title" className="on-dark scroll-mt-28 bg-navy text-paper lg:scroll-mt-20">
      <div className="mx-auto max-w-340 px-5 pt-14 pb-20 lg:pt-20 lg:pb-28">
        <h2 id="menu-title" className={`${displayHeading} text-[clamp(38px,5.4vw,76px)]`}>
          {texts.title}
        </h2>
        <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-mist">{texts.sub}</p>
        <div className="mt-10 grid gap-x-16 gap-y-16 lg:mt-14 lg:gap-y-20 xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          {menu.map((category, index) => {
            const src = categoryPhotos[category.id];
            const lead = index === 0;
            return (
              <div key={category.id} className={lead ? "xl:col-span-2" : ""}>
                <MenuCategoryBlock
                  category={category}
                  lang={lang}
                  texts={texts}
                  photo={src ? { src, alt: photoAlts[category.id] ?? "" } : undefined}
                  lead={lead}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
