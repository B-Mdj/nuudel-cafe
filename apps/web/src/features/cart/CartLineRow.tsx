"use client";

import { formatMNT } from "@nuudel/shared";
import type { Locale } from "@nuudel/shared";
import type { ReactElement } from "react";
import type { Dictionary } from "@/content/dictionary";
import { fill } from "@/lib/fill";
import type { CartLine } from "./cart-reducer";
import { MAX_QTY } from "./cart-reducer";

interface CartLineRowProps {
  readonly line: CartLine;
  readonly lang: Locale;
  readonly texts: Dictionary["cart"];
  readonly onQtyChange: (qty: number) => void;
}

const stepButton =
  "flex size-11 items-center justify-center text-xl font-bold text-navy hover:bg-mist/40 disabled:opacity-40";

export function CartLineRow({ line, lang, texts, onQtyChange }: CartLineRowProps): ReactElement {
  const name = line.item.name[lang];
  return (
    <li className="flex items-center gap-3 border-b border-mist py-3.5">
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="font-bold">{name}</span>
        <span className="text-sm text-slate tabular-nums">{fill(texts.unit, { price: formatMNT(line.item.price) })}</span>
      </div>
      <div className="flex items-center rounded border-2 border-mist">
        <button type="button" className={stepButton} onClick={() => onQtyChange(line.qty - 1)} aria-label={fill(texts.decrease, { name })}>
          −
        </button>
        <span className="min-w-6 text-center font-bold tabular-nums">{line.qty}</span>
        <button
          type="button"
          className={stepButton}
          onClick={() => onQtyChange(line.qty + 1)}
          disabled={line.qty >= MAX_QTY}
          aria-label={fill(texts.increase, { name })}
        >
          +
        </button>
      </div>
      <span className="min-w-19 text-right font-bold tabular-nums">{formatMNT(line.lineTotal)}</span>
    </li>
  );
}
