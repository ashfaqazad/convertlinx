"use client";

import { useEffect, useState } from "react";
import { Scale, SlidersHorizontal, ShieldCheck, RotateCcw } from "lucide-react";
import { ToolHero, ToolSections, CopyButton } from "@/components/ToolSections";
import { TOOL_CONTENT } from "@/lib/toolContent";
import { CURRENCIES, convertCurrency, formatMoney } from "@/lib/currencies";
import { METHODS, FEES_SET, received } from "@/lib/dollarRates";

const FROM = ["USD", "GBP", "EUR", "CAD", "AUD", "AED", "SAR"];
const TO = ["PKR", "INR", "BDT"];
const STORE = "clx-dollar-fees";

const dateTime = (ms) =>
  new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }).format(ms) + " UTC";
const whole = (n) => Math.round(n).toLocaleString("en-US");
const defaults = () => Object.fromEntries(METHODS.map((m) => [m.id, { feePct: String(m.feePct), fixed: String(m.fixed) }]));

export default function DollarRateComparison({ seo, rates: data }) {
  const rates = data?.rates;
  const [amount, setAmount] = useState("1000");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("PKR");
  const [fees, setFees] = useState(defaults);
  const [openRate, setOpenRate] = useState("");
  const [editing, setEditing] = useState(false);

  // remember edited fees in this browser only
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) || "null");
      if (saved && typeof saved === "object") setFees((f) => ({ ...f, ...saved }));
    } catch { /* ignore */ }
  }, []);
  const setFee = (id, key) => (e) => {
    const next = { ...fees, [id]: { ...fees[id], [key]: e.target.value } };
    setFees(next);
    try { localStorage.setItem(STORE, JSON.stringify(next)); } catch { /* storage blocked */ }
  };
  const reset = () => {
    setFees(defaults());
    try { localStorage.removeItem(STORE); } catch { /* ignore */ }
  };

  const value = amount.trim() === "" ? NaN : Number(amount);
  const ref = rates ? convertCurrency(1, from, to, rates) : null;
  const usdToFrom = rates ? rates[from] : 1;

  const rows = rates
    ? METHODS.map((m) => {
        const userRate = m.userRate ? Number(openRate) : NaN;
        if (m.userRate && !(userRate > 0)) return { ...m, got: null };
        const got = received({
          amount: value, ref, usdToFrom,
          feePct: m.userRate ? 0 : Number(fees[m.id].feePct),
          fixed: m.userRate ? 0 : Number(fees[m.id].fixed),
          rate: m.userRate ? userRate : NaN,
        });
        return { ...m, got };
      })
    : [];
  const valid = rows.filter((r) => r.got !== null);
  const best = valid.length ? Math.max(...valid.map((r) => r.got)) : 0;
  const sorted = [...valid].sort((a, b) => b.got - a.got);
  const pending = rows.filter((r) => r.got === null);
  const bestRow = sorted[0];

  const summary = bestRow && value > 0
    ? `${formatMoney(value)} ${from}: best is ${bestRow.name}, about ${whole(bestRow.got)} ${to} (estimate)`
    : "";

  const select = (label, current, onChange, list) => (
    <label className="block min-w-0">
      <span className="uc-select-label">{label}</span>
      <select className="uc-select" value={current} onChange={(e) => onChange(e.target.value)}>
        {list.filter((c) => rates?.[c]).map((c) => <option key={c} value={c}>{`${c} - ${CURRENCIES[c]}`}</option>)}
      </select>
    </label>
  );

  return (
    <main className="uc-page dc-page dc-dollar">
      <ToolHero crumb="Dollar Rate Comparison" title="Dollar Rate" accent="Comparison"
        intro="Paid in dollars? See how many rupees actually reach you through Payoneer, Wise, a bank wire or the open market, after fees and exchange margins." />

      <section className="uc-section-main py-10 px-6">
        <div className="max-w-2xl mx-auto uc-tool-card">
          {!rates ? (
            <div className="dc-error" role="alert">
              <p>Exchange rates are not available right now. No comparison is shown, so that you never see a wrong figure. Please try again later.</p>
              <button type="button" className="dc-tab mt-3" onClick={() => window.location.reload()}>Try again</button>
            </div>
          ) : (
            <>
              <label className="block mb-5">
                <span className="uc-select-label">Amount you are receiving</span>
                <input type="number" inputMode="decimal" min="0" step="any" className="dc-field" value={amount}
                  onChange={(e) => setAmount(e.target.value)} />
              </label>
              <div className="mt-row">
                {select("Paid in", from, setFrom, FROM)}
                {select("Received in", to, setTo, TO)}
              </div>

              <label className="block mt-4">
                <span className="uc-select-label">{`Open market rate today (optional, ${to} per 1 ${from})`}</span>
                <input type="number" inputMode="decimal" min="0" step="any" className="dc-field" value={openRate}
                  placeholder={`Reference: ${formatMoney(ref)}`} onChange={(e) => setOpenRate(e.target.value)} />
              </label>

              <div aria-live="polite">
                {!(value > 0) ? (
                  <div className="uc-result-empty">Enter an amount above 0</div>
                ) : (
                  <>
                    <div className="uc-result">
                      <p className="uc-result-unit">{`Most money: ${bestRow.name}`}</p>
                      <div className="uc-result-number" style={{ fontSize: "clamp(1.5rem, 7vw, 2.4rem)" }}>{`${whole(bestRow.got)} ${to}`}</div>
                      <p className="uc-result-unit">{`Reference rate: 1 ${from} = ${formatMoney(ref)} ${to}`}</p>
                      <CopyButton text={summary} />
                    </div>

                    <div className="mt-compare">
                      {sorted.map((r) => (
                        <div key={r.id} className={`mt-cmp-row${r.got === best ? " is-best" : ""}`}>
                          <div className="mt-cmp-top">
                            <span className="mt-cmp-name">
                              {r.name}
                              {r.got === best && <span className="mt-best-tag">Best</span>}
                            </span>
                            <span className="mt-cmp-amt">{`${whole(r.got)} ${to}`}</span>
                          </div>
                          <div className="mt-cmp-meta">
                            {`Effective rate ${formatMoney(r.got / value)} ${to} per ${from}`}
                            {r.got < best && <> · <span className="mt-loss">{`${whole(best - r.got)} ${to} less`}</span></>}
                            {!r.userRate && ` · ${fees[r.id].feePct || 0}% + $${fees[r.id].fixed || 0} fee`}
                          </div>
                          <div className="mt-bar"><span style={{ width: `${best ? Math.max(4, (r.got / best) * 100) : 0}%` }} /></div>
                        </div>
                      ))}
                      {pending.map((r) => (
                        <div key={r.id} className="mt-cmp-row">
                          <div className="mt-cmp-name">{r.name}</div>
                          <div className="mt-cmp-meta">{r.note}</div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className="flex flex-wrap gap-2 mt-5">
                <button type="button" className="mt-btn-ghost" aria-expanded={editing} onClick={() => setEditing((v) => !v)}>
                  <SlidersHorizontal className="w-4 h-4" /> {editing ? "Hide fees" : "Edit fees"}
                </button>
                {editing && (
                  <button type="button" className="mt-btn-ghost" onClick={reset}>
                    <RotateCcw className="w-4 h-4" /> Reset to defaults
                  </button>
                )}
              </div>
              {editing && (
                <div className="mt-3 space-y-4">
                  {METHODS.filter((m) => !m.userRate).map((m) => (
                    <div key={m.id}>
                      <p className="font-bold text-sm" style={{ color: "#1a1a2e" }}>{m.name}</p>
                      <p className="mt-help">{m.note}</p>
                      <div className="mt-edit">
                        <label className="block">
                          <span className="uc-select-label">Fee and margin (%)</span>
                          <input type="number" inputMode="decimal" min="0" step="any" className="dc-field mt-field-sm"
                            value={fees[m.id].feePct} onChange={setFee(m.id, "feePct")} />
                        </label>
                        <label className="block">
                          <span className="uc-select-label">Flat fee (USD)</span>
                          <input type="number" inputMode="decimal" min="0" step="any" className="dc-field mt-field-sm"
                            value={fees[m.id].fixed} onChange={setFee(m.id, "fixed")} />
                        </label>
                      </div>
                    </div>
                  ))}
                  <p className="mt-help">Your edits are saved in this browser only.</p>
                </div>
              )}

              <p className="dc-note">
                {`Estimates only. Reference rate last updated ${dateTime(data.updatedAt)}. Default fees are typical published figures (set ${FEES_SET}) and providers change them, so check the quote in your app and edit the numbers. `}
                <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener" className="dc-link">
                  Rates By Exchange Rate API
                </a>
              </p>
            </>
          )}
        </div>
      </section>

      <ToolSections
        benefits={[
          { icon: Scale, color: "#15803D", title: "Side by Side", desc: "Every method ranked by the money that reaches you." },
          { icon: SlidersHorizontal, color: "#0369A1", title: "Your Own Fees", desc: "Edit any fee or add today's open market rate." },
          { icon: ShieldCheck, color: "#F59E0B", title: "No Made-Up Numbers", desc: "If rates cannot be loaded, the page says so." },
        ]}
        steps={seo.howItWorks}
        related={[
          ["/currency-converter", "Currency Converter"],
          ["/usd-to-pkr", "USD to PKR"],
          ["/invoice-generator", "Invoice Generator"],
          ["/youtube-money-calculator", "YouTube Money Calculator"],
          ["/percentage-calculator", "Percentage Calculator"],
        ]}
        content={TOOL_CONTENT["dollar-rate-comparison"]}
        ctaTitle="Compare another amount"
        ctaText="Free, no signup. Always check the final quote before you withdraw."
      />
    </main>
  );
}
