"use client";

import { useMemo, useState } from "react";
import { Youtube, Globe2, Target } from "lucide-react";
import { ToolHero, ToolSections, CopyButton } from "@/components/ToolSections";
import { TOOL_CONTENT } from "@/lib/toolContent";
import { CURRENCIES, convertCurrency } from "@/lib/currencies";
import { AUDIENCES, NICHES, DAYS_PER_MONTH, rpmRange, earnings, viewsForTarget } from "@/lib/youtubeMoney";

const QUICK_VIEWS = [1000, 10000, 50000, 100000, 500000, 1000000];
const SHOW_IN = ["USD", "PKR", "INR", "BDT", "EUR", "GBP", "AED", "SAR", "CAD", "AUD"];

const compact = (n) => new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n);
const whole = (n) => Math.round(n).toLocaleString("en-US");

function money(value, currency) {
  const digits = value < 10 ? 2 : 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    currencyDisplay: currency === "USD" ? "symbol" : "code",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export default function YoutubeMoneyCalculator({ seo, rates: data }) {
  const rates = data?.rates;
  const [shorts, setShorts] = useState(false);
  const [views, setViews] = useState("10000");
  const [niche, setNiche] = useState("general");
  const [audience, setAudience] = useState("global");
  const [currency, setCurrency] = useState("USD");
  const [custom, setCustom] = useState("");
  const [target, setTarget] = useState("");

  const cur = rates?.[currency] ? currency : "USD";
  const toLocal = (usd) => (cur === "USD" ? usd : convertCurrency(usd, "USD", cur, rates));
  const fmt = (usd) => money(toLocal(usd), cur);
  const range = (pair) => (Math.abs(pair[1] - pair[0]) < 0.005 ? fmt(pair[0]) : `${fmt(pair[0])} – ${fmt(pair[1])}`);

  const viewsNum = views.trim() === "" ? NaN : Number(views);
  const rpm = rpmRange({ audience, niche, shorts, customRpm: custom.trim() === "" ? NaN : Number(custom) });
  const daily = earnings(viewsNum, rpm);

  const targetUsd = useMemo(() => {
    const t = Number(target);
    if (target.trim() === "" || !Number.isFinite(t) || t <= 0) return null;
    return cur === "USD" ? t : convertCurrency(t, cur, "USD", rates);
  }, [target, cur, rates]);
  const neededPerDay = targetUsd ? viewsForTarget(targetUsd, rpm) : null;

  const summary = daily
    ? `${whole(viewsNum)} ${shorts ? "Shorts" : "video"} views a day ≈ ${range(daily.map((d) => d * DAYS_PER_MONTH))} a month (estimate)`
    : "";

  const select = (label, value, onChange, options) => (
    <label className="block min-w-0">
      <span className="uc-select-label">{label}</span>
      <select className="uc-select" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([id, text]) => <option key={id} value={id}>{text}</option>)}
      </select>
    </label>
  );

  return (
    <main className="uc-page dc-page dc-ytmoney">
      <ToolHero crumb="YouTube Money Calculator" title="YouTube Money" accent="Calculator"
        intro="See roughly how much a YouTube channel can earn from its views. Pick long videos or Shorts, your niche and where your viewers live." />

      <section className="uc-section-main py-10 px-6">
        <div className="max-w-2xl mx-auto uc-tool-card">
          <div className="dc-tabs mb-6" role="group" aria-label="Video type">
            {[[false, "Long videos"], [true, "YouTube Shorts"]].map(([id, label]) => (
              <button key={label} type="button" className="dc-tab" aria-pressed={shorts === id} onClick={() => setShorts(id)}>
                {label}
              </button>
            ))}
          </div>

          <label className="block">
            <span className="uc-select-label">Views per day</span>
            <input type="number" inputMode="numeric" min="0" step="1" className="dc-field" value={views}
              onChange={(e) => setViews(e.target.value)} />
          </label>
          <div className="flex flex-wrap gap-2 mt-3" role="group" aria-label="Quick view counts">
            {QUICK_VIEWS.map((v) => (
              <button key={v} type="button" className="dc-tab" aria-pressed={viewsNum === v} onClick={() => setViews(String(v))}>
                {compact(v)}
              </button>
            ))}
          </div>

          <div className="mt-row mt-5">
            {select("Channel niche", niche, setNiche, NICHES.map((n) => [n.id, n.label]))}
            {select("Most viewers from", audience, setAudience, AUDIENCES.map((a) => [a.id, a.label]))}
          </div>

          <div className="mt-row mt-4">
            {rates
              ? select("Show earnings in", cur, setCurrency, SHOW_IN.filter((c) => rates[c]).map((c) => [c, `${c} - ${CURRENCIES[c]}`]))
              : <p className="mt-help self-end">Earnings are shown in US dollars.</p>}
            <label className="block min-w-0">
              <span className="uc-select-label">Your own RPM in USD (optional)</span>
              <input type="number" inputMode="decimal" min="0" step="any" className="dc-field" value={custom}
                placeholder="From YouTube Studio" onChange={(e) => setCustom(e.target.value)} />
            </label>
          </div>

          <div aria-live="polite">
            {!daily ? (
              <div className="uc-result-empty">Enter your views per day to see the estimate</div>
            ) : (
              <>
                <div className="uc-result">
                  <p className="uc-result-unit">Estimated monthly earnings</p>
                  <div className="uc-result-number" style={{ fontSize: "clamp(1.5rem, 7vw, 2.4rem)" }}>
                    {range(daily.map((d) => d * DAYS_PER_MONTH))}
                  </div>
                  <p className="uc-result-unit">{`RPM used: ${range(rpm)} per 1,000 views`}</p>
                  <CopyButton text={summary} />
                </div>
                <div className="mt-grid-3 mt-4">
                  {[["Per day", daily], ["Per month", daily.map((d) => d * DAYS_PER_MONTH)], ["Per year", daily.map((d) => d * 365)]].map(([label, pair]) => (
                    <div key={label} className="mt-stat">
                      <div className="mt-stat-label">{label}</div>
                      <div className="mt-stat-value" style={{ fontSize: "1.05rem" }}>{range(pair)}</div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          <p className="mt-section-title">How many views do I need?</p>
          <label className="block">
            <span className="uc-select-label">{`Monthly income goal (${cur})`}</span>
            <input type="number" inputMode="decimal" min="0" step="any" className="dc-field" value={target}
              placeholder={cur === "PKR" ? "e.g. 100000" : "e.g. 1000"} onChange={(e) => setTarget(e.target.value)} />
          </label>
          {neededPerDay !== null && (
            <div className="mt-grid-3 mt-3" aria-live="polite">
              <div className="mt-stat">
                <div className="mt-stat-label">Views a day</div>
                <div className="mt-stat-value">{whole(neededPerDay)}</div>
              </div>
              <div className="mt-stat">
                <div className="mt-stat-label">Views a month</div>
                <div className="mt-stat-value">{compact(neededPerDay * DAYS_PER_MONTH)}</div>
              </div>
              <div className="mt-stat">
                <div className="mt-stat-label">Goal</div>
                <div className="mt-stat-value">{money(Number(target), cur)}</div>
                <div className="mt-stat-sub">a month</div>
              </div>
            </div>
          )}

          <p className="dc-note">
            <strong>Estimate only.</strong> Real earnings depend on your channel, the season, video length, ad types and
            where viewers watch from. For your true figure, open YouTube Studio &gt; Analytics &gt; Revenue and type your RPM above.
            {rates && cur !== "USD" && ` Converted with indicative daily exchange rates.`}
          </p>
        </div>
      </section>

      <ToolSections
        benefits={[
          { icon: Youtube, color: "#DC2626", title: "Long Videos and Shorts", desc: "Separate estimates, because Shorts pay far less per view." },
          { icon: Globe2, color: "#0369A1", title: "Your Niche and Audience", desc: "Earnings change a lot with topic and viewer country." },
          { icon: Target, color: "#10B981", title: "Income Goal", desc: "Find the daily views needed for the monthly income you want." },
        ]}
        steps={seo.howItWorks}
        related={[
          ["/youtube-thumbnail", "YouTube Thumbnail Downloader"],
          ["/dollar-rate-comparison", "Dollar Rate Comparison"],
          ["/currency-converter", "Currency Converter"],
          ["/percentage-calculator", "Percentage Calculator"],
          ["/invoice-generator", "Invoice Generator"],
        ]}
        content={TOOL_CONTENT["youtube-money-calculator"]}
        ctaTitle="Try another view count"
        ctaText="Free, no signup, and nothing you type leaves your browser."
      />
    </main>
  );
}

