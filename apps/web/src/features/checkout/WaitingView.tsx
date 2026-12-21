import { formatMNT } from "@nuudel/shared";
import type { OrderCreated } from "@nuudel/shared";
import type { ReactElement } from "react";
import type { Dictionary } from "@/content/dictionary";
import { QrCode } from "./QrCode";

interface WaitingViewProps {
  readonly order: OrderCreated;
  readonly texts: Dictionary["qpay"];
  readonly failed: boolean;
  readonly onCheckNow: () => void;
}

export function WaitingView({ order, texts, failed, onCheckNow }: WaitingViewProps): ReactElement {
  return (
    <div className="flex flex-col gap-4 p-5">
      <div className="flex items-baseline justify-between gap-3 text-sm text-slate">
        <span className="font-semibold">{texts.amount}</span>
        <span className="tabular-nums">{order.reference}</span>
      </div>
      <p className="-mt-2 font-display text-[44px] leading-none font-black tracking-[-0.02em] text-navy tabular-nums">
        {formatMNT(order.amount)}
      </p>
      <div className="self-center rounded border-2 border-ink bg-white p-4">
        <QrCode text={order.qrText} label={texts.qrLabel} />
      </div>
      <p className="text-center leading-snug font-semibold">{texts.scan}</p>
      <div role="status" className="flex items-center justify-center gap-2.5 text-[15px] font-semibold text-navy">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true" className="animate-spin motion-reduce:animate-none">
          <path d="M12 3a9 9 0 1 1-9 9" />
        </svg>
        {failed ? texts.checkFailed : texts.waiting}
      </div>
      {order.mode === "mock" ? (
        <div className="flex flex-col gap-2.5 rounded border border-dashed border-mist bg-white px-3.5 py-3">
          <p className="text-[13px] leading-snug text-slate-dark">
            <strong>{texts.demoTitle}</strong> {texts.demoText}
          </p>
          <button
            type="button"
            onClick={onCheckNow}
            className="min-h-11 rounded border-2 border-navy text-[15px] font-bold text-navy hover:bg-navy hover:text-paper"
          >
            {texts.checkNow}
          </button>
        </div>
      ) : null}
    </div>
  );
}
