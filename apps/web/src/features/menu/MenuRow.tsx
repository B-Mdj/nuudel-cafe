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
    <li className="flex flex-col gap-2 border-b border-mist/25 py-4">
      <div className="flex items-baseline gap-2.5 text-[19px] font-bold">
        <h4 className="text-paper">{name}</h4>
        <span aria-hidden="true" className="min-w-6 flex-1 -translate-y-1.5 border-b-2 border-dotted border-mist/55" />
        <span className="text-gold tabular-nums">{formatMNT(item.price)}</span>
      </div>
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col items-start gap-2">
          <p className="text-sm leading-[1.45] text-mist">{item.description[lang]}</p>
          {item.tag ? (
            <span
              className={`rounded-[3px] border-[1.5px] border-gold px-2 py-0.5 text-xs font-bold ${
                item.tag === "new" ? "bg-gold text-ink" : "text-gold"
              }`}
            >
              {texts.tags[item.tag]}
            </span>
          ) : null}
        </div>
        <AddButton id={item.id} label={texts.add} addedLabel={texts.added} ariaLabel={fill(texts.addAria, { name })} />
      </div>
    </li>
  );
}
