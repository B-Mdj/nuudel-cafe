import type { ReactElement } from "react";

/** The alkhan hee (hammer pattern) border. The repeating tile is in globals.css. */
export function AlkhanStrip(): ReactElement {
  return (
    <div aria-hidden="true" className="band-draw h-9 border-t-2 border-navy bg-gold pt-1">
      <div className="bg-alkhan h-7" />
    </div>
  );
}
