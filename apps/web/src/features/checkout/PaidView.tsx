import { formatMNT } from "@nuudel/shared";
import type { OrderCreated } from "@nuudel/shared";
import type { ReactElement } from "react";
import type { Dictionary } from "@/content/dictionary";
import { CheckIcon } from "@/features/ui/CheckIcon";
import { buttonPrimary } from "@/features/ui/styles";
import { fill } from "@/lib/fill";

interface PaidViewProps {
  readonly order: OrderCreated;
  readonly texts: Dictionary["qpay"];
  readonly onViewOrder: () => void;
}

export function PaidView({ order, texts, onViewOrder }: PaidViewProps): ReactElement {
  return (
    <div role="status" className="flex flex-col gap-4 px-5 pt-8 pb-6">
      <CheckIcon size={64} />
      <h3 className="font-display text-[32px] leading-tight font-black text-pine">{texts.paidTitle}</h3>
      <p className="text-[17px] leading-normal tabular-nums">{fill(texts.paidText, { amount: formatMNT(order.amount) })}</p>
      <div className="flex justify-between border-y border-mist py-3.5 text-[15px]">
        <span className="text-slate">{texts.reference}</span>
        <span className="font-bold tabular-nums">{order.reference}</span>
      </div>
      <button type="button" onClick={onViewOrder} className={`${buttonPrimary} mt-1`}>
        {texts.viewOrder}
      </button>
    </div>
  );
}
