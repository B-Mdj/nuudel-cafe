"use client";

import { create } from "qrcode";
import { useMemo } from "react";
import type { ReactElement } from "react";

interface QrCodeProps {
  readonly text: string;
  readonly label: string;
}

const QUIET_ZONE = 2;

/** Draws the QR as one SVG path in React, so no generated markup is injected. */
export function QrCode({ text, label }: QrCodeProps): ReactElement {
  const { path, size } = useMemo(() => {
    const { modules } = create(text, { errorCorrectionLevel: "M" });
    let d = "";
    for (let row = 0; row < modules.size; row++) {
      for (let col = 0; col < modules.size; col++) {
        if (modules.get(row, col)) d += `M${col} ${row}h1v1h-1z`;
      }
    }
    return { path: d, size: modules.size };
  }, [text]);

  const box = size + QUIET_ZONE * 2;
  return (
    <svg width="200" height="200" viewBox={`${-QUIET_ZONE} ${-QUIET_ZONE} ${box} ${box}`} role="img" aria-label={label} shapeRendering="crispEdges" className="bg-white text-ink">
      <path d={path} fill="currentColor" />
    </svg>
  );
}
