// Totals and money formatting for the Invoice Generator.

const SYMBOL = { USD: "$", EUR: "€", GBP: "£" };

const num = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};

export function lineAmount(item) {
  return num(item.qty) * num(item.rate);
}

/** discountPct and taxPct are percentages; tax is charged after the discount. */
export function invoiceTotals({ items, discountPct, taxPct, shipping }) {
  const subtotal = items.reduce((sum, it) => sum + lineAmount(it), 0);
  const discount = (subtotal * num(discountPct)) / 100;
  const taxable = subtotal - discount;
  const tax = (taxable * num(taxPct)) / 100;
  const ship = num(shipping);
  const total = taxable + tax + ship;
  return { subtotal, discount, tax, shipping: ship, total };
}

export function formatAmount(value, currency) {
  const n = num(value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return SYMBOL[currency] ? `${SYMBOL[currency]}${n}` : `${currency} ${n}`;
}
