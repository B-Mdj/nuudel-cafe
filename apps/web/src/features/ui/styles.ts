const buttonBase =
  "inline-flex items-center justify-center gap-2.5 rounded font-bold no-underline transition-[color,background-color,border-color,scale] duration-150 motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60";

export const buttonPrimary = `${buttonBase} min-h-14 bg-gold px-7 text-[17px] text-ink hover:bg-gold-hover`;

export const buttonOutline = `${buttonBase} min-h-14 border-2 border-navy px-7 text-[17px] text-navy hover:bg-navy hover:text-paper`;

/** Set the size where it is used: headings differ in size by importance. */
export const displayHeading = "font-display font-bold leading-[1.08] tracking-[-0.02em] text-balance";
