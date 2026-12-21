import type { ReactElement } from "react";

interface ReferenceCardProps {
  readonly label: string;
  readonly reference: string;
}

export function ReferenceCard({ label, reference }: ReferenceCardProps): ReactElement {
  return (
    <div className="flex flex-col gap-1.5 rounded bg-navy p-5 text-paper">
      <span className="text-sm font-semibold text-mist">{label}</span>
      <span className="font-display text-[34px] font-black tracking-[0.02em] text-gold tabular-nums">{reference}</span>
    </div>
  );
}
