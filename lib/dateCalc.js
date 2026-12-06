// Date arithmetic for the Date Calculator. Dates are UTC midnights (parseISO in hijri.js),
// so daylight saving changes never shift a result by a day.
import { parseISO, toISO } from "./hijri.js";
import { calculateAge, daysBetween } from "./age.js";

const DAY = 86400000;
export const MIN_DATE = "1000-01-01";
export const MAX_DATE = "9999-12-31";

const LONG = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const longDate = (date) => LONG.format(date);

const inRange = (iso) => iso >= MIN_DATE && iso <= MAX_DATE;

/** Mondays to Fridays from `from` up to, but not including, `to` (from <= to). */
function weekdaysBetween(from, to) {
  const total = daysBetween(from, to);
  const full = Math.floor(total / 7);
  let count = full * 5;
  const startDay = from.getUTCDay();
  for (let i = 0; i < total % 7; i++) {
    const d = (startDay + i) % 7;
    if (d !== 0 && d !== 6) count++;
  }
  return count;
}

/**
 * Difference between two dates. includeEnd counts the end date as a day too
 * (useful for leave or hotel stays counted inclusively).
 */
export function dateDifference(startIso, endIso, includeEnd = false) {
  if (!startIso || !endIso) return null;
  const a = parseISO(startIso), b = parseISO(endIso);
  if (!a || !b || !inRange(startIso) || !inRange(endIso)) return { error: "Please enter valid dates." };

  const reversed = b < a;
  const from = reversed ? b : a;
  let to = reversed ? a : b;
  if (includeEnd) to = new Date(to.getTime() + DAY);

  const days = daysBetween(from, to);
  const ymd = calculateAge(from, to);
  return {
    reversed,
    days,
    weeks: Math.floor(days / 7),
    weekRemainder: days % 7,
    years: ymd.years,
    months: ymd.months,
    monthDays: ymd.days,
    totalMonths: ymd.totalMonths,
    weekdays: weekdaysBetween(from, to),
    hours: days * 24,
  };
}

/**
 * Adds or subtracts an amount of days, weeks, months or years.
 * Months and years keep the day of the month, or use the last day when it does not exist
 * (31 January + 1 month = 28 or 29 February).
 */
export function shiftDate(startIso, amount, unit, sign = 1) {
  if (!startIso || String(amount).trim() === "") return null;
  const start = parseISO(startIso);
  const n = Number(amount);
  if (!start || !inRange(startIso)) return { error: "Please enter a valid start date." };
  if (!Number.isInteger(n) || n < 0) return { error: "Please enter a whole number of 0 or more." };
  if (n > 1000000) return { error: "That number is too large." };

  const k = n * sign;
  let result;
  if (unit === "days" || unit === "weeks") {
    result = new Date(start.getTime() + k * (unit === "weeks" ? 7 : 1) * DAY);
  } else {
    const months = unit === "years" ? k * 12 : k;
    const y = start.getUTCFullYear(), m = start.getUTCMonth() + months;
    const lastDay = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    result = new Date(Date.UTC(y, m, Math.min(start.getUTCDate(), lastDay)));
  }
  const iso = toISO(result);
  if (!inRange(iso)) return { error: "The result is outside the years 1000 to 9999." };
  return { date: result, iso, days: daysBetween(start, result) };
}
