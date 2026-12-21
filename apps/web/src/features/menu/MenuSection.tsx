import { menu } from "@nuudel/shared";
import type { Locale } from "@nuudel/shared";
import Image from "next/image";
import type { ReactElement } from "react";
import { categoryPhotos } from "@/assets/photos";
import type { Dictionary } from "@/content/dictionary";
import { AlkhanStrip } from "@/features/layout/AlkhanStrip";
import { displayHeading } from "@/features/ui/styles";
import { MenuRow } from "./MenuRow";

interface MenuSectionProps {
  readonly lang: Locale;
  readonly texts: Dictionary["menu"];
  readonly photoAlts: Readonly<Record<string, string>>;
}

export function MenuSection({ lang, texts, photoAlts }: MenuSectionProps): ReactElement {
  return (
    <section id="menu" aria-labelledby="menu-title" className="on-dark scroll-mt-28 bg-navy px-5 pt-14 pb-18 text-paper lg:scroll-mt-20">
      <div className="mx-auto flex max-w-340 flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <h2 id="menu-title" className={`${displayHeading} text-[clamp(40px,6.4vw,96px)]`}>
            {texts.title}
          </h2>
          <p className="max-w-[38ch] leading-normal text-mist">{texts.sub}</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] items-start gap-12">
          {menu.map((category) => {
            const photo = categoryPhotos[category.id];
            return (
              <div key={category.id} className="flex flex-col gap-4">
                <AlkhanStrip size="small" />
                <h3 className="font-display text-2xl font-extrabold text-gold">{category.name[lang]}</h3>
                {photo ? (
                  <Image
                    src={photo}
                    alt={photoAlts[category.id] ?? ""}
                    placeholder="blur"
                    sizes="(min-width: 1360px) 420px, (min-width: 768px) 33vw, 100vw"
                    className="aspect-video w-full rounded object-cover"
                  />
                ) : null}
                <ul>
                  {category.items.map((item) => (
                    <MenuRow key={item.id} item={item} lang={lang} texts={texts} />
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
