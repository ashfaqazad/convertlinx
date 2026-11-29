// Extra rate sections and FAQs for the currency pair pages, keyed by slug.
// To add a pair, add one entry here. Every figure is worked out from the live rates.
import { convertCurrency, formatMoney } from "./currencies";

const LINKS = [
  ["/aed-to-pkr", "UAE dirham to rupee (AED to PKR)"],
  ["/sar-to-pkr", "Saudi riyal to rupee (SAR to PKR)"],
  ["/usd-to-pkr", "US dollar to rupee (USD to PKR)"],
  ["/currency-converter", "All currencies converter"],
  ["/blog/usd-sar-aed-to-pkr-currency-guide", "Guide to USD, SAR and AED rates"],
];

const bankFaq = {
  q: "Why are the open market and bank rates different?",
  a: "The interbank rate applies to dealings between banks. Exchange companies quote the open market rate to the public, with their own buying and selling margin, so the two rarely match.",
};

const sendFaq = (place) => ({
  q: `What is the best way to send money from ${place} to Pakistan?`,
  a: "Use a bank or a licensed exchange or remittance company, and compare the rupees the receiver will get after fees. Avoid hundi and hawala, which are illegal.",
});

const PAIRS = {
  "aed-to-pkr": {
    code: "AED",
    amounts: [1, 10, 50, 100, 500, 1000, 5000, 7600, 10000, 12000, 30000, 65000],
    reverseAmounts: [1000, 5000, 10000, 50000],
    todayTitle: "AED to PKR Today Rate",
    tableTitle: "AED convert to PKR: popular dirham amounts",
    tableIntro: "UAE to Pakistan currency values for common salary, shopping and remittance amounts.",
    paras: ({ one, date }) => [
      `One UAE dirham to PKR is **Rs ${one}** at the latest daily rate. This 1 AED to PKR today rate was last updated on ${date}.`,
      "Use it to check the UAE dirham price in Pakistan, or to turn AED into Pakistani rupees before you send money. Treat this dirham to PKR exchange rate as a guide: the dirham to Pakistani rupee rate you are offered today may differ.",
    ],
    faqs: ({ one, to, date }) => [
      { q: "1 AED is how many Pakistani rupees?", a: `1 AED is about Rs ${one} at the latest daily reference rate. Exchange houses set their own rate, so the amount you receive can differ.` },
      { q: "How much is 10,000 dirham in Pakistani rupees?", a: `10,000 dirham is about Rs ${to(10000)} before any transfer fee. Check the receivable amount with your provider.` },
      { q: "What is the AED to PKR rate today?", a: `The latest reference rate is Rs ${one} for one dirham, last updated on ${date}.` },
      sendFaq("the UAE"),
      bankFaq,
      { q: "What is the UAE currency, and how do I change it to PKR?", a: "The UAE currency is the dirham, written AED. Enter the amount in the converter above, or use the table for common amounts." },
      { q: "How much is 65,000 AED in PKR?", a: `65,000 AED is about Rs ${to(65000)} at the latest reference rate. For a large transfer, compare quotes first, as a small rate difference adds up.` },
    ],
  },

  "sar-to-pkr": {
    code: "SAR",
    amounts: [1, 10, 100, 200, 250, 500, 1000, 1250, 5000, 9600, 10000, 11000, 14000, 16000, 30000, 68000, 100000],
    reverseAmounts: [1000, 5000, 10000, 50000],
    todayTitle: "SAR to PKR Today Rate",
    tableTitle: "Saudi riyal to Pakistani rupees: popular amounts",
    tableIntro: "Convert riyal to Pakistani rupees for common salary, Umrah and remittance amounts.",
    paras: ({ one, date }) => [
      `1 Saudi riyal in Pakistani rupees is **Rs ${one}** at the latest daily rate, last updated on ${date}.`,
      "Use this Saudi riyal rate in Pakistan as a guide before sending money home. Banks and remittance services quote their own SAR to PKR rate, and some add a fee.",
    ],
    faqs: ({ one, to, date }) => [
      { q: "1 Saudi riyal is how many Pakistani rupees?", a: `1 SAR is about Rs ${one} at the latest daily reference rate. The rate offered to you can differ.` },
      { q: "How much is 5,000 SAR in Pakistani rupees?", a: `5,000 Saudi riyals is about Rs ${to(5000)} before any transfer fee.` },
      { q: "How much is 1 lakh Saudi riyal in Pakistani rupees?", a: `1 lakh (100,000) riyals is about Rs ${to(100000)}. For an amount this large, compare quotes from more than one provider.` },
      { q: "What is the SAR to PKR rate today?", a: `The latest reference rate is Rs ${one} for one riyal, last updated on ${date}.` },
      sendFaq("Saudi Arabia"),
      { q: "How often is this SAR to PKR rate updated?", a: "The data provider updates once a day, and this page shows the time of the last update." },
      bankFaq,
    ],
  },

  "usd-to-pkr": {
    code: "USD",
    amounts: [1, 10, 14, 27, 50, 100, 405, 500, 1000, 1100, 1208, 5000, 10000],
    reverseAmounts: [1000, 5000, 10000, 50000],
    todayTitle: "USD to PKR Today Rate",
    tableTitle: "Dollars in Pakistani rupees: popular amounts",
    tableIntro: "Common freelance payment, subscription and invoice amounts in rupees.",
    paras: ({ one, date }) => [
      `1 US dollar in Pakistani rupees is **Rs ${one}** at the latest daily rate, last updated on ${date}.`,
      "Use this dollar rate in Pakistan for estimates. Your bank or payment platform may convert at a different rate and deduct a fee.",
    ],
    faqs: ({ one, to, date }) => [
      { q: "1 US dollar is how many Pakistani rupees?", a: `1 USD is about Rs ${one} at the latest daily reference rate.` },
      { q: "How much is 100 dollars in Pakistani rupees?", a: `100 US dollars is about Rs ${to(100)} before any bank or platform charges.` },
      { q: "What is the USD to PKR rate today?", a: `The latest reference rate is Rs ${one} for one dollar, last updated on ${date}.` },
      { q: "What is the best way to receive dollars in Pakistan?", a: "Use a bank or a licensed payment channel, and compare the final rupee amount after the conversion rate and fees." },
      bankFaq,
    ],
  },
};

// Returns everything the pair sections need, or null if there is no entry or no rates
export function getCurrencyExtras(slug, rates, date) {
  const pair = PAIRS[slug];
  if (!pair || !rates?.[pair.code] || !rates.PKR) return null;

  const to = (n) => formatMoney(convertCurrency(n, pair.code, "PKR", rates));
  const from = (n) => formatMoney(convertCurrency(n, "PKR", pair.code, rates));
  const facts = { one: to(1), date, to };

  return {
    code: pair.code,
    todayTitle: pair.todayTitle,
    date,
    paras: pair.paras(facts),
    tableTitle: pair.tableTitle,
    tableIntro: pair.tableIntro,
    rows: pair.amounts.map((n) => [`${formatMoney(n)} ${pair.code}`, `${to(n)} PKR`]),
    reverseRows: pair.reverseAmounts.map((n) => [`${formatMoney(n)} PKR`, `${from(n)} ${pair.code}`]),
    faqs: pair.faqs(facts),
    links: LINKS.filter(([href]) => href !== `/${slug}`),
  };
}
