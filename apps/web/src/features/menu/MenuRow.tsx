import { formatMNT } from "@nuudel/shared";
import type { Locale, MenuItem } from "@nuudel/shared";
import type { ReactElement } from "react";
import type { Dictionary } from "@/content/dictionary";
import { fill } from "@/lib/fill";
import { AddButton } from "./AddButton";

interface MenuRowProps {
  readonly item: MenuItem;
  readonly lang: Locale;
  readonly texts: Dictionary["menu"];
}

export function MenuRow({ item, lang, texts }: MenuRowProps): ReactElement {
  const name = item.name[lang];
  return (
    <li className="flex items-start justify-between gap-5">
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-2.5">
          <h4 className="text-[19px] leading-snug font-semibold">{name}</h4>
          {item.tag ? <span className="text-sm text-gold">{texts.tags[item.tag]}</span> : null}
        </div>
        <p className="mt-1 max-w-[46ch] text-[15px] leading-normal text-mist">{item.description[lang]}</p>
      </div>
      <div className="flex flex-none flex-col items-end gap-2">
        <span className="text-[19px] leading-snug font-semibold tabular-nums">{formatMNT(item.price)}</span>
        <AddButton id={item.id} label={texts.add} addedLabel={texts.added} ariaLabel={fill(texts.addAria, { name })} />
      </div>
    </li>
  );
}
