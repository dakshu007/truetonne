/**
 * Small formatters written by hand. Intl.NumberFormat costs a phone about 15 milliseconds
 * to start up, and the page only needs these few shapes.
 */

/** 150000 becomes 1,50,000, the Indian way. */
export function formatNumber(n: number) {
  const digits = String(Math.round(Math.abs(n)));
  const sign = n < 0 ? "-" : "";
  if (digits.length <= 3) return sign + digits;
  const head = digits.slice(0, -3).replace(/\B(?=(\d{2})+$)/g, ",");
  return `${sign}${head},${digits.slice(-3)}`;
}

export const formatEuro = (n: number) => `€${formatNumber(n)}`;

export const formatTonnes = (n: number) => n.toFixed(2);

/** Rupees the way people say them: lakh and crore. */
export function formatRupees(n: number) {
  const short = (v: number) => v.toFixed(v >= 99.95 ? 0 : v >= 9.995 ? 1 : 2);
  if (n >= 1e7) return `₹${short(n / 1e7)} crore`;
  if (n >= 1e5) return `₹${short(n / 1e5)} lakh`;
  return `₹${formatNumber(n)}`;
}
