// Discount maths for the Discount Calculator.
// Each function returns a result object, { error } for bad input, or null while a field is blank.

const blank = (...v) => v.some((x) => String(x ?? "").trim() === "");
const num = (v) => Number(v);

/**
 * Sale price from an original price and one or two discounts.
 * The second discount is taken off the already reduced price (20% + 10% is 28% off, not 30%).
 * Tax, if given, is added to the discounted price.
 */
export function salePrice({ price, pct, extraPct = "", taxPct = "" }) {
  if (blank(price, pct)) return null;
  const p = num(price), d1 = num(pct);
  const d2 = String(extraPct).trim() === "" ? 0 : num(extraPct);
  const t = String(taxPct).trim() === "" ? 0 : num(taxPct);
  if (![p, d1, d2, t].every(Number.isFinite)) return { error: "Please enter valid numbers." };
  if (p < 0) return { error: "The price cannot be negative." };
  if (d1 < 0 || d1 > 100 || d2 < 0 || d2 > 100) return { error: "A discount must be between 0% and 100%." };
  if (t < 0) return { error: "Tax cannot be negative." };

  const afterFirst = p * (1 - d1 / 100);
  const discounted = afterFirst * (1 - d2 / 100);
  const saved = p - discounted;
  const tax = (discounted * t) / 100;
  return {
    original: p,
    discounted,
    saved,
    totalPct: p > 0 ? (saved / p) * 100 : 0,
    tax,
    final: discounted + tax,
    stacked: d2 > 0,
  };
}

/** Percent off between an original price and a sale price. */
export function percentOff({ original, sale }) {
  if (blank(original, sale)) return null;
  const o = num(original), s = num(sale);
  if (![o, s].every(Number.isFinite)) return { error: "Please enter valid numbers." };
  if (o <= 0) return { error: "The original price must be more than 0." };
  if (s < 0) return { error: "The sale price cannot be negative." };
  if (s > o) return { error: "The sale price is higher than the original price, so there is no discount." };
  return { pct: ((o - s) / o) * 100, saved: o - s };
}

/** Original price before a discount, from the sale price and the percent off. */
export function originalPrice({ sale, pct }) {
  if (blank(sale, pct)) return null;
  const s = num(sale), d = num(pct);
  if (![s, d].every(Number.isFinite)) return { error: "Please enter valid numbers." };
  if (s < 0) return { error: "The sale price cannot be negative." };
  if (d < 0 || d >= 100) return { error: "The discount must be at least 0% and less than 100%." };
  const original = s / (1 - d / 100);
  return { original, saved: original - s };
}

export const money = (n) =>
  Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const pctText = (n) =>
  `${Number(n).toLocaleString("en-US", { maximumFractionDigits: 2 })}%`;
