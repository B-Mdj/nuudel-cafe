import Link from "next/link";
import type { ReactElement, ReactNode } from "react";
import type { Dictionary } from "@/content/dictionary";
import { CAFE_PHONE } from "@/content/dictionary";
import { CheckIcon } from "./CheckIcon";
import { buttonOutline, buttonPrimary, displayHeading } from "./styles";

interface ConfirmationLayoutProps {
  readonly homeHref: string;
  readonly texts: Dictionary["confirmation"];
  /** Omit for the "nothing saved" state. */
  readonly badge?: string;
  readonly title: string;
  readonly children: ReactNode;
}

/** Shared frame for the order and booking confirmation pages. */
export function ConfirmationLayout({ homeHref, texts, badge, title, children }: ConfirmationLayoutProps): ReactElement {
  return (
    <main className="mx-auto flex w-full max-w-160 flex-1 flex-col gap-5 px-5 pt-7 pb-8">
      {badge ? (
        <p className="flex items-center gap-2 text-[15px] font-bold text-pine">
          <CheckIcon size={24} />
          {badge}
        </p>
      ) : null}
      <h1 className={`${displayHeading} text-[clamp(32px,6vw,56px)] leading-[1.05] text-navy`}>{title}</h1>
      {children}
      <div className="mt-1 flex flex-wrap gap-3">
        <Link href={homeHref} className={`${buttonPrimary} flex-[1_1_200px]`}>
          {texts.home}
        </Link>
        <a href={CAFE_PHONE.href} className={`${buttonOutline} flex-[1_1_140px]`}>
          {texts.call}
        </a>
      </div>
    </main>
  );
}
