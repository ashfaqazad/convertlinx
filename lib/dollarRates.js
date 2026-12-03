// Payment methods for the Dollar Rate Comparison tool.
//
// feePct: exchange margin plus any percentage fee, taken off the reference rate.
// fixed:  flat charge in US dollars per transfer.
// These are typical published figures, not quotes. Providers change them, so
// the tool lets users edit every number and says so on the page.
export const FEES_SET = "December 2026";

export const METHODS = [
  {
    id: "payoneer",
    name: "Payoneer to local bank",
    feePct: 2,
    fixed: 0,
    note: "Currency conversion of up to about 2% above the mid-market rate when you withdraw in rupees.",
  },
  {
    id: "wise",
    name: "Wise transfer",
    feePct: 1,
    fixed: 1,
    note: "Mid-market rate with a small percentage fee and a flat fee. Check the quote in your Wise account.",
  },
  {
    id: "bank",
    name: "Bank wire (SWIFT)",
    feePct: 1,
    fixed: 20,
    note: "The bank's own buying rate plus intermediary and receiving charges.",
  },
  {
    id: "open",
    name: "Open market (cash exchange)",
    feePct: 0,
    fixed: 0,
    userRate: true,
    note: "Type today's buying rate from your exchange company to include it.",
  },
];

/**
 * Amount received in the target currency.
 * amount: in `from` currency; ref: target units per 1 `from`; usdToFrom: `from` units per 1 USD.
 * Returns null if the fees use up the whole amount or inputs are missing.
 */
export function received({ amount, ref, usdToFrom, feePct, fixed, rate }) {
  if (!Number.isFinite(amount) || amount <= 0) return null;
  const useRate = Number.isFinite(rate) && rate > 0 ? rate : ref;
  if (!Number.isFinite(useRate) || useRate <= 0) return null;
  const fixedInFrom = (Number(fixed) || 0) * (usdToFrom || 1);
  const net = (amount - fixedInFrom) * useRate * (1 - (Number(feePct) || 0) / 100);
  return net > 0 ? net : 0;
}
