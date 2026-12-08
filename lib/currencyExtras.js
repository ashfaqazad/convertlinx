// Extra rate sections and FAQs for the currency pair pages, keyed by slug.
// To add a pair, add one entry here. Every figure is worked out from the live rates.
import { convertCurrency, formatMoney } from "./currencies";

const LINKS = [
  ["/aed-to-pkr", "UAE dirham to rupee (AED to PKR)"],
  ["/sar-to-pkr", "Saudi riyal to rupee (SAR to PKR)"],
  ["/usd-to-pkr", "US dollar to rupee (USD to PKR)"],
  ["/gbp-to-pkr", "British pound to rupee (GBP to PKR)"],
  ["/eur-to-pkr", "Euro to rupee (EUR to PKR)"],
  ["/qar-to-pkr", "Qatari riyal to rupee (QAR to PKR)"],
  ["/kwd-to-pkr", "Kuwaiti dinar to rupee (KWD to PKR)"],
  ["/omr-to-pkr", "Omani rial to rupee (OMR to PKR)"],
  ["/cad-to-pkr", "Canadian dollar to rupee (CAD to PKR)"],
  ["/aud-to-pkr", "Australian dollar to rupee (AUD to PKR)"],
  ["/bhd-to-pkr", "Bahraini dinar to rupee (BHD to PKR)"],
  ["/currency-converter", "Free currency converter"],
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
    introTitle: 'AED to PKR for UAE salaries and remittances',
    intro: "Many Pakistanis working in Dubai, Abu Dhabi and Sharjah are paid in dirhams and send part of each salary home. Use this page to see roughly how many rupees a transfer is worth before you visit an exchange house. Like all currency exchange rates in Pakistan, the dirham rate you are offered includes the provider's own margin, so compare the final rupee amount.",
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
    introTitle: 'SAR to PKR for remittances and Umrah budgets',
    intro: 'Saudi Arabia is one of the biggest sources of money sent home to Pakistan, mostly as monthly salaries in riyals. This page helps families check what a transfer is worth in rupees, and helps pilgrims budget for Umrah. Currency exchange rates in Pakistan differ between banks and exchange companies, so treat the figures here as a reference.',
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
    introTitle: 'USD to PKR for freelancers and online payments',
    intro: 'Freelancers, remote workers and online sellers in Pakistan are often paid in US dollars. Use this page to estimate a payment in rupees before you accept a project or withdraw your balance. Currency exchange rates in Pakistan vary between banks, exchange companies and payment apps, so the rate you get may be a little different from the reference rate here.',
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

  "gbp-to-pkr": {
    code: "GBP",
    amounts: [1, 5, 10, 50, 100, 200, 500, 1000, 2000, 5000, 10000],
    reverseAmounts: [1000, 10000, 50000, 100000],
    todayTitle: "GBP to PKR Today Rate",
    tableTitle: "British pounds in Pakistani rupees: quick reference",
    tableIntro: "Pound amounts people often send home or pay for UK fees, worked out from the latest rate.",
    paras: ({ one, date }) => [
      `One British pound is **Rs ${one}** at the latest daily rate, last updated on ${date}.`,
      "Use this pound to rupee figure to plan a transfer from the UK. The rate your bank or remittance app offers will include its own margin.",
    ],
    faqs: ({ one, to, date }) => [
      { q: "What is the GBP to PKR rate today?", a: `The latest reference rate is Rs ${one} for one British pound, last updated on ${date}.` },
      { q: "How much is 500 pounds in Pakistani rupees?", a: `500 British pounds is about Rs ${to(500)} before any transfer fee or margin.` },
      { q: "How often is the pound rate on this page updated?", a: "The data provider publishes new rates once a day. This page checks for them every few hours and shows the time of the last update." },
    ],
  },

  "eur-to-pkr": {
    code: "EUR",
    amounts: [1, 5, 10, 50, 100, 200, 500, 1000, 2000, 5000, 10000],
    reverseAmounts: [1000, 10000, 50000, 100000],
    todayTitle: "EUR to PKR Today Rate",
    tableTitle: "Euros in Pakistani rupees: quick reference",
    tableIntro: "Common euro amounts for transfers, visa budgets and student costs, worked out from the latest rate.",
    paras: ({ one, date }) => [
      `One euro is **Rs ${one}** at the latest daily rate, last updated on ${date}.`,
      "Treat this euro rate in Pakistan as a guide. Banks, exchange companies and visa centres apply their own rate on the day you pay.",
    ],
    faqs: ({ one, to, date }) => [
      { q: "What is the euro to PKR rate today?", a: `One euro is about Rs ${one} at the latest reference rate, last updated on ${date}.` },
      { q: "How much is 1,000 euro in Pakistani rupees?", a: `1,000 euros is about Rs ${to(1000)} before any bank charges.` },
      { q: "When was this euro rate last refreshed?", a: `The provider updates once a day. The figures on this page come from the update of ${date}.` },
    ],
  },

  "qar-to-pkr": {
    code: "QAR",
    amounts: [1, 5, 10, 50, 100, 500, 1000, 1500, 2000, 3000, 5000, 10000],
    reverseAmounts: [1000, 10000, 50000, 100000],
    todayTitle: "QAR to PKR Today Rate",
    tableTitle: "Qatari riyals in Pakistani rupees: quick reference",
    tableIntro: "Common salary and remittance amounts from Qatar, worked out from the latest rate.",
    paras: ({ one, date }) => [
      `One Qatari riyal is **Rs ${one}** at the latest daily rate, last updated on ${date}.`,
      "Use this Qatar riyal rate in Pakistan to estimate a transfer. Exchange houses in Qatar quote their own rate and fee.",
    ],
    faqs: ({ one, to, date }) => [
      { q: "What is the QAR to PKR rate today?", a: `The latest reference rate is Rs ${one} for one Qatari riyal, last updated on ${date}.` },
      { q: "How much is 3,000 Qatari riyals in Pakistani rupees?", a: `3,000 Qatari riyals is about Rs ${to(3000)} before any transfer fee.` },
      { q: "How often does the Qatari riyal rate here change?", a: "The provider publishes a new rate once a day, and the update time is shown on this page." },
    ],
  },

  "kwd-to-pkr": {
    code: "KWD",
    amounts: [1, 5, 10, 50, 100, 150, 200, 250, 500, 1000],
    reverseAmounts: [10000, 50000, 100000, 500000],
    todayTitle: "KWD to PKR Today Rate",
    tableTitle: "Kuwaiti dinars in Pakistani rupees: quick reference",
    tableIntro: "Common salary and transfer amounts from Kuwait, worked out from the latest rate.",
    paras: ({ one, date }) => [
      `One Kuwaiti dinar is **Rs ${one}** at the latest daily rate, last updated on ${date}.`,
      "Because the dinar has a high value, check the final rupee amount with your exchange company before you send money.",
    ],
    faqs: ({ one, to, date }) => [
      { q: "What is the KWD to PKR rate today?", a: `One Kuwaiti dinar is about Rs ${one} at the latest reference rate, last updated on ${date}.` },
      { q: "How much is 100 Kuwaiti dinar in Pakistani rupees?", a: `100 Kuwaiti dinars is about Rs ${to(100)} before any fee.` },
      { q: "How fresh is the dinar rate shown here?", a: `It comes from the provider's daily update of ${date}. New rates are published once a day.` },
    ],
  },

  "omr-to-pkr": {
    code: "OMR",
    amounts: [1, 5, 10, 50, 100, 150, 200, 300, 500, 1000],
    reverseAmounts: [10000, 50000, 100000, 500000],
    todayTitle: "OMR to PKR Today Rate",
    tableTitle: "Omani rials in Pakistani rupees: quick reference",
    tableIntro: "Common salary and remittance amounts from Oman, worked out from the latest rate.",
    paras: ({ one, date }) => [
      `One Omani rial is **Rs ${one}** at the latest daily rate, last updated on ${date}.`,
      "Use this Oman rial rate in Pakistan as a guide. Banks and exchange houses in Oman add their own margin and fees.",
    ],
    faqs: ({ one, to, date }) => [
      { q: "What is the OMR to PKR rate today?", a: `The latest reference rate is Rs ${one} for one Omani rial, last updated on ${date}.` },
      { q: "How much is 200 Omani rial in Pakistani rupees?", a: `200 Omani rials is about Rs ${to(200)} before any transfer fee.` },
      { q: "How often is the Omani rial rate updated?", a: "Once a day by the data provider. The time of the last update is printed on this page." },
    ],
  },

  "cad-to-pkr": {
    code: "CAD",
    amounts: [1, 5, 10, 50, 100, 500, 1000, 2000, 5000, 10000, 20000],
    reverseAmounts: [1000, 10000, 50000, 100000],
    todayTitle: "CAD to PKR Today Rate",
    tableTitle: "Canadian dollars in Pakistani rupees: quick reference",
    tableIntro: "Common study, family support and transfer amounts, worked out from the latest rate.",
    paras: ({ one, date }) => [
      `One Canadian dollar is **Rs ${one}** at the latest daily rate, last updated on ${date}.`,
      "Use this Canada dollar rate in Pakistan for planning. Your bank will convert at its own rate and may add a fee.",
    ],
    faqs: ({ one, to, date }) => [
      { q: "What is the CAD to PKR rate today?", a: `One Canadian dollar is about Rs ${one} at the latest reference rate, last updated on ${date}.` },
      { q: "How much is 10,000 Canadian dollars in Pakistani rupees?", a: `10,000 Canadian dollars is about Rs ${to(10000)} before bank charges.` },
      { q: "How often is the Canadian dollar rate updated here?", a: "The provider publishes new rates once a day, and this page shows when the last update was." },
    ],
  },

  "aud-to-pkr": {
    code: "AUD",
    amounts: [1, 5, 10, 50, 100, 500, 1000, 2000, 5000, 10000, 20000],
    reverseAmounts: [1000, 10000, 50000, 100000],
    todayTitle: "AUD to PKR Today Rate",
    tableTitle: "Australian dollars in Pakistani rupees: quick reference",
    tableIntro: "Common tuition, rent and transfer amounts, worked out from the latest rate.",
    paras: ({ one, date }) => [
      `One Australian dollar is **Rs ${one}** at the latest daily rate, last updated on ${date}.`,
      "Use this Australia dollar rate in Pakistan as an estimate. Banks and transfer services apply their own rate and fees.",
    ],
    faqs: ({ one, to, date }) => [
      { q: "What is the AUD to PKR rate today?", a: `The latest reference rate is Rs ${one} for one Australian dollar, last updated on ${date}.` },
      { q: "How much is 1,000 Australian dollars in Pakistani rupees?", a: `1,000 Australian dollars is about Rs ${to(1000)} before any fee.` },
      { q: "When is the Australian dollar rate refreshed?", a: "The data provider updates once a day. The update time is shown on this page." },
    ],
  },

  "bhd-to-pkr": {
    code: "BHD",
    amounts: [1, 5, 10, 50, 100, 150, 200, 300, 500, 1000],
    reverseAmounts: [10000, 50000, 100000, 500000],
    todayTitle: "BHD to PKR Today Rate",
    tableTitle: "Bahraini dinars in Pakistani rupees: quick reference",
    tableIntro: "Common salary and remittance amounts from Bahrain, worked out from the latest rate.",
    paras: ({ one, date }) => [
      `One Bahraini dinar is **Rs ${one}** at the latest daily rate, last updated on ${date}.`,
      "Use this Bahrain dinar rate in Pakistan to plan a transfer. Exchange houses quote their own rate and fee.",
    ],
    faqs: ({ one, to, date }) => [
      { q: "What is the BHD to PKR rate today?", a: `One Bahraini dinar is about Rs ${one} at the latest reference rate, last updated on ${date}.` },
      { q: "How much is 300 Bahraini dinar in Pakistani rupees?", a: `300 Bahraini dinars is about Rs ${to(300)} before any transfer fee.` },
      { q: "How often is the Bahraini dinar rate updated?", a: "Once a day by the data provider, and this page shows the time of the last update." },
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
    introTitle: pair.introTitle || null,
    intro: pair.intro || null,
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
