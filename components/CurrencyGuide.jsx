// Guide shown under the main currency converter (not on the pair pages):
// how to use it, where the rates come from, and popular conversions to PKR.
// Every figure is worked out from the same rates the converter uses.
import Link from "next/link";
import { Block, Rich } from "@/components/ToolSections";
import { convertCurrency, formatMoney } from "@/lib/currencies";

const STEPS = [
  "Type the amount you want to change in the **Amount** box, for example 100.",
  "Choose the currency you have in **From**, such as USD, AED or SAR, and the one you want in **To**, such as PKR.",
  "Read the result straight away. The line under it shows the rate for one unit, so you can check any quote you are given.",
  "Press the swap button to convert the other way, or **Copy** to paste the result into a message or an invoice.",
];

// [code, name, page or null, what people use it for]
const POPULAR = [
  ["USD", "US dollar", "/usd-to-pkr", "freelance payments, online shopping and the everyday dollar to PKR rate"],
  ["AED", "UAE dirham", "/aed-to-pkr", "salaries and money sent home from Dubai and Abu Dhabi"],
  ["SAR", "Saudi riyal", "/sar-to-pkr", "remittances from Saudi Arabia and Umrah budgets"],
  ["GBP", "British pound", "/gbp-to-pkr", "money from the UK and UK university fees"],
  ["EUR", "euro", "/eur-to-pkr", "payments from Europe and Schengen visa fees"],
  ["QAR", "Qatari riyal", "/qar-to-pkr", "salaries sent home from Qatar"],
  ["KWD", "Kuwaiti dinar", "/kwd-to-pkr", "salaries and savings from Kuwait"],
  ["OMR", "Omani rial", "/omr-to-pkr", "money sent from Muscat and the rest of Oman"],
  ["BHD", "Bahraini dinar", "/bhd-to-pkr", "remittances from Bahrain"],
  ["CAD", "Canadian dollar", "/cad-to-pkr", "study costs and family support from Canada"],
  ["AUD", "Australian dollar", "/aud-to-pkr", "student budgets and transfers from Australia"],
];

export default function CurrencyGuide({ rates, updated }) {
  const toPkr = (code) => formatMoney(convertCurrency(1, code, "PKR", rates));

  return (
    <section className="uc-section-main pb-12 px-6">
      <div className="max-w-3xl mx-auto space-y-8 text-sm leading-7 text-gray-500">
        <Block title="How to use the currency converter">
          <ol className="list-decimal pl-5 space-y-1">
            {STEPS.map((s) => <li key={s}><Rich text={s} /></li>)}
          </ol>
        </Block>

        <Block title="Where do the exchange rates come from?">
          <p className="mb-3">
            The rates come from the open access feed of{" "}
            <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener" className="dc-link">ExchangeRate-API</a>,
            which publishes reference rates for each currency against the US dollar. The provider refreshes the feed once a
            day, and our server checks it again every few hours. Every other pair, such as AED to PKR, is worked out through
            the dollar.
          </p>
          <p className="mb-3">
            These are not the buying and selling rates of a bank or exchange company in Pakistan, and not the State Bank of
            Pakistan interbank rate. Use them to estimate, then confirm the final amount with whoever sends or changes your
            money. If the feed cannot be reached, the converter says so instead of showing an old or guessed number.
          </p>
          <p className="text-xs font-semibold">{`Last updated: ${updated}`}</p>
        </Block>

        <Block title="Popular currency conversions">
          <p className="mb-3">
            These are the conversions people in Pakistan check most. The figures use the same currency exchange rates as the
            converter above, so they change when the rates are updated.
          </p>
          <ul className="space-y-2">
            {POPULAR.filter(([code]) => rates[code]).map(([code, name, href, use]) => (
              <li key={code}>
                {href
                  ? <Link href={href} className="dc-link font-semibold">{`${code} to PKR`}</Link>
                  : <strong>{`${code} to PKR`}</strong>}
                {`: 1 ${name} = Rs ${toPkr(code)}. Used for ${use}.`}
              </li>
            ))}
          </ul>
          <p className="mt-3">
            Paid in dollars through Payoneer, Wise or a bank? The{" "}
            <Link href="/dollar-rate-comparison" className="dc-link">dollar rate comparison</Link> shows how many rupees
            reach you after fees.
          </p>
        </Block>
      </div>
    </section>
  );
}

// Extra questions for the main converter page. They are added to the visible FAQ
// list, so the FAQPage schema built from that list matches the page exactly.
export function currencyGuideFaqs(rates, updated) {
  return [
    {
      q: "How do I convert currency online for free?",
      a: "Enter an amount in the currency converter at the top of this page, choose the From and To currencies, and the result appears at once. It is free, needs no signup and works on phones and computers.",
    },
    {
      q: "How often are the rates updated?",
      a: `The provider updates its exchange rates once a day, and this page checks for new rates every few hours. The last update was ${updated}.`,
    },
    {
      q: "What is the dollar to PKR rate today?",
      a: `At the latest daily reference rate, 1 US dollar is about Rs ${formatMoney(convertCurrency(1, "USD", "PKR", rates))} (last updated ${updated}). Banks and exchange companies quote their own buying and selling rates, so check theirs before you exchange.`,
    },
    {
      q: "Can I convert AED and SAR to PKR here?",
      a: "Yes. Choose AED or SAR in From and PKR in To. The AED to PKR and SAR to PKR pages also have ready tables for common amounts.",
    },
  ];
}
