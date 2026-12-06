"use client";

import { useState } from "react";
import { HandCoins, Users, ShieldCheck, Minus, Plus } from "lucide-react";
import { ToolHero, ToolSections, CopyButton } from "@/components/ToolSections";
import { TOOL_CONTENT } from "@/lib/toolContent";
import { splitBill, money } from "@/lib/tip";

const QUICK = [0, 5, 10, 12.5, 15, 18, 20, 25];
const ROUND = [
  ["none", "No rounding"],
  ["total", "Round total up"],
  ["person", "Round each share up"],
];

export default function TipCalculator({ seo }) {
  const [bill, setBill] = useState("");
  const [pct, setPct] = useState("15");
  const [people, setPeople] = useState(1);
  const [round, setRound] = useState("none");

  const result = splitBill({ bill, pct, people, round });
  const ok = result && !result.error;
  const split = people > 1;
  const copy = ok
    ? `Bill ${money(result.bill)} + tip ${money(result.tip)} = ${money(result.total)}${split ? `, ${money(result.perPerson)} each for ${people} people` : ""}`
    : "";

  const step = (d) => setPeople((n) => Math.min(100, Math.max(1, n + d)));

  return (
    <main className="uc-page dc-page dc-tip">
      <ToolHero crumb="Tip Calculator" title="Tip" accent="Calculator"
        intro="Work out the tip and the total for any bill, then split it between friends. Works with any currency." />

      <section className="uc-section-main py-10 px-6">
        <div className="max-w-2xl mx-auto uc-tool-card">
          <label className="block">
            <span className="uc-select-label">Bill amount</span>
            <input type="number" inputMode="decimal" min="0" step="any" className="dc-field" value={bill}
              placeholder="e.g. 2,450 or 86.40" onChange={(e) => setBill(e.target.value)} />
          </label>

          <p className="mt-section-title">Tip</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Tip percentage">
            {QUICK.map((q) => (
              <button key={q} type="button" className="dc-tab" aria-pressed={Number(pct) === q} onClick={() => setPct(String(q))}>
                {`${q}%`}
              </button>
            ))}
          </div>
          <div className="mt-row mt-4">
            <label className="block min-w-0">
              <span className="uc-select-label">Custom tip (%)</span>
              <input type="number" inputMode="decimal" min="0" max="100" step="any" className="dc-field" value={pct}
                onChange={(e) => setPct(e.target.value)} />
            </label>
            <div className="min-w-0">
              <span className="uc-select-label">Number of people</span>
              <div className="flex items-center gap-2">
                <button type="button" className="uc-swap-btn shrink-0" aria-label="One person fewer" onClick={() => step(-1)}>
                  <Minus className="w-5 h-5" />
                </button>
                <input type="number" inputMode="numeric" min="1" max="100" step="1" className="dc-field text-center"
                  aria-label="Number of people" value={people}
                  onChange={(e) => setPeople(e.target.value === "" ? 1 : Math.min(100, Math.max(1, Math.round(Number(e.target.value)) || 1)))} />
                <button type="button" className="uc-swap-btn shrink-0" aria-label="One person more" onClick={() => step(1)}>
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="dc-tabs mt-5" role="group" aria-label="Rounding">
            {ROUND.map(([id, label]) => (
              <button key={id} type="button" className="dc-tab" aria-pressed={round === id} onClick={() => setRound(id)}>
                {label}
              </button>
            ))}
          </div>

          <div aria-live="polite">
            {!result ? (
              <div className="uc-result-empty">Enter the bill amount to see the tip</div>
            ) : result.error ? (
              <p className="dc-error">{result.error}</p>
            ) : (
              <>
                <div className="uc-result">
                  <p className="uc-result-unit">{split ? "Each person pays" : "Total to pay"}</p>
                  <div className="uc-result-number" style={{ fontSize: "clamp(1.6rem, 7vw, 2.5rem)" }}>
                    {money(split ? result.perPerson : result.total)}
                  </div>
                  <p className="uc-result-unit">
                    {`Tip ${money(result.tip)} (${result.effectivePct.toLocaleString("en-US", { maximumFractionDigits: 2 })}%) on a bill of ${money(result.bill)}`}
                  </p>
                  <CopyButton text={copy} />
                </div>
                <div className="mt-grid-3 mt-4">
                  <div className="mt-stat"><div className="mt-stat-label">Tip</div><div className="mt-stat-value">{money(result.tip)}</div></div>
                  <div className="mt-stat"><div className="mt-stat-label">Total</div><div className="mt-stat-value">{money(result.total)}</div></div>
                  <div className="mt-stat">
                    <div className="mt-stat-label">Tip each</div>
                    <div className="mt-stat-value">{money(result.tipPerPerson)}</div>
                    <div className="mt-stat-sub">{`${people} ${people === 1 ? "person" : "people"}`}</div>
                  </div>
                </div>
              </>
            )}
          </div>

          <p className="dc-note">
            <strong>Check the bill first.</strong> Many restaurants already add a service charge. If yours has, you may not
            need to add a full tip on top. Rounding up adds the extra to the tip.
          </p>
        </div>
      </section>

      <ToolSections
        benefits={[
          { icon: HandCoins, color: "#0D9488", title: "Any Tip, Any Currency", desc: "Quick buttons or your own percentage, in any currency." },
          { icon: Users, color: "#0369A1", title: "Split the Bill", desc: "Each person's share, with optional rounding up." },
          { icon: ShieldCheck, color: "#F59E0B", title: "Private", desc: "Works in your browser, even with a weak signal once loaded." },
        ]}
        steps={seo.howItWorks}
        related={[
          ["/discount-calculator", "Discount Calculator"],
          ["/percentage-calculator", "Percentage Calculator"],
          ["/currency-converter", "Currency Converter"],
          ["/unit-converter", "Unit Converter"],
        ]}
        content={TOOL_CONTENT["tip-calculator"]}
        ctaTitle="Split another bill"
        ctaText="Free, no signup, and nothing you type leaves your browser."
      />
    </main>
  );
}
