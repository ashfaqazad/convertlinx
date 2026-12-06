// Tip and bill-splitting maths for the Tip Calculator.

/**
 * bill: amount before the tip. pct: tip percentage. people: how many share the bill.
 * round: "none" | "total" (round the whole bill up) | "person" (round each share up).
 * Rounding goes up to the next whole unit, and the extra is counted as tip.
 * Returns null while the bill is blank, or { error }.
 */
export function splitBill({ bill, pct, people, round = "none" }) {
  if (String(bill ?? "").trim() === "") return null;
  const b = Number(bill), p = Number(pct), n = Number(people);
  if (![b, p, n].every(Number.isFinite)) return { error: "Please enter valid numbers." };
  if (b < 0) return { error: "The bill cannot be negative." };
  if (p < 0 || p > 100) return { error: "The tip must be between 0% and 100%." };
  if (!Number.isInteger(n) || n < 1 || n > 100) return { error: "The number of people must be a whole number from 1 to 100." };

  let total = b * (1 + p / 100);
  let perPerson = total / n;
  if (round === "total") {
    total = Math.ceil(total - 1e-9);
    perPerson = total / n;
  } else if (round === "person") {
    perPerson = Math.ceil(perPerson - 1e-9);
    total = perPerson * n;
  }
  const tip = total - b;
  return {
    bill: b,
    tip,
    total,
    perPerson,
    tipPerPerson: tip / n,
    effectivePct: b > 0 ? (tip / b) * 100 : 0,
    people: n,
  };
}

export const money = (n) =>
  Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
