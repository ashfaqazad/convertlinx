// Pregnancy dating for the Pregnancy Calculator. Standard obstetric rules:
// - Due date = first day of the last period + 280 days, moved by (cycle length - 28).
// - From conception: + 266 days. IVF: transfer date + 266 - embryo age in days.
// - Ovulation is taken as 14 days before the next period; the fertile window is
//   the 5 days before ovulation and the day after.
import { parseISO, toISO } from "./hijri.js";
import { daysBetween } from "./age.js";

const DAY = 86400000;
const add = (date, days) => new Date(date.getTime() + days * DAY);

export const MIN_CYCLE = 21;
export const MAX_CYCLE = 45;

function readCycle(cycle) {
  const c = Number(cycle);
  if (!Number.isInteger(c) || c < MIN_CYCLE || c > MAX_CYCLE) {
    return { error: `Cycle length must be a whole number from ${MIN_CYCLE} to ${MAX_CYCLE} days.` };
  }
  return { value: c };
}

/**
 * method: "lmp" (first day of last period), "conception" or "ivf3" / "ivf5" (transfer date).
 * Returns the due date, the dating start (the equivalent first day of the last period),
 * today's progress and key dates, or { error }.
 */
export function pregnancyDates({ method, dateIso, cycle, todayIso }) {
  if (!dateIso || !todayIso) return null;
  const date = parseISO(dateIso), today = parseISO(todayIso);
  if (!date || !today) return { error: "Please enter a valid date." };
  if (date > today) return { error: "That date is in the future. Please check the date." };

  let start; // equivalent first day of the last period
  if (method === "lmp") {
    const c = readCycle(cycle);
    if (c.error) return c;
    start = add(date, c.value - 28);
  } else if (method === "conception") {
    start = add(date, -14);
  } else {
    const embryoDays = method === "ivf3" ? 3 : 5;
    start = add(date, -(14 + embryoDays));
  }

  const due = add(start, 280);
  const elapsed = daysBetween(start, today);
  if (elapsed > 44 * 7) {
    return { error: "That date is more than 44 weeks ago. Please check the date, or use the ovulation tab for cycle dates." };
  }

  const weeks = Math.floor(Math.max(elapsed, 0) / 7);
  const days = Math.max(elapsed, 0) % 7;
  const trimester = weeks < 14 ? 1 : weeks < 28 ? 2 : 3;
  return {
    due,
    dueIso: toISO(due),
    conception: add(start, 14),
    weeks,
    days,
    trimester,
    daysLeft: daysBetween(today, due),
    progress: Math.min(100, Math.max(0, (elapsed / 280) * 100)),
    milestones: [
      ["Second trimester starts (14 weeks)", add(start, 14 * 7)],
      ["Third trimester starts (28 weeks)", add(start, 28 * 7)],
      ["Full term starts (39 weeks)", add(start, 39 * 7)],
      ["Due date (40 weeks)", due],
    ],
  };
}

/**
 * Period, ovulation and fertile-window dates for the current cycle and the next two,
 * worked out from the first day of the last period and the usual cycle length.
 */
export function cycleDates({ lmpIso, cycle, todayIso, count = 3 }) {
  if (!lmpIso || !todayIso) return null;
  const lmp = parseISO(lmpIso), today = parseISO(todayIso);
  if (!lmp || !today) return { error: "Please enter a valid date." };
  if (lmp > today) return { error: "The first day of your last period is in the future. Please check the date." };
  const c = readCycle(cycle);
  if (c.error) return c;

  // move forward to the cycle that contains today
  const passed = Math.floor(daysBetween(lmp, today) / c.value);
  const first = add(lmp, passed * c.value);

  return Array.from({ length: count }, (_, i) => {
    const periodStart = add(first, i * c.value);
    const nextPeriod = add(periodStart, c.value);
    const ovulation = add(nextPeriod, -14);
    return {
      periodStart,
      ovulation,
      fertileStart: add(ovulation, -5),
      fertileEnd: add(ovulation, 1),
      nextPeriod,
    };
  });
}

const SHORT = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const LONG = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const shortDate = (d) => SHORT.format(d);
export const longDate = (d) => LONG.format(d);
