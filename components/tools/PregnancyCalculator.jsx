"use client";

import { useEffect, useState } from "react";
import { Baby, CalendarHeart, ShieldCheck } from "lucide-react";
import { ToolHero, ToolSections, CopyButton } from "@/components/ToolSections";
import { TOOL_CONTENT } from "@/lib/toolContent";
import { todayISO } from "@/lib/hijri";
import { pregnancyDates, cycleDates, shortDate, longDate, MIN_CYCLE, MAX_CYCLE } from "@/lib/pregnancy";

const METHODS = [
  ["lmp", "First day of last period"],
  ["conception", "Conception date"],
  ["ivf5", "IVF transfer (day 5 embryo)"],
  ["ivf3", "IVF transfer (day 3 embryo)"],
];
const TRIMESTER = ["", "First trimester", "Second trimester", "Third trimester"];

export default function PregnancyCalculator({ seo }) {
  const [tab, setTab] = useState("due");
  const [today, setToday] = useState("");
  const [method, setMethod] = useState("lmp");
  const [date, setDate] = useState("");
  const [cycle, setCycle] = useState("28");

  useEffect(() => setToday(todayISO()), []);

  const usesCycle = tab === "cycle" || method === "lmp";
  const preg = tab === "due" ? pregnancyDates({ method, dateIso: date, cycle, todayIso: today }) : null;
  const cycles = tab === "cycle" ? cycleDates({ lmpIso: date, cycle, todayIso: today }) : null;
  const result = tab === "due" ? preg : cycles;
  const dateLabel = tab === "cycle" || method === "lmp" ? "First day of your last period"
    : method === "conception" ? "Conception date" : "Embryo transfer date";

  const copy = preg && !preg.error
    ? `Estimated due date: ${longDate(preg.due)}. Today: ${preg.weeks} weeks ${preg.days} days pregnant.`
    : "";

  return (
    <main className="uc-page dc-page dc-pregnancy">
      <ToolHero crumb="Pregnancy Calculator" title="Pregnancy" accent="Calculator"
        intro="Estimate your due date, how many weeks pregnant you are, and your ovulation and fertile days." />

      <section className="uc-section-main py-10 px-6">
        <div className="max-w-2xl mx-auto uc-tool-card">
          <div className="dc-tabs mb-6" role="group" aria-label="Calculator">
            {[["due", "Due date"], ["cycle", "Ovulation and next period"]].map(([id, label]) => (
              <button key={id} type="button" className="dc-tab" aria-pressed={tab === id} onClick={() => setTab(id)}>
                {label}
              </button>
            ))}
          </div>

          {tab === "due" && (
            <label className="block mb-4">
              <span className="uc-select-label">Calculate from</span>
              <select className="uc-select" value={method} onChange={(e) => setMethod(e.target.value)}>
                {METHODS.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
              </select>
            </label>
          )}

          <div className={usesCycle ? "mt-row" : ""}>
            <label className="block min-w-0">
              <span className="uc-select-label">{dateLabel}</span>
              <input type="date" className="dc-field" value={date} max={today || undefined}
                onChange={(e) => setDate(e.target.value)} />
            </label>
            {usesCycle && (
              <label className="block min-w-0">
                <span className="uc-select-label">Usual cycle length (days)</span>
                <input type="number" inputMode="numeric" min={MIN_CYCLE} max={MAX_CYCLE} step="1" className="dc-field"
                  value={cycle} onChange={(e) => setCycle(e.target.value)} />
              </label>
            )}
          </div>

          <div aria-live="polite">
            {!result ? (
              <div className="uc-result-empty">Choose a date to see the results</div>
            ) : result.error ? (
              <p className="dc-error">{result.error}</p>
            ) : tab === "due" ? (
              <>
                <div className="uc-result">
                  <p className="uc-result-unit">Estimated due date</p>
                  <div className="uc-result-number" style={{ fontSize: "clamp(1.4rem, 6vw, 2.2rem)" }}>{longDate(preg.due)}</div>
                  <p className="uc-result-unit">
                    {preg.daysLeft > 0 ? `${preg.daysLeft} days to go` : preg.daysLeft === 0 ? "That is today" : `${-preg.daysLeft} days past the due date`}
                  </p>
                  <CopyButton text={copy} />
                </div>
                <div className="mt-grid-3 mt-4">
                  <div className="mt-stat"><div className="mt-stat-label">Pregnant for</div>
                    <div className="mt-stat-value">{`${preg.weeks}w ${preg.days}d`}</div>
                    <div className="mt-stat-sub">{`${preg.weeks} weeks, ${preg.days} days`}</div></div>
                  <div className="mt-stat"><div className="mt-stat-label">Trimester</div>
                    <div className="mt-stat-value">{TRIMESTER[preg.trimester]}</div></div>
                  <div className="mt-stat"><div className="mt-stat-label">Conception (estimate)</div>
                    <div className="mt-stat-value">{shortDate(preg.conception)}</div></div>
                </div>
                <div className="mt-bar" role="img" aria-label={`${Math.round(preg.progress)}% of 40 weeks`}>
                  <span style={{ width: `${preg.progress}%` }} />
                </div>
                <p className="mt-help">{`${Math.round(preg.progress)}% of the way to 40 weeks`}</p>

                <p className="mt-section-title">Key dates</p>
                <div className="dc-table-wrap">
                  <table className="dc-table">
                    <tbody>
                      {preg.milestones.map(([label, d]) => (
                        <tr key={label}><td>{label}</td><td>{shortDate(d)}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            ) : (
              <>
                <p className="mt-section-title">Your next cycles (estimate)</p>
                <div className="dc-table-wrap">
                  <table className="dc-table">
                    <thead>
                      <tr><th scope="col">Period starts</th><th scope="col">Fertile days</th><th scope="col">Ovulation</th></tr>
                    </thead>
                    <tbody>
                      {cycles.map((c) => (
                        <tr key={c.periodStart.toISOString()}>
                          <td>{shortDate(c.periodStart)}</td>
                          <td>{`${shortDate(c.fertileStart)} – ${shortDate(c.fertileEnd)}`}</td>
                          <td><strong>{shortDate(c.ovulation)}</strong></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-help">{`Next period after these: ${shortDate(cycles[cycles.length - 1].nextPeriod)}.`}</p>
              </>
            )}
          </div>

          <p className="dc-note">
            <strong>An estimate, not medical advice.</strong> Only a small share of babies arrive on their due date, and
            cycles and ovulation vary. An early ultrasound gives a more accurate date. Ovulation dates are not a reliable
            method of contraception. Talk to your doctor or midwife about your pregnancy.
          </p>
        </div>
      </section>

      <ToolSections
        benefits={[
          { icon: Baby, color: "#DB2777", title: "Due Date and Weeks", desc: "Due date, weeks pregnant, trimester and key dates." },
          { icon: CalendarHeart, color: "#7C3AED", title: "Ovulation and Periods", desc: "Fertile days, ovulation and the next three periods." },
          { icon: ShieldCheck, color: "#10B981", title: "Private", desc: "Your dates stay in your browser and are never uploaded." },
        ]}
        steps={seo.howItWorks}
        related={[
          ["/date-calculator", "Date Calculator"],
          ["/age-calculator", "Age Calculator"],
          ["/today-islamic-date", "Today Islamic Date"],
          ["/hijri-date-converter", "Hijri Date Converter"],
        ]}
        content={TOOL_CONTENT["pregnancy-calculator"]}
        ctaTitle="Check another date"
        ctaText="Free, private, and nothing you enter leaves your browser."
      />
    </main>
  );
}
