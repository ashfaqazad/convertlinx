"use client";

import { useEffect, useState } from "react";
import { CalendarRange, CalendarPlus, ShieldCheck } from "lucide-react";
import { ToolHero, ToolSections, CopyButton } from "@/components/ToolSections";
import { TOOL_CONTENT } from "@/lib/toolContent";
import { todayISO, parseISO } from "@/lib/hijri";
import { dateDifference, shiftDate, longDate, MIN_DATE, MAX_DATE } from "@/lib/dateCalc";

const n = (v) => Number(v).toLocaleString("en-US");
const plural = (v, word) => `${n(v)} ${word}${v === 1 ? "" : "s"}`;
const UNITS = [["days", "Days"], ["weeks", "Weeks"], ["months", "Months"], ["years", "Years"]];
const unitWord = (a, u) => (Number(a) === 1 ? u.slice(0, -1) : u);
const QUICK = [[7, "days"], [30, "days"], [90, "days"], [6, "months"], [1, "years"]];

export default function DateCalculator({ seo }) {
  const [mode, setMode] = useState("between");
  const [today, setToday] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [includeEnd, setIncludeEnd] = useState(false);
  const [base, setBase] = useState("");
  const [amount, setAmount] = useState("30");
  const [unit, setUnit] = useState("days");
  const [sign, setSign] = useState(1);

  // today's date comes from the device, so it is set after the page loads
  useEffect(() => {
    const t = todayISO();
    setToday(t);
    setStart((s) => s || t);
    setBase((b) => b || t);
  }, []);

  const dateField = (label, value, onChange) => (
    <label className="block min-w-0">
      <span className="uc-select-label">{label}</span>
      <input type="date" className="dc-field" value={value} min={MIN_DATE} max={MAX_DATE}
        onChange={(e) => onChange(e.target.value)} />
    </label>
  );

  const diff = mode === "between" ? dateDifference(start, end, includeEnd) : null;
  const shifted = mode === "add" ? shiftDate(base, amount, unit, sign) : null;
  const result = mode === "between" ? diff : shifted;

  let copy = "";
  if (diff && !diff.error) copy = `${longDate(parseISO(start))} to ${longDate(parseISO(end))}: ${plural(diff.days, "day")}`;
  if (shifted && !shifted.error) copy = `${longDate(parseISO(base))} ${sign > 0 ? "+" : "-"} ${amount} ${unitWord(amount, unit)} = ${longDate(shifted.date)}`;

  return (
    <main className="uc-page dc-page dc-date">
      <ToolHero crumb="Date Calculator" title="Date" accent="Calculator"
        intro="Count the days between two dates, or add and subtract days, weeks, months and years from any date." />

      <section className="uc-section-main py-10 px-6">
        <div className="max-w-2xl mx-auto uc-tool-card">
          <div className="dc-tabs mb-6" role="group" aria-label="Calculation type">
            {[["between", "Days between dates"], ["add", "Add or subtract days"]].map(([id, label]) => (
              <button key={id} type="button" className="dc-tab" aria-pressed={mode === id} onClick={() => setMode(id)}>
                {label}
              </button>
            ))}
          </div>

          {mode === "between" ? (
            <>
              <div className="mt-row">
                {dateField("Start date", start, setStart)}
                {dateField("End date", end, setEnd)}
              </div>
              <label className="flex items-center gap-2 mt-4 text-sm font-semibold" style={{ color: "#374151" }}>
                <input type="checkbox" checked={includeEnd} onChange={(e) => setIncludeEnd(e.target.checked)}
                  style={{ accentColor: "var(--dc-main)", width: 18, height: 18 }} />
                Include the end date (add 1 day)
              </label>
            </>
          ) : (
            <>
              {dateField("Start date", base, setBase)}
              <div className="dc-tabs mt-4" role="group" aria-label="Add or subtract">
                {[[1, "Add (+)"], [-1, "Subtract (−)"]].map(([id, label]) => (
                  <button key={label} type="button" className="dc-tab" aria-pressed={sign === id} onClick={() => setSign(id)}>
                    {label}
                  </button>
                ))}
              </div>
              <div className="mt-row mt-4">
                <label className="block min-w-0">
                  <span className="uc-select-label">Amount</span>
                  <input type="number" inputMode="numeric" min="0" step="1" className="dc-field" value={amount}
                    onChange={(e) => setAmount(e.target.value)} />
                </label>
                <label className="block min-w-0">
                  <span className="uc-select-label">Unit</span>
                  <select className="uc-select" value={unit} onChange={(e) => setUnit(e.target.value)}>
                    {UNITS.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
                  </select>
                </label>
              </div>
              <div className="flex flex-wrap gap-2 mt-3" role="group" aria-label="Quick amounts">
                {QUICK.map(([a, u]) => (
                  <button key={`${a}${u}`} type="button" className="dc-tab"
                    aria-pressed={Number(amount) === a && unit === u}
                    onClick={() => { setAmount(String(a)); setUnit(u); }}>
                    {`${a} ${unitWord(a, u)}`}
                  </button>
                ))}
              </div>
            </>
          )}

          <div aria-live="polite">
            {!result ? (
              <div className="uc-result-empty">{mode === "between" ? "Choose an end date to count the days" : "Choose a date and an amount"}</div>
            ) : result.error ? (
              <p className="dc-error">{result.error}</p>
            ) : mode === "between" ? (
              <>
                <div className="uc-result">
                  <p className="uc-result-unit">{diff.reversed ? "The end date is before the start date" : "Time between the dates"}</p>
                  <div className="uc-result-number" style={{ fontSize: "clamp(1.8rem, 8vw, 2.8rem)" }}>{plural(diff.days, "day")}</div>
                  <p className="uc-result-unit">
                    {[diff.years && plural(diff.years, "year"), diff.months && plural(diff.months, "month"), plural(diff.monthDays, "day")].filter(Boolean).join(", ")}
                  </p>
                  <CopyButton text={copy} />
                </div>
                <div className="mt-grid-3 mt-4">
                  <div className="mt-stat"><div className="mt-stat-label">Weeks</div>
                    <div className="mt-stat-value">{n(diff.weeks)}</div>
                    <div className="mt-stat-sub">{diff.weekRemainder ? `and ${plural(diff.weekRemainder, "day")}` : "exactly"}</div></div>
                  <div className="mt-stat"><div className="mt-stat-label">Weekdays</div>
                    <div className="mt-stat-value">{n(diff.weekdays)}</div>
                    <div className="mt-stat-sub">Monday to Friday</div></div>
                  <div className="mt-stat"><div className="mt-stat-label">Hours</div>
                    <div className="mt-stat-value">{n(diff.hours)}</div></div>
                </div>
              </>
            ) : (
              <div className="uc-result">
                <p className="uc-result-unit">{`${sign > 0 ? "Adding" : "Subtracting"} ${amount} ${unitWord(amount, unit)}`}</p>
                <div className="uc-result-number" style={{ fontSize: "clamp(1.4rem, 6vw, 2.2rem)" }}>{longDate(shifted.date)}</div>
                <p className="uc-result-unit">
                  {(unit === "months" || unit === "years") && `That is ${plural(Math.abs(shifted.days), "day")}. `}
                  {today && `${shifted.iso === today ? "That is today." : shifted.iso > today ? `${plural(Math.abs(daysFromTo(today, shifted.iso)), "day")} from today.` : `${plural(Math.abs(daysFromTo(today, shifted.iso)), "day")} ago.`}`}
                </p>
                <CopyButton text={copy} />
              </div>
            )}
          </div>

          <p className="dc-note">
            <strong>How days are counted:</strong> from the start date up to the end date, so 1 to 2 January is 1 day. Tick
            &quot;Include the end date&quot; for leave or bookings counted inclusively. Weekdays do not skip public holidays.
          </p>
        </div>
      </section>

      <ToolSections
        benefits={[
          { icon: CalendarRange, color: "#0E7490", title: "Days, Weeks and Months", desc: "Total days plus years, months, weeks, weekdays and hours." },
          { icon: CalendarPlus, color: "#B45309", title: "Add or Subtract", desc: "Find the date after or before any number of days, weeks, months or years." },
          { icon: ShieldCheck, color: "#10B981", title: "Private", desc: "Everything is worked out in your browser." },
        ]}
        steps={seo.howItWorks}
        related={[
          ["/age-calculator", "Age Calculator"],
          ["/pregnancy-calculator", "Pregnancy Calculator"],
          ["/hijri-date-converter", "Hijri Date Converter"],
          ["/today-islamic-date", "Today Islamic Date"],
        ]}
        content={TOOL_CONTENT["date-calculator"]}
        ctaTitle="Count another date"
        ctaText="Free, no signup, and nothing you type leaves your browser."
      />
    </main>
  );
}

function daysFromTo(fromIso, toIso) {
  return Math.round((parseISO(toIso) - parseISO(fromIso)) / 86400000);
}
