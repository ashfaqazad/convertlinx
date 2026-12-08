export const CURRENCIES = {
  USD: "US Dollar",
  PKR: "Pakistani Rupee",
  SAR: "Saudi Riyal",
  AED: "UAE Dirham",
  EUR: "Euro",
  GBP: "British Pound",
  INR: "Indian Rupee",
  BDT: "Bangladeshi Taka",
  QAR: "Qatari Riyal",
  KWD: "Kuwaiti Dinar",
  OMR: "Omani Rial",
  BHD: "Bahraini Dinar",
  CAD: "Canadian Dollar",
  AUD: "Australian Dollar",
  CNY: "Chinese Yuan",
  JPY: "Japanese Yen",
  CHF: "Swiss Franc",
  TRY: "Turkish Lira",
  MYR: "Malaysian Ringgit",
  SGD: "Singapore Dollar",
};

export const PAIR_AMOUNTS = [1, 5, 10, 100, 500, 1000, 5000, 10000];

// rates are "units per 1 USD"
export function convertCurrency(amount, from, to, rates) {
  if (!Number.isFinite(amount) || amount < 0) return null;
  if (!rates?.[from] || !rates?.[to]) return null;
  return (amount / rates[from]) * rates[to];
}

export function formatMoney(value) {
  const digits = value !== 0 && Math.abs(value) < 1 ? 6 : 2;
  return value.toLocaleString("en-US", { maximumFractionDigits: digits });
}

const DAY_MS = 24 * 60 * 60 * 1000;

// "Rates updated today, 7 Dec 2026, 00:02 UTC". Worked out from the feed's own
// timestamp: "today" / "yesterday" only when the data is under 48 hours old and from
// that UTC calendar day, otherwise just the exact date.
export function ratesFreshness(updatedAt, now = Date.now()) {
  const stamp = new Intl.DateTimeFormat("en-GB", {
    day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
    hourCycle: "h23", timeZone: "UTC",
  }).format(updatedAt).replace(" at ", ", ") + " UTC";
  const age = now - updatedAt;
  const dayGap = Math.floor(now / DAY_MS) - Math.floor(updatedAt / DAY_MS);
  if (age >= 0 && age < 2 * DAY_MS) {
    if (dayGap === 0) return `Rates updated today, ${stamp}`;
    if (dayGap === 1) return `Rates updated yesterday, ${stamp}`;
  }
  return `Rates updated ${stamp}`;
}
