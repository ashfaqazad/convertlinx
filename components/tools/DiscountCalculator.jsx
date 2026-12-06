"use client";

import { useState } from "react";
import { Tag, Layers, ShieldCheck } from "lucide-react";
import { ToolHero, ToolSections, CopyButton } from "@/components/ToolSections";
import { TOOL_CONTENT } from "@/lib/toolContent";
import { salePrice, percentOff, originalPrice, money, pctText } from "@/lib/discount";

const MODES = [
  ["sale", "Sale price"],
  ["off", "Percent off"],
  ["original", "Original price"],
];
const QUICK = [10, 15, 20, 25, 30, 40, 50, 70];

export default function DiscountCalculator({ seo }) {
  const [mode, setMode] = useState("sale");
  const [price, setPrice] = useState("100");
  const [pct, setPct] = useState("20");
  const [extra, setExtra] = useState("");
  const [tax, setTax] = useState("");
  const [showMore, setShowMore] = useState(false);
  const [sale, setSale] = useState("");

  const field = (label, value, onChange, placeholder) => (
    <label className="block min-w-0">
      <span className="uc-select-label">{label}</span>
      <input type="number" inputMode="decimal" min="0" step="any" className="dc-field" value={value}
        placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </label>
  );

  let result = null, big = "", line = "", stats = [], copy = "";
  if (mode === "sale") {
    result = salePrice({ price, pct, extraPct: showMore ? extra : "", taxPct: showMore ? tax : "" });
    if (result && !result.error) {
      big = money(result.final);
      line = `${money(result.original)} with ${result.stacked ? `${pct}% + ${extra}%` : `${pct}%`} off${result.tax ? ` plus ${tax}% tax` : ""}`;
      stats = [
        ["You save", money(result.saved)],
        ["Total discount", pctText(result.totalPct)],
        result.tax ? ["Tax added", money(result.tax)] : ["Price after discount", money(result.discounted)],
      ];
      copy = `${line} = ${big} (you save ${money(result.saved)})`;
    }
  } else if (mode === "off") {
    result = percentOff({ original: price, sale });
    if (result && !result.error) {
      big = `${pctText(result.pct)} off`;
      line = `From ${money(price)} down to ${money(sale)}`;
      stats = [["You save", money(result.saved)], ["You pay", `${pctText(100 - result.pct)} of the price`]];
      copy = `${line}: ${big}, a saving of ${money(result.saved)}`;
    }
  } else {
    result = originalPrice({ sale, pct });
    if (result && !result.error) {
      big = money(result.original);
      line = `Original price of something sold for ${money(sale)} at ${pct}% off`;
      stats = [["Discount amount", money(result.saved)]];
      copy = `${money(sale)} after ${pct}% off was ${big} before the discount`;
    }
  }

  return (
    <main className="uc-page dc-page dc-discount">
      <ToolHero crumb="Discount Calculator" title="Discount" accent="Calculator"
        intro="Find the sale price and how much you save, work out the percent off between two prices, or the price before a discount." />

      <section className="uc-section-main py-10 px-6">
        <div className="max-w-2xl mx-auto uc-tool-card">
          <div className="dc-tabs mb-6" role="group" aria-label="What do you want to find?">
            {MODES.map(([id, label]) => (
              <button key={id} type="button" className="dc-tab" aria-pressed={mode === id} onClick={() => setMode(id)}>
                {label}
              </button>
            ))}
          </div>

          {mode === "sale" && (
            <>
              <div className="mt-row">
                {field("Original price", price, setPrice)}
                {field("Discount (%)", pct, setPct)}
              </div>
              <div className="flex flex-wrap gap-2 mt-3" role="group" aria-label="Quick discounts">
                {QUICK.map((q) => (
                  <button key={q} type="button" className="dc-tab" aria-pressed={Number(pct) === q} onClick={() => setPct(String(q))}>
                    {`${q}%`}
                  </button>
                ))}
              </div>
              <button type="button" className="mt-btn-ghost mt-4" aria-expanded={showMore} onClick={() => setShowMore((v) => !v)}>
                <Layers className="w-4 h-4" /> {showMore ? "Hide extra discount and tax" : "Add an extra discount or tax"}
              </button>
              {showMore && (
                <div className="mt-row mt-3">
                  {field("Extra discount (%)", extra, setExtra, "e.g. 10")}
                  {field("Sales tax / VAT / GST (%)", tax, setTax, "e.g. 18")}
                </div>
              )}
            </>
          )}
          {mode === "off" && (
            <div className="mt-row">
              {field("Original price", price, setPrice)}
              {field("Sale price", sale, setSale, "e.g. 75")}
            </div>
          )}
          {mode === "original" && (
            <div className="mt-row">
              {field("Sale price", sale, setSale, "e.g. 80")}
              {field("Discount (%)", pct, setPct)}
            </div>
          )}

          <div aria-live="polite">
            {!result ? (
              <div className="uc-result-empty">Fill in both boxes to see the answer</div>
            ) : result.error ? (
              <p className="dc-error">{result.error}</p>
            ) : (
              <>
                <div className="uc-result">
                  <p className="uc-result-unit">{mode === "sale" ? (result.tax ? "Final price with tax" : "Sale price") : mode === "off" ? "Discount" : "Original price"}</p>
                  <div className="uc-result-number" style={{ fontSize: "clamp(1.6rem, 7vw, 2.5rem)" }}>{big}</div>
                  <p className="uc-result-unit">{line}</p>
                  <CopyButton text={copy} />
                </div>
                <div className={`${stats.length === 3 ? "mt-grid-3" : "mt-row"} mt-4`}>
                  {stats.map(([label, value]) => (
                    <div key={label} className="mt-stat">
                      <div className="mt-stat-label">{label}</div>
                      <div className="mt-stat-value">{value}</div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          <p className="dc-note">
            <strong>Works with any currency.</strong> Type prices in rupees, dollars, pounds or anything else.
            {mode === "sale" && " Two discounts are applied one after the other, so 20% + 10% is 28% off, not 30%."}
          </p>
        </div>
      </section>

      <ToolSections
        benefits={[
          { icon: Tag, color: "#EA580C", title: "Three Ways to Calculate", desc: "Sale price, percent off, or the price before the discount." },
          { icon: Layers, color: "#0369A1", title: "Stacked Discounts and Tax", desc: "Add a second discount and sales tax, VAT or GST." },
          { icon: ShieldCheck, color: "#10B981", title: "Private", desc: "The maths runs in your browser. Nothing is uploaded." },
        ]}
        steps={seo.howItWorks}
        related={[
          ["/percentage-calculator", "Percentage Calculator"],
          ["/tip-calculator", "Tip Calculator"],
          ["/currency-converter", "Currency Converter"],
          ["/invoice-generator", "Invoice Generator"],
        ]}
        content={TOOL_CONTENT["discount-calculator"]}
        ctaTitle="Check another price"
        ctaText="Free, no signup, and it works for any currency."
      />
    </main>
  );
}
