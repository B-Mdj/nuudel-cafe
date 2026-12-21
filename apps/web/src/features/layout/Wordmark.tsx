import Link from "next/link";
import type { ReactElement } from "react";

interface WordmarkProps {
  readonly href: string;
}

/** The café's name is the same in both languages. */
export function Wordmark({ href }: WordmarkProps): ReactElement {
  return (
    <Link href={href} className="inline-flex min-h-11 items-center font-display text-[22px] font-black tracking-[-0.02em] text-navy no-underline">
      Нүүдэл
    </Link>
  );
}
