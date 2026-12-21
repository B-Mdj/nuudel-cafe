/** Formatted by hand because ICU data for MNT differs between Node, Workers and browsers, which breaks hydration. */
export function formatMNT(amount: number): string {
  const digits = Math.round(Math.abs(amount))
    .toString()
    .replace(/\B(?=(\d{3})+$)/g, ",");
  return `${amount < 0 ? "-" : ""}₮${digits}`;
}
