"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRightLeft, RefreshCw, Globe, ShieldCheck } from "lucide-react";
import { ToolHero, ToolSections, CopyButton, Block } from "@/components/ToolSections";
import { TOOL_CONTENT } from "@/lib/toolContent";
import { CURRENCIES, PAIR_AMOUNTS, convertCurrency, formatMoney, ratesFreshness } from "@/lib/currencies";
import CurrencyPairExtras from "@/components/CurrencyPairExtras";
import { getCurrencyExtras } from "@/lib/currencyExtras";
import CurrencyGuide, { currencyGuideFaqs } from "@/components/CurrencyGuide";

const PAIRS = [
  ["/usd-to-pkr", "USD to PKR"],
  ["/sar-to-pkr", "SAR to PKR"],
  ["/aed-to-pkr", "AED to PKR"],
];

// "Popular conversions" on the main converter: every pair page, with descriptive anchors
const POPULAR = [
  ["/usd-to-pkr", "USD to PKR rate today"],
  ["/sar-to-pkr", "SAR to PKR rate today"],
  ["/aed-to-pkr", "AED to PKR rate today"],
  ["/gbp-to-pkr", "GBP to PKR (British pound)"],
  ["/eur-to-pkr", "EUR to PKR (euro)"],
  ["/qar-to-pkr", "QAR to PKR (Qatari riyal)"],
  ["/kwd-to-pkr", "KWD to PKR (Kuwaiti dinar)"],
  ["/omr-to-pkr", "OMR to PKR (Omani rial)"],
  ["/bhd-to-pkr", "BHD to PKR (Bahraini dinar)"],
  ["/cad-to-pkr", "CAD to PKR (Canadian dollar)"],
  ["/aud-to-pkr", "AUD to PKR (Australian dollar)"],
];

const dateTime = (ms) =>
  new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }).format(ms) + " UTC";

export default function CurrencyConverter({ seo, rates: data }) {
  const pair = Boolean(seo.fromCurrency);
  const [amount, setAmount] = useState("1");
  const [from, setFrom] = useState(seo.fromCurrency || "USD");
  const [to, setTo] = useState(seo.toCurrency || "PKR");
  const [stale, setStale] = useState(false);
  // Server HTML shows the exact date; "today" / "yesterday" is added in the browser,
  // where the real current time is known.
  const [fresh, setFresh] = useState(data ? ratesFreshness(data.updatedAt, Infinity) : "");

  useEffect(() => {
    setStale(Boolean(data) && Date.now() - data.updatedAt > 48 * 60 * 60 * 1000);
    if (data) setFresh(ratesFreshness(data.updatedAt));
  }, [data]);

  const rates = data?.rates;
  const value = amount.trim() === "" ? NaN : Number(amount);
  const result = rates ? convertCurrency(value, from, to, rates) : null;
  const unit = rates ? convertCurrency(1, from, to, rates) : null;

  const slug = seo.canonical.slice(1);
  const extras = rates ? getCurrencyExtras(slug, rates, dateTime(data.updatedAt)) : null;
  const baseContent = TOOL_CONTENT[slug];
  const guide = !pair && rates ? { updated: dateTime(data.updatedAt) } : null;
  const content = extras
    ? { ...baseContent, faqs: [...baseContent.faqs, ...extras.faqs] }
    : guide
      ? { ...baseContent, faqs: [...currencyGuideFaqs(rates, guide.updated), ...baseContent.faqs] }
      : baseContent;

  const select = (label, current, onChange) => (
    <label className="block min-w-0">
      <span className="uc-select-label">{label}</span>
      <select className="uc-select" value={current} onChange={(e) => onChange(e.target.value)}>
        {Object.keys(rates).map((code) => <option key={code} value={code}>{`${code} - ${CURRENCIES[code]}`}</option>)}
      </select>
    </label>
  );

  return (
    <main className="uc-page dc-page dc-currency">
      <ToolHero
        crumb={seo.breadcrumb || "Currency Converter"}
        title={pair ? seo.h1 : "Currency Converter:"}
        accent={pair ? "" : "USD, SAR, AED to PKR"}
        intro={seo.intro || "Convert US dollars, Saudi riyals, UAE dirhams, Pakistani rupees and more with daily reference rates."}
      />

      <section className="uc-section-main py-10 px-6">
        <div className="max-w-2xl mx-auto uc-tool-card">
          {!rates ? (
            <div className="dc-error" role="alert">
              <p>Exchange rates are not available right now. No conversion is shown, so that you never see a wrong rate. Please try again later.</p>
              <button type="button" className="dc-tab mt-3" onClick={() => window.location.reload()}>Try again</button>
            </div>
          ) : (
            <>
              <label className="block mb-5">
                <span className="uc-select-label">Amount</span>
                <input type="number" inputMode="decimal" min="0" step="any" className="dc-field" value={amount}
                  onChange={(e) => setAmount(e.target.value)} />
              </label>
              <div className="dc-swap-row">
                {select("From", from, setFrom)}
                <button type="button" className="uc-swap-btn" aria-label="Swap currencies"
                  onClick={() => { setFrom(to); setTo(from); }}>
                  <ArrowRightLeft className="w-5 h-5" />
                </button>
                {select("To", to, setTo)}
              </div>

              <div aria-live="polite">
                {result === null ? (
                  <p className="uc-result-empty">Enter an amount of 0 or more</p>
                ) : (
                  <div className="uc-result">
                    <div className="uc-result-number">{`${formatMoney(result)} ${to}`}</div>
                    <p className="uc-result-unit">{`${formatMoney(value)} ${from} = ${formatMoney(result)} ${to}`}</p>
                    {value !== 1 && <p className="uc-result-unit">{`1 ${from} = ${formatMoney(unit)} ${to}`}</p>}
                    <p className="dc-fresh">{fresh}</p>
                    <CopyButton text={`${formatMoney(value)} ${from} = ${formatMoney(result)} ${to}`} />
                  </div>
                )}
              </div>

              <p className="dc-note">
                {`Indicative rates only, last updated ${dateTime(data.updatedAt)}. `}
                {stale && "These rates are more than two days old, so please check a current source. "}
                Your bank or exchange company will quote a different rate.{" "}
                <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener" className="dc-link">
                  Rates By Exchange Rate API
                </a>
              </p>
            </>
          )}
        </div>
      </section>

      {!pair && (
        <section className="uc-section-main pb-10 px-6">
          <nav aria-label="Popular conversions" className="max-w-2xl mx-auto">
            <p className="dc-popular-title">Popular conversions</p>
            <div className="flex flex-wrap gap-2">
              {POPULAR.map(([href, label]) => (
                <Link key={href} href={href} className="dc-chip">{label}</Link>
              ))}
            </div>
          </nav>
        </section>
      )}

      {guide && <CurrencyGuide rates={rates} updated={guide.updated} />}

      <ToolSections
        benefits={[
          { icon: RefreshCw, color: "#0369A1", title: "Daily Rates", desc: "Reference rates with the last update time shown." },
          { icon: Globe, color: "#10B981", title: "Gulf and Major Currencies", desc: "PKR, SAR, AED, USD, GBP, EUR and more." },
          { icon: ShieldCheck, color: "#F59E0B", title: "No Made-Up Numbers", desc: "If rates cannot be loaded, the page says so." },
        ]}
        steps={seo.howItWorks}
        related={[
          ...(pair ? [["/currency-converter", "Currency Converter"]] : []),
          ...PAIRS.filter(([href]) => href !== seo.canonical),
          ["/dollar-rate-comparison", "Dollar Rate Comparison"],
          ["/unit-converter", "Unit Converter"],
        ]}
        content={content}
        afterFaq={extras && <CurrencyPairExtras data={extras} />}
        ctaTitle="Convert another amount"
        ctaText="Free, no signup. Check the final rate with your provider before you send money."
      >
        {extras?.intro && (
          <Block title={extras.introTitle}>
            <p>{extras.intro}</p>
          </Block>
        )}
        {pair && rates && (
          <Block title={`${seo.fromCurrency} to ${seo.toCurrency} conversion table`}>
            <div className="dc-table-wrap">
              <table className="dc-table">
                <thead>
                  <tr><th>{CURRENCIES[seo.fromCurrency]}</th><th>{CURRENCIES[seo.toCurrency]}</th></tr>
                </thead>
                <tbody>
                  {PAIR_AMOUNTS.map((n) => (
                    <tr key={n}>
                      <td>{`${formatMoney(n)} ${seo.fromCurrency}`}</td>
                      <td>{`${formatMoney(convertCurrency(n, seo.fromCurrency, seo.toCurrency, rates))} ${seo.toCurrency}`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs">Indicative values based on the rates shown above.</p>
          </Block>
        )}
      </ToolSections>
    </main>
  );
}
