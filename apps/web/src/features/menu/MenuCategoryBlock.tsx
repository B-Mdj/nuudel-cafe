import type { Locale, MenuCategory } from "@nuudel/shared";
import Image from "next/image";
import type { StaticImageData } from "next/image";
import type { ReactElement } from "react";
import type { Dictionary } from "@/content/dictionary";
import { MenuRow } from "./MenuRow";

interface MenuCategoryBlockProps {
  readonly category: MenuCategory;
  readonly lang: Locale;
  readonly texts: Dictionary["menu"];
  readonly photo?: { readonly src: StaticImageData; readonly alt: string };
  /** The lead category runs the full width, with its first dish above a two-column list. */
  readonly lead?: boolean;
}

// Beside a list the photo is as tall as the list and cropped at the sides, so these are wider than its box.
const leadPhotoSizes = "(min-width: 1280px) 750px, (min-width: 1024px) 1000px, 120vw";
const photoSizes = "(min-width: 640px) 520px, 100vw";

export function MenuCategoryBlock({ category, lang, texts, photo, lead = false }: MenuCategoryBlockProps): ReactElement {
  const photoGrid = lead ? "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-14" : "sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]";
  const photoShape = lead ? "aspect-[3/2] lg:aspect-auto lg:min-h-105" : "aspect-[3/2] sm:aspect-auto";
  const listColumns = lead
    ? "md:grid-cols-2 md:*:first:col-span-2 lg:grid-cols-1 lg:*:first:col-span-1 xl:grid-cols-2 xl:*:first:col-span-2"
    : photo
      ? ""
      : "md:grid-cols-2 xl:grid-cols-1";
  return (
    <div className={`grid gap-x-8 gap-y-6 ${photo ? photoGrid : ""}`}>
      {photo ? (
        <div className={`photo-drift relative overflow-hidden rounded ${photoShape}`}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            placeholder="blur"
            sizes={lead ? leadPhotoSizes : photoSizes}
            className="object-cover"
          />
        </div>
      ) : null}
      <div>
        <h3 className={`font-display font-bold text-gold ${lead ? "text-[28px]" : "text-[22px]"}`}>{category.name[lang]}</h3>
        <ul className={`mt-5 grid gap-x-12 gap-y-7 ${listColumns}`}>
          {category.items.map((item) => (
            <MenuRow key={item.id} item={item} lang={lang} texts={texts} />
          ))}
        </ul>
      </div>
    </div>
  );
}
