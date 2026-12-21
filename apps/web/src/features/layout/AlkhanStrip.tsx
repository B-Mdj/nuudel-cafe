import type { ReactElement } from "react";

interface AlkhanStripProps {
  /** "large": the full-width band between sections. "small": the thin rule above each menu column. */
  readonly size: "large" | "small";
}

/** The alkhan hee (hammer pattern) border. The repeating tiles are in globals.css. */
export function AlkhanStrip({ size }: AlkhanStripProps): ReactElement {
  if (size === "small") return <div aria-hidden="true" className="bg-alkhan-small h-3" />;
  return (
    <div aria-hidden="true" className="h-9 border-t-2 border-navy bg-gold pt-1">
      <div className="bg-alkhan-large h-7" />
    </div>
  );
}
