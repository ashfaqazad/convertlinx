// Page copy for the date, currency and calculator tools, keyed by slug.
// Links inside paragraphs and list items are written as [anchor text](/path).
// FAQ answers stay plain text because they are also used in the FAQ schema.

const todayIslamicDate = {
  sections: [
    {
      title: "Today's Islamic date, in English, Urdu and Arabic",
      paras: [
        "This page answers one question quickly: what is the **today Islamic date**? The card at the top shows the Hijri day, month and year, the matching Gregorian date with its weekday, and the same Hijri date written in Urdu and Arabic. Nothing needs to be typed, and the date follows your phone or computer.",
        "If you need a different day, such as a birthday, a nikah date or a deadline printed on a form, open the [Hijri date converter](/hijri-date-converter) and convert it in either direction. To find out how old someone is in years, months and days, there is also an [age calculator](/age-calculator).",
      ],
    },
    {
      title: "When does the Islamic date change?",
      paras: [
        "In the Islamic calendar a new day begins at sunset, so the night comes before the daytime that shares its date. That is why the first Tarawih prayers are held on the evening before the first fast. This page changes its date at midnight on your device, so after Maghrib the religious date may already be one day ahead of the card.",
      ],
    },
    {
      title: "Why Pakistan and Saudi Arabia can show different dates",
      paras: [
        "The calculation here uses Umm al-Qura, the civil calendar of Saudi Arabia, which is worked out in advance. Pakistan starts each month after the crescent is sighted and the Central Ruet-e-Hilal Committee announces it. The two often differ by a day. The -1 and +1 buttons let you match the date announced where you live, and the announcement should always come first for fasting and Eid.",
      ],
    },
    {
      title: "Important days in the Islamic year",
      paras: [
        "These dates are fixed in the Hijri calendar, while their Gregorian dates move every year. To see when one falls, choose Hijri to Gregorian in the [Islamic date converter](/hijri-date-converter).",
      ],
      list: [
        "1 Muharram: start of the Islamic new year",
        "10 Muharram: Ashura",
        "12 Rabi al-Awwal: widely marked as the Prophet's birth date",
        "1 Ramadan: beginning of the month of fasting",
        "1 Shawwal: Eid al-Fitr",
        "9 Dhu al-Hijjah: Day of Arafah",
        "10 Dhu al-Hijjah: Eid al-Adha",
      ],
    },
    {
      title: "Sharing today's date",
      paras: [
        "Press Copy to paste the date into a message or caption. You can also send it through a ready-made chat link with the [WhatsApp link generator](/whatsapp-link-generator), put it on a printable notice with [Text to PDF](/text-to-pdf), or add it to a greeting picture with [Add Watermark](/add-watermark).",
      ],
    },
  ],
  uses: [
    "Writing the Islamic date on a letter or application",
    "Planning Ramadan, Eid and Hajj related leave",
    "Preparing masjid notice boards and school diaries",
    "Adding both dates to invitations",
    "Checking the date before posting a greeting",
    "Learning Islamic month names in Urdu and Arabic",
  ],
  who: [
    "Students and teachers filling diaries and registers",
    "Office staff dating bilingual documents",
    "Families planning religious occasions",
    "Designers preparing Islamic calendars and posts",
    "Overseas Muslims comparing local and Saudi dates",
    "Anyone who wants the date without installing an app",
  ],
  features: [
    "Hijri and Gregorian date together",
    "Urdu and Arabic month names",
    "One day moon sighting adjustment",
    "Copy in one click",
    "Updates with your device date",
    "No signup required",
  ],
  faqs: [
    { q: "What is the Islamic date today?", a: "The card at the top of this page shows today's Hijri date with the matching Gregorian date, worked out from your device's date using the Umm al-Qura calendar." },
    { q: "Why is the date in Pakistan sometimes different?", a: "Pakistan begins each Islamic month after local moon sighting, while Umm al-Qura is calculated in advance for Saudi Arabia. Use the -1 or +1 buttons to match the announced date." },
    { q: "When does a new Islamic day start?", a: "A new Islamic day begins at sunset. This page changes the date at midnight, so after Maghrib you may already be in the next Islamic day." },
    { q: "How many months are in the Islamic calendar?", a: "There are twelve: Muharram, Safar, Rabi al-Awwal, Rabi al-Thani, Jumada al-Awwal, Jumada al-Thani, Rajab, Shaban, Ramadan, Shawwal, Dhu al-Qadah and Dhu al-Hijjah." },
    { q: "Which are the four sacred months?", a: "Muharram, Rajab, Dhu al-Qadah and Dhu al-Hijjah." },
    { q: "How many days are in a Hijri year?", a: "A Hijri year has 354 or 355 days, about 11 days fewer than a Gregorian year. Each month has 29 or 30 days." },
    { q: "What does AH mean?", a: "AH stands for Anno Hegirae, the year counted from the Hijrah, the Prophet's migration from Makkah to Madinah in 622 CE." },
    { q: "Can I use this date for official documents?", a: "Treat it as a guide. For legal or religious matters, confirm the date with the authority responsible in your country." },
    { q: "Does the page work on mobile?", a: "Yes. It works in current browsers on phones, tablets and computers, with no app or account." },
  ],
};

const hijriDateConverter = {
  sections: [
    {
      title: "Free Islamic date converter",
      paras: [
        "Use this **Islamic date converter** when a form, certificate or invitation needs both calendars. It works as a **Hijri to Gregorian converter** and in the other direction too, showing the weekday and the Urdu form of the Hijri date. If you only want today's date, see the [today Islamic date](/today-islamic-date) page.",
      ],
    },
    {
      title: "How to convert Gregorian to Hijri",
      paras: [
        "Keep Gregorian to Hijri selected and pick a date from the calendar field. The result appears straight away. For example, you can enter a date of birth to find its Islamic equivalent, or enter a planned wedding date to see which Hijri month it falls in. To get your age in years, months and days instead, use the [age calculator](/age-calculator).",
      ],
    },
    {
      title: "How to convert Hijri to Gregorian",
      paras: [
        "Switch to Hijri to Gregorian, type the day, choose the month by its English or Urdu name and enter the year. Months have 29 or 30 days, so the converter tells you when a 30th did not exist in that particular month instead of quietly moving to the next one.",
      ],
    },
    {
      title: "How the Hijri calendar works",
      paras: [
        "The Hijri calendar is lunar. It counts from the Prophet's migration to Madinah in 622 CE and was adopted as the official reckoning during the caliphate of Umar. It has twelve months of 29 or 30 days. Because the lunar year is shorter than the solar year, Ramadan and both Eids come about eleven days earlier each Gregorian year and gradually pass through every season.",
      ],
    },
    {
      title: "Accuracy and moon sighting",
      paras: [
        "Results follow the Umm al-Qura calendar. Countries that rely on moon sighting can be a day ahead or behind it, and the difference is not the same in every month. Use the adjustment buttons only after checking what was actually announced for that month. A calculated date is useful for planning, but it is not a moon sighting announcement.",
      ],
    },
    {
      title: "Working with dates on documents",
      paras: [
        "If the date you need is on a scanned certificate, [Urdu OCR](/urdu-ocr) or [Arabic OCR](/arabic-ocr) can pull the text out for you to check. When you prepare a bilingual letter, save it with [Text to PDF](/text-to-pdf) and sign it using the [Signature Maker](/signature-maker). For other kinds of conversion, such as length or weight, use the [unit converter](/unit-converter), and keep invitation wording short with the [word counter](/word-counter).",
      ],
    },
  ],
  uses: [
    "Finding the Hijri date of birth for a form",
    "Reading a Hijri date on an old family record",
    "Putting both dates on a wedding card",
    "Estimating when Ramadan or Eid will fall",
    "Matching visa or contract dates written in Hijri",
    "Preparing school and office calendars",
  ],
  who: [
    "Pilgrims planning Hajj and Umrah dates",
    "Workers dealing with Saudi or Gulf paperwork",
    "Students and researchers reading historical dates",
    "Families recording births and marriages",
    "Event planners and card designers",
    "Anyone who uses both calendars",
  ],
  features: [
    "Conversion in both directions",
    "Weekday shown with the result",
    "Urdu month names",
    "Clear message for dates that do not exist",
    "One day adjustment",
    "Copy button, no signup",
  ],
  faqs: [
    { q: "How do I convert a Hijri date to Gregorian?", a: "Choose Hijri to Gregorian, enter the day, month and year, and the matching Gregorian date and weekday appear instantly." },
    { q: "How do I find my Islamic date of birth?", a: "Choose Gregorian to Hijri and pick your date of birth. If you were born after sunset, the Islamic date may be the following day." },
    { q: "Which Islamic calendar does this converter use?", a: "It uses Umm al-Qura, the civil calendar of Saudi Arabia, through your browser's built-in calendar support." },
    { q: "Can the result be wrong by a day?", a: "It can differ by a day from the date announced in your country, because many countries start months by moon sighting." },
    { q: "Why does it say my Hijri date does not exist?", a: "Hijri months have 29 or 30 days. If you enter the 30th of a month that had 29 days in that year, there is no such date." },
    { q: "Which years are supported?", a: "Gregorian dates from 1938 to 2076 and Hijri years from 1357 to 1499 AH." },
    { q: "Is Arabic date the same as Islamic date?", a: "People often say Arabic date or chand ki tareekh when they mean the Hijri date. This converter gives that Hijri date." },
    { q: "Why is the Hijri year shorter?", a: "It follows twelve cycles of the moon, which total 354 or 355 days, while the Gregorian year follows the sun." },
    { q: "Are the dates I enter saved?", a: "No. The conversion runs in your browser and the dates you enter are not sent to our server." },
  ],
};

const currencyConverter = {
  sections: [
    {
      title: "Free online currency converter",
      paras: [
        "This **currency converter** gives a quick estimate for budgeting, invoices, online shopping and money sent home from abroad. Type an amount, choose two currencies and read the result. The last update time is printed under the result so you know how fresh the figure is.",
        "The most used pages from Pakistan are [USD to PKR](/usd-to-pkr), [SAR to PKR](/sar-to-pkr) and [AED to PKR](/aed-to-pkr), each with a ready conversion table.",
      ],
    },
    {
      title: "Which currencies are included",
      paras: [
        "You can convert between the Pakistani rupee, US dollar, Saudi riyal, UAE dirham, euro, British pound, Indian rupee, Bangladeshi taka, Qatari riyal, Kuwaiti dinar, Omani rial, Bahraini dinar, Canadian and Australian dollars, Chinese yuan, Japanese yen, Swiss franc, Turkish lira, Malaysian ringgit and Singapore dollar.",
      ],
    },
    {
      title: "Why your actual rate differs",
      paras: [
        "A reference rate is a guide, not an offer. When you exchange cash or send money, the provider usually applies its own buying or selling rate and may charge a fee as well. Card payments can add a foreign transaction charge. Compare the final amount the receiver gets, not only the headline rate. To see what a fee or margin of a few percent costs you, use the [percentage calculator](/percentage-calculator).",
      ],
    },
    {
      title: "Estimating an invoice or a purchase",
      paras: [
        "Freelancers can convert a quote before sending it, then save the invoice with [Text to PDF](/text-to-pdf) and sign it with the [Signature Maker](/signature-maker). If a price is only shown on a receipt photo, [Image to Text](/image-to-text) can read the figures for you to check. When the order also involves weight or size, the [unit converter](/unit-converter) handles kilograms, pounds, inches and centimetres.",
      ],
    },
  ],
  uses: [
    "Estimating rupees from a remittance",
    "Pricing freelance work in dollars",
    "Budgeting for Umrah or travel",
    "Checking the cost of an overseas order",
    "Comparing tuition or visa fees",
    "Preparing rough business quotations",
  ],
  who: [
    "Families receiving money from the Gulf",
    "Freelancers paid by international clients",
    "Students planning study abroad costs",
    "Small importers and online sellers",
    "Travellers and pilgrims",
    "Anyone comparing prices in two currencies",
  ],
  features: [
    "Twenty currencies",
    "Swap in one click",
    "Rates updated daily by the provider",
    "Last update time shown",
    "Copy the result",
    "No signup required",
  ],
  faqs: [
    { q: "Where do the exchange rates come from?", a: "Rates come from Exchange Rate API. The provider updates them once a day, and this page shows when they were last updated." },
    { q: "Are these the rates I will get at a bank or exchange company?", a: "No. They are indicative reference rates. Banks, exchange companies and remittance services set their own rates and fees." },
    { q: "Is the currency converter live?", a: "It is not a tick by tick trading feed. Rates refresh daily, which suits estimates and planning but not trading." },
    { q: "How is a conversion calculated?", a: "The amount is converted through the US dollar using the published rate for each of the two currencies." },
    { q: "Why does the rate change?", a: "Floating currencies move with supply and demand, trade, interest rates and economic news. Pegged currencies are held at a fixed rate by their central bank." },
    { q: "What is the difference between buying and selling rates?", a: "A dealer buys a currency from you at one rate and sells it to you at another. The gap is part of how the dealer earns." },
    { q: "Can I use these rates for accounting or contracts?", a: "No. Use the rate required by your bank, contract or tax authority. This tool is for estimates." },
    { q: "What happens if rates cannot be loaded?", a: "The page shows an error message. It does not fill in a guessed or old hardcoded number." },
    { q: "Is it free?", a: "Yes. The converter is free and needs no signup." },
  ],
};

const usdToPkr = {
  sections: [
    {
      title: "Converting dollar earnings to rupees",
      paras: [
        "Freelancers and exporters paid in dollars rarely receive exactly the reference rate. A payment platform or bank may apply its own conversion rate, take a service fee, or both. Before you invoice, estimate the rupee amount here, then compare it with the rate your payment channel shows when you withdraw.",
      ],
    },
    {
      title: "Interbank and open market dollar",
      paras: [
        "In Pakistan you will often see two figures. The interbank rate applies to dealings between banks, while the open market rate is what exchange companies quote to the public, with separate buying and selling prices. The number on this page is neither of those quotes; it is a daily reference rate for estimates.",
      ],
    },
    {
      title: "Other conversions",
      paras: [
        "Receiving money from the Gulf instead? See [SAR to PKR](/sar-to-pkr) and [AED to PKR](/aed-to-pkr), or pick any pair in the main [currency converter](/currency-converter). You can prepare a client invoice with [Text to PDF](/text-to-pdf) and add your [digital signature](/signature-maker).",
      ],
    },
  ],
  uses: [
    "Estimating a freelance payout",
    "Pricing an imported item",
    "Planning subscription and software costs",
    "Checking fees quoted in dollars",
  ],
  who: ["Freelancers and remote workers", "Exporters and importers", "Students paying foreign fees", "Online shoppers"],
  features: ["Rates with last update time", "Table for 1 to 1000 dollars", "Swap to PKR to USD", "Copy the result"],
  faqs: [
    { q: "How do I convert USD to PKR?", a: "Enter the dollar amount. The page applies the latest daily reference rate and shows the result in rupees." },
    { q: "Is this the open market dollar rate?", a: "No. It is an indicative reference rate, not an interbank quote or a quote from a specific dealer." },
    { q: "Why did I receive fewer rupees than shown here?", a: "Banks and payment services usually convert at their own rate and may deduct fees." },
    { q: "How do I convert PKR to USD?", a: "Press the swap button, then enter the amount in rupees." },
    { q: "How often does the rate update?", a: "The data provider updates once a day, and the update time is shown under the result." },
    { q: "How many paisa are in a rupee?", a: "One Pakistani rupee is divided into 100 paisa, although paisa coins are no longer in everyday use." },
  ],
};

const sarToPkr = {
  sections: [
    {
      title: "Sending riyals home",
      paras: [
        "If you send money from Saudi Arabia, compare what your family will actually receive from each remittance service, including any transfer fee. A better looking rate with a higher fee can leave less in rupees, especially on small transfers.",
      ],
    },
    {
      title: "Why the riyal rate follows the dollar",
      paras: [
        "The Saudi riyal is pegged to the US dollar at 3.75 riyals per dollar. So changes in the riyal to rupee rate mostly follow how the rupee moves against the dollar, which you can watch on the [USD to PKR](/usd-to-pkr) page.",
      ],
    },
    {
      title: "Budgeting for Umrah and Hajj",
      paras: [
        "Pilgrims can use the table on this page to get a feel for hotel, food and transport prices in rupees. Plan the travel dates with the [Hijri date converter](/hijri-date-converter) and check the [today Islamic date](/today-islamic-date) while you are there. The [currency converter](/currency-converter) covers other pairs.",
      ],
    },
  ],
  uses: [
    "Estimating a remittance from Saudi Arabia",
    "Planning Umrah spending money",
    "Comparing a salary offer with costs at home",
    "Converting shop and hotel prices",
  ],
  who: ["Pakistanis working in Saudi Arabia", "Families receiving remittances", "Umrah and Hajj pilgrims", "Job seekers comparing offers"],
  features: ["Rates with last update time", "Table for 1 to 1000 riyals", "Swap to PKR to SAR", "Copy the result"],
  faqs: [
    { q: "How do I convert Saudi riyal to Pakistani rupee?", a: "Enter the riyal amount and the rupee value appears using the latest daily reference rate." },
    { q: "Why does SAR to PKR change if the riyal is pegged?", a: "The riyal is fixed against the US dollar, but the rupee is not, so the riyal to rupee rate moves with the rupee." },
    { q: "Will my remittance arrive at this rate?", a: "Not necessarily. Each remittance service sets its own rate and fee. Check the receivable amount before you confirm." },
    { q: "How do I convert PKR to SAR?", a: "Press the swap button, then enter the amount in rupees." },
    { q: "How many halalas are in a riyal?", a: "One Saudi riyal is divided into 100 halalas." },
    { q: "Should I carry riyals or exchange them in Saudi Arabia?", a: "Compare the rates and charges offered in both places, including your bank card's foreign transaction fee, before deciding." },
  ],
};

const aedToPkr = {
  sections: [
    {
      title: "Dirham salaries and remittances",
      paras: [
        "When comparing exchange houses in the UAE, look at the final rupee amount for your own transfer size, because a better rate with a higher fee can still leave less for the receiver. Ask how long delivery takes and whether the quoted rate is locked.",
      ],
    },
    {
      title: "Why the dirham rate follows the dollar",
      paras: [
        "The UAE dirham is pegged to the US dollar at about 3.6725 dirhams per dollar. A move in the [USD to PKR](/usd-to-pkr) rate therefore usually shows up in the dirham to rupee rate too.",
      ],
    },
    {
      title: "Dubai travel and shopping",
      paras: [
        "Travellers can use the table to translate shop, hotel and taxi prices into rupees before paying. Shoppers comparing gold or electronics by weight or size may also find the [unit converter](/unit-converter) useful. For the riyal, open [SAR to PKR](/sar-to-pkr), and for other pairs use the [currency converter](/currency-converter).",
      ],
    },
  ],
  uses: [
    "Estimating a remittance from the UAE",
    "Converting a Dubai salary offer",
    "Checking shopping prices in rupees",
    "Planning a visit budget",
  ],
  who: ["Pakistanis working in the UAE", "Families receiving remittances", "Visitors to Dubai and Abu Dhabi", "Traders dealing with UAE suppliers"],
  features: ["Rates with last update time", "Table for 1 to 1000 dirhams", "Swap to PKR to AED", "Copy the result"],
  faqs: [
    { q: "How do I convert AED to PKR?", a: "Type the dirham amount and the converter shows the value in rupees using the latest daily reference rate." },
    { q: "Is the dirham rate the same at every exchange house?", a: "No. Exchange houses set their own rates and charges." },
    { q: "How often is this AED to PKR rate updated?", a: "The data provider updates once a day, and the page shows the time of the last update." },
    { q: "How do I convert PKR to AED?", a: "Press the swap button, then enter the amount in rupees." },
    { q: "How many fils are in a dirham?", a: "One UAE dirham is divided into 100 fils." },
    { q: "Why is my card payment in Dubai different from this figure?", a: "Your card network and bank use their own conversion rate and may add a foreign transaction fee." },
  ],
};

const gbpToPkr = {
  sections: [
    {
      title: "The British pound and Pakistan",
      paras: [
        "The pound sterling (GBP) is the currency of the United Kingdom and one of the most traded currencies in the world. British Pakistani families send pounds home for parents, weddings, property and Eid, so the pound to rupee rate is followed closely in places such as Mirpur, Jhelum, Gujrat and Lahore.",
        "The pound floats freely, so its rate against the rupee can move from one day to the next. Check the figure and its update time before you plan a large transfer.",
      ],
    },
    {
      title: "UK fees, visas and transfers",
      paras: [
        "Students paying a UK university deposit and families paying for a UK visa can use this page to estimate the cost in rupees. A bank or remittance app will convert at its own rate and may add a fee, so ask for the final rupee amount before you pay. For payments in euros, open [EUR to PKR](/eur-to-pkr), and for any other pair use the [currency converter](/currency-converter).",
      ],
    },
  ],
  uses: ["Estimating money sent from the UK", "Planning UK university costs", "Checking a UK visa fee in rupees", "Comparing a UK salary with costs at home"],
  who: ["British Pakistani families", "Students applying to UK universities", "Visa applicants", "Businesses with UK clients"],
  features: ["Daily rate with last update time", "Table for common pound amounts", "Swap to PKR to GBP", "Copy the result"],
  faqs: [
    { q: "Is this the rate UK remittance apps will give me?", a: "Not exactly. This is a daily reference rate. Remittance apps and banks add their own margin and may charge a fee, so the rupees received are usually a little lower." },
    { q: "How many pence are in a pound?", a: "One British pound is divided into 100 pence." },
    { q: "How do I convert rupees back to pounds?", a: "Press the swap button so PKR is in From and GBP is in To, then type the amount in rupees." },
  ],
};

const eurToPkr = {
  sections: [
    {
      title: "The euro and Pakistan",
      paras: [
        "The euro (EUR) is the shared currency of most European Union countries, including Germany, France, Italy, Spain and Greece. Pakistanis working in Italy, Spain and Greece send euros home, and students in Germany and other EU countries pay rent and fees in euros.",
        "The euro floats against the US dollar, so the euro to rupee rate depends on how both the euro and the rupee move against the dollar.",
      ],
    },
    {
      title: "Schengen visa and travel costs",
      paras: [
        "Schengen visa fees are set in euros, and visa centres in Pakistan usually collect the rupee equivalent at their own rate on the day. Use the table here for a rough budget for the fee, hotels and daily spending, then check the exact amount with the visa centre. For UK costs see [GBP to PKR](/gbp-to-pkr), and for other pairs use the [currency converter](/currency-converter).",
      ],
    },
  ],
  uses: ["Estimating money sent from Europe", "Budgeting for a Schengen visa and trip", "Planning study costs in Germany or Italy", "Pricing work for European clients"],
  who: ["Pakistanis working in Italy, Spain or Greece", "Students heading to the EU", "Schengen visa applicants", "Freelancers with European clients"],
  features: ["Daily euro rate with update time", "Table for common euro amounts", "Swap to PKR to EUR", "Copy the result"],
  faqs: [
    { q: "How many cents are in a euro?", a: "One euro is divided into 100 cents." },
    { q: "Why does my bank give a different euro rate?", a: "Banks set their own buying and selling rates for the euro and may add a transfer fee, so their figure differs from this reference rate." },
    { q: "Is the euro used in every European country?", a: "No. Many EU countries use the euro, but others keep their own currency, and the United Kingdom uses the pound." },
  ],
};

const qarToPkr = {
  sections: [
    {
      title: "The Qatari riyal and Pakistan",
      paras: [
        "The Qatari riyal (QAR) is the currency of Qatar. Many Pakistanis work in Qatar in construction, transport, security, hospitality and offices, and send part of their salary home each month.",
        "The riyal is pegged to the US dollar at 3.64 riyals per dollar. So when the rupee weakens or strengthens against the dollar, the Qatari riyal to rupee rate moves in the same way. You can follow that on the [USD to PKR](/usd-to-pkr) page.",
      ],
    },
    {
      title: "Sending your salary home",
      paras: [
        "Exchange houses in Qatar quote their own rate and fee. Ask each one how many rupees will arrive for your exact amount, because a slightly better rate with a higher fee can still leave less for your family. For the Saudi riyal see [SAR to PKR](/sar-to-pkr), and for any other pair use the [currency converter](/currency-converter).",
      ],
    },
  ],
  uses: ["Estimating a monthly remittance from Qatar", "Comparing a Qatar job offer", "Planning savings in rupees", "Checking prices in Doha"],
  who: ["Pakistanis working in Qatar", "Families receiving money from Qatar", "Job seekers comparing Gulf offers", "Visitors to Qatar"],
  features: ["Daily rate with update time", "Table for common salary amounts", "Swap to PKR to QAR", "Copy the result"],
  faqs: [
    { q: "Is the Qatari riyal the same as the Saudi riyal?", a: "No. Both are called riyal, but they are separate currencies. The Saudi riyal is pegged at 3.75 per US dollar and the Qatari riyal at 3.64, so one Qatari riyal is worth slightly more." },
    { q: "How many dirhams are in a Qatari riyal?", a: "One Qatari riyal is divided into 100 dirhams." },
    { q: "Why does QAR to PKR change if the riyal is pegged?", a: "The riyal is fixed to the US dollar, but the rupee is not, so the riyal to rupee rate follows the dollar to rupee rate." },
  ],
};

const kwdToPkr = {
  sections: [
    {
      title: "The Kuwaiti dinar and Pakistan",
      paras: [
        "The Kuwaiti dinar (KWD) is the highest valued currency unit in the world, so even a small dinar amount becomes a large figure in rupees. Pakistanis in Kuwait work as engineers, drivers, technicians, doctors and in many other jobs, and send dinars home to their families.",
        "Unlike the Saudi riyal or UAE dirham, the dinar is not pegged to the US dollar alone. Since 2007 it has been linked to an undisclosed basket of currencies of Kuwait's main trading partners, so it can move a little against the dollar.",
      ],
    },
    {
      title: "Small amounts, big rupee values",
      paras: [
        "Because one dinar is worth so many rupees, a small difference in the rate makes a real difference on a monthly salary. Compare the final rupee amount from more than one exchange company before you send. For Bahrain, see [BHD to PKR](/bhd-to-pkr), and for other pairs use the [currency converter](/currency-converter).",
      ],
    },
  ],
  uses: ["Estimating a salary transfer from Kuwait", "Comparing a Kuwait job offer", "Planning savings in rupees", "Checking exchange company quotes"],
  who: ["Pakistanis working in Kuwait", "Families receiving money from Kuwait", "Job seekers comparing Gulf salaries", "Business travellers"],
  features: ["Daily rate with update time", "Table for common dinar amounts", "Swap to PKR to KWD", "Copy the result"],
  faqs: [
    { q: "Why is one Kuwaiti dinar worth so many rupees?", a: "The value of one unit depends on how the currency was set up. The dinar was issued as a high value unit and is managed against a basket of currencies, so a single dinar buys a lot. It does not on its own show how strong an economy is." },
    { q: "How many fils are in a Kuwaiti dinar?", a: "One Kuwaiti dinar is divided into 1,000 fils." },
    { q: "Is the Kuwaiti dinar pegged to the US dollar?", a: "Not to the dollar alone. Kuwait links the dinar to a basket of currencies, so its rate against the dollar can change slightly." },
  ],
};

const omrToPkr = {
  sections: [
    {
      title: "The Omani rial and Pakistan",
      paras: [
        "The Omani rial (OMR) is the currency of Oman. Pakistan and Oman have long ties: Gwadar was part of Oman until 1958, and many Pakistanis work in Muscat, Sohar and Salalah today.",
        "The rial is pegged to the US dollar at 0.3845 rial per dollar, which makes one rial worth about 2.6 dollars. Changes in the rial to rupee rate therefore follow the [USD to PKR](/usd-to-pkr) rate.",
      ],
    },
    {
      title: "Sending rials home",
      paras: [
        "Banks and exchange houses in Oman set their own rate and fee for transfers to Pakistan. Ask how many rupees will reach the receiver for your exact amount, and compare more than one provider for larger transfers. For Qatar see [QAR to PKR](/qar-to-pkr), and for other pairs use the [currency converter](/currency-converter).",
      ],
    },
  ],
  uses: ["Estimating money sent from Oman", "Comparing an Oman salary offer", "Planning a trip to Muscat", "Budgeting savings in rupees"],
  who: ["Pakistanis working in Oman", "Families receiving money from Oman", "Travellers to Oman", "Traders dealing with Omani suppliers"],
  features: ["Daily rate with update time", "Table for common rial amounts", "Swap to PKR to OMR", "Copy the result"],
  faqs: [
    { q: "How many baisa are in an Omani rial?", a: "One Omani rial is divided into 1,000 baisa." },
    { q: "Why is the Omani rial worth more than a US dollar?", a: "Oman fixed the rial at 0.3845 rial per dollar, so one rial equals about 2.6 dollars." },
    { q: "Is the Omani rial the same as the Saudi or Qatari riyal?", a: "No. The names are similar, but they are separate currencies with different values." },
  ],
};

const cadToPkr = {
  sections: [
    {
      title: "The Canadian dollar and Pakistan",
      paras: [
        "The Canadian dollar (CAD), often called the loonie, is the currency of Canada. Pakistani families in Toronto, Mississauga, Calgary and other cities send money home, and many students in Pakistan plan their study costs in Canadian dollars.",
        "The Canadian dollar floats, so its rate against the rupee changes with both the Canadian dollar and the rupee. It is a different currency from the US dollar and is usually worth less.",
      ],
    },
    {
      title: "Study and immigration costs",
      paras: [
        "Students applying to Canadian colleges and universities often need to show funds and pay deposits in Canadian dollars. Use the table here for a first estimate, then confirm the exact amount with your bank. For US dollar payments see [USD to PKR](/usd-to-pkr), and for other pairs use the [currency converter](/currency-converter).",
      ],
    },
  ],
  uses: ["Estimating study costs in Canada", "Converting money sent from Canada", "Planning immigration expenses", "Pricing work for Canadian clients"],
  who: ["Students applying to Canada", "Pakistani families in Canada", "Immigration applicants", "Freelancers with Canadian clients"],
  features: ["Daily rate with update time", "Table for common amounts", "Swap to PKR to CAD", "Copy the result"],
  faqs: [
    { q: "Is the Canadian dollar the same as the US dollar?", a: "No. They are separate currencies with different values. Make sure CAD, not USD, is selected when you convert Canadian dollars." },
    { q: "How many cents are in a Canadian dollar?", a: "One Canadian dollar is divided into 100 cents." },
    { q: "Can I use this rate for my study permit proof of funds?", a: "Use it only as an estimate. Your bank statement and the official requirements decide the amount you must show." },
  ],
};

const audToPkr = {
  sections: [
    {
      title: "The Australian dollar and Pakistan",
      paras: [
        "The Australian dollar (AUD) is the currency of Australia. Many Pakistani students study in Sydney, Melbourne, Brisbane and Perth, and skilled migrants and their families send money home in Australian dollars.",
        "The Australian dollar floats freely, so its rate against the rupee can swing more than the rate of pegged Gulf currencies such as the [SAR to PKR](/sar-to-pkr) rate.",
      ],
    },
    {
      title: "Student budgets and transfers",
      paras: [
        "Tuition, rent and living costs in Australia are all priced in Australian dollars. Use the table on this page to get a feel for those costs in rupees, and remember that your bank will add its own margin when it sends money abroad. For Canada see [CAD to PKR](/cad-to-pkr), and for other pairs use the [currency converter](/currency-converter).",
      ],
    },
  ],
  uses: ["Planning study costs in Australia", "Converting money sent from Australia", "Estimating migration expenses", "Comparing an Australian job offer"],
  who: ["Students applying to Australia", "Pakistani families in Australia", "Skilled migration applicants", "Businesses with Australian clients"],
  features: ["Daily rate with update time", "Table for common amounts", "Swap to PKR to AUD", "Copy the result"],
  faqs: [
    { q: "Why does AUD to PKR move more than SAR to PKR?", a: "The Saudi riyal is pegged to the US dollar, but the Australian dollar floats, so it moves against both the dollar and the rupee." },
    { q: "How many cents are in an Australian dollar?", a: "One Australian dollar is divided into 100 cents." },
    { q: "Is the Australian dollar the same as the Canadian dollar?", a: "No. Both are called dollar, but they are separate currencies with different values." },
  ],
};

const bhdToPkr = {
  sections: [
    {
      title: "The Bahraini dinar and Pakistan",
      paras: [
        "The Bahraini dinar (BHD) is the currency of Bahrain and one of the highest valued currency units in the world. Pakistanis in Bahrain work in construction, retail, banking, healthcare and security, and send dinars home to their families.",
        "The dinar is pegged to the US dollar at 0.376 dinar per dollar, which makes one dinar worth about 2.66 dollars. So the dinar to rupee rate follows the [USD to PKR](/usd-to-pkr) rate.",
      ],
    },
    {
      title: "Transfers from Bahrain",
      paras: [
        "With a high value currency, a small change in the rate matters on every transfer. Ask your exchange house how many rupees will arrive for your exact amount, including fees. For Kuwait see [KWD to PKR](/kwd-to-pkr), and for other pairs use the [currency converter](/currency-converter).",
      ],
    },
  ],
  uses: ["Estimating a salary transfer from Bahrain", "Comparing a Bahrain job offer", "Planning savings in rupees", "Checking exchange house quotes"],
  who: ["Pakistanis working in Bahrain", "Families receiving money from Bahrain", "Job seekers comparing Gulf offers", "Visitors to Bahrain"],
  features: ["Daily rate with update time", "Table for common dinar amounts", "Swap to PKR to BHD", "Copy the result"],
  faqs: [
    { q: "Is the Bahraini dinar the same as the Kuwaiti dinar?", a: "No. They are separate currencies. The Bahraini dinar is pegged to the US dollar, while the Kuwaiti dinar is linked to a basket of currencies." },
    { q: "How many fils are in a Bahraini dinar?", a: "One Bahraini dinar is divided into 1,000 fils." },
    { q: "Why does BHD to PKR change if the dinar is pegged?", a: "The dinar is fixed to the US dollar, but the rupee is not, so the dinar to rupee rate moves with the dollar to rupee rate." },
  ],
};

const discountCalculator = {
  sections: [
    {
      title: "Free discount calculator",
      paras: [
        "This **discount calculator** answers the three questions shoppers ask most: what will I pay after the discount, how many percent off is this sale price, and what did it cost before the discount? Type the numbers and the answer updates straight away, in any currency.",
        "For other percentage sums, such as a price rise or a share of a total, use the [percentage calculator](/percentage-calculator).",
      ],
    },
    {
      title: "How to calculate a discount",
      paras: ["Each mode uses a short formula you can also work out by hand."],
      list: [
        "Sale price: price × (1 − discount ÷ 100). 25% off 2,000 is 2,000 × 0.75 = 1,500.",
        "Percent off: (original − sale) ÷ original × 100. From 80 down to 60 is 20 ÷ 80 × 100 = 25% off.",
        "Original price: sale price ÷ (1 − discount ÷ 100). 900 at 10% off was 900 ÷ 0.9 = 1,000.",
      ],
    },
    {
      title: "Stacked discounts are not added together",
      paras: [
        "A shop offering 20% off plus an extra 10% does not give you 30% off. The second discount is taken from the price that is already reduced: 100 becomes 80, then 80 becomes 72, which is 28% off in total. The calculator shows this total so you can compare offers fairly.",
      ],
    },
    {
      title: "Discounts with sales tax, VAT or GST",
      paras: [
        "In many places tax is charged on the price after the discount. Add the rate under the extra options to see the final amount you pay. If you are buying from a shop abroad, convert the result with the [currency converter](/currency-converter). Sellers writing a quote with a discount line can use the [invoice generator](/invoice-generator).",
      ],
    },
  ],
  uses: [
    "Checking a sale price before you buy",
    "Comparing two offers in different shops",
    "Finding the real percent off a deal",
    "Working out the price before a discount",
    "Adding tax after a discount",
    "Pricing a promotion for your own shop",
  ],
  who: ["Online and in-store shoppers", "Shop owners and online sellers", "Students learning percentages", "Anyone comparing Black Friday or Eid sale offers"],
  features: ["Three calculation modes", "Quick discount buttons", "Second discount and tax", "Clear message for impossible prices", "Copy the result", "No signup"],
  faqs: [
    { q: "How do I calculate a discount?", a: "Multiply the price by the discount percentage and divide by 100 to get the saving, then take the saving off the price. The calculator does both steps for you." },
    { q: "Is 20% off plus 10% off the same as 30% off?", a: "No. The second discount is taken from the reduced price, so the total is 28% off. The calculator shows the true total." },
    { q: "How do I find the percent off from two prices?", a: "Choose Percent off, then type the original price and the sale price. The tool divides the saving by the original price and multiplies by 100." },
    { q: "How do I find the original price before a discount?", a: "Choose Original price, type the sale price and the discount percentage. The sale price is divided by one minus the discount rate." },
    { q: "Is tax added before or after the discount?", a: "Usually after, on the discounted price. Rules differ by country and shop, so check your receipt if the figure matters." },
    { q: "Does it work in rupees, dollars or euros?", a: "Yes. The maths is the same in every currency, so type prices in whichever currency you are paying." },
  ],
};

const tipCalculator = {
  sections: [
    {
      title: "Free tip calculator",
      paras: [
        "This **tip calculator** works out the tip and the total for a restaurant, delivery or taxi bill, then splits it between everyone at the table. Pick a quick percentage or type your own, and round up if you want an even amount to pay.",
      ],
    },
    {
      title: "How the tip is calculated",
      paras: ["The steps are simple enough to check by hand."],
      list: [
        "Tip = bill × tip percentage ÷ 100. A 15% tip on 80 is 12.",
        "Total = bill + tip. Here, 80 + 12 = 92.",
        "Each person pays the total divided by the number of people. Split four ways, that is 23 each.",
        "Rounding up moves to the next whole amount and adds the difference to the tip.",
      ],
    },
    {
      title: "How much should you tip?",
      paras: [
        "Customs differ a lot between countries. In the United States, 15 to 20 percent is common at sit-down restaurants. In the UK, many restaurants add a service charge to the bill, and in much of Europe a small round-up is usual. In Pakistan, India and the Gulf, check whether a service charge is already included before you add more. When in doubt, ask or look at the bottom of the bill.",
      ],
    },
    {
      title: "Splitting bills on a trip",
      paras: [
        "Travelling with friends? Work out each share here, then turn it into your home currency with the [currency converter](/currency-converter). For a shop offer on the same trip, the [discount calculator](/discount-calculator) shows the real price, and the [percentage calculator](/percentage-calculator) handles any other percentage sum.",
      ],
    },
  ],
  uses: ["Restaurant and cafe bills", "Food delivery and taxi tips", "Splitting a group dinner", "Trips with friends", "Checking a service charge", "Budgeting a night out"],
  who: ["Friends sharing a meal", "Travellers abroad", "Office teams on a lunch out", "Anyone who wants the maths done quickly"],
  features: ["Quick tip buttons", "Custom percentage", "Split up to 100 ways", "Round the total or each share up", "Works in any currency", "Copy the result"],
  faqs: [
    { q: "How do I calculate a 15% tip?", a: "Multiply the bill by 0.15. For a bill of 60, the tip is 9 and the total is 69. Choose 15% in the calculator to do it for you." },
    { q: "How do I split a bill with a tip?", a: "Enter the bill, pick the tip, and set the number of people. The calculator shows what each person pays, tip included." },
    { q: "Should I tip on the amount before or after tax?", a: "Many people tip on the amount before tax. Enter the pre-tax amount if you prefer that, or the full bill if you would rather tip on everything." },
    { q: "What does rounding up do?", a: "It raises the total, or each person's share, to the next whole amount. The extra is added to the tip, so the server gets it." },
    { q: "Do I need to tip if there is a service charge?", a: "Not usually, because the service charge is already a tip. Check your bill, and add a little more only if you want to." },
    { q: "Does it work with rupees, dirhams or euros?", a: "Yes. The calculator only works with numbers, so any currency gives the right answer." },
  ],
};

const gpaCalculator = {
  sections: [
    {
      title: "Free GPA and CGPA calculator",
      paras: [
        "This **GPA calculator** works out your semester GPA from each course's credit hours and grade. Add your current CGPA and the credits you have completed so far to see your new **CGPA** as well. It supports the 4.0 scale used by many universities in the United States, Pakistan and elsewhere, and the 10-point scale used by many universities in India.",
      ],
    },
    {
      title: "How GPA is calculated",
      paras: ["GPA is a weighted average, so courses with more credit hours count for more."],
      list: [
        "Multiply each course's grade points by its credit hours to get quality points.",
        "Add up the quality points and the credit hours for all courses.",
        "Divide the total quality points by the total credit hours.",
        "Example: an A (4.0) in a 3-credit course and a B (3.0) in a 4-credit course give (12 + 12) ÷ 7 = 3.43.",
      ],
    },
    {
      title: "How CGPA is calculated",
      paras: [
        "Your CGPA covers every semester so far. Multiply your current CGPA by the credits it covers, add this semester's quality points, and divide by all credits together. That is why one strong semester moves a CGPA less in your final year than in your first.",
      ],
    },
    {
      title: "Converting CGPA to percentage",
      paras: [
        "There is no single formula that every university accepts. On a 10-point scale, the CBSE school board uses CGPA × 9.5, and the calculator offers that option. A simple ratio, CGPA divided by the maximum and multiplied by 100, is also shown. Many universities publish their own formula, so use it when one is given. To turn exam marks into a percentage, the [percentage calculator](/percentage-calculator) is quicker.",
      ],
    },
    {
      title: "Grading tables differ",
      paras: [
        "Most 4.0 scales give 4.0 for an A and 3.0 for a B, but the points for A-, B+ and other grades can vary. If your university's table is different, choose a Type grade points option and enter the points from your transcript. For assignments, the [word counter](/word-counter) checks your length, and [Text to PDF](/text-to-pdf) saves your notes as a PDF.",
      ],
    },
  ],
  uses: ["Checking your semester GPA", "Updating your CGPA after results", "Planning the grades you need", "Scholarship and admission forms", "Converting CGPA to percentage", "Comparing two study plans"],
  who: ["University and college students", "Students applying abroad", "Parents tracking results", "Teachers and advisers"],
  features: ["4.0 and 10-point scales", "Type your own grade points", "CGPA with earlier semesters", "CGPA to percentage", "Up to 30 courses", "Copy the result"],
  faqs: [
    { q: "How do I calculate my GPA?", a: "Multiply each course's grade points by its credit hours, add them up, and divide by the total credit hours. Enter your courses above and the calculator does it for you." },
    { q: "What is the difference between GPA and CGPA?", a: "GPA usually means one semester. CGPA, the cumulative GPA, covers all your semesters so far." },
    { q: "How do I calculate my new CGPA?", a: "Enter this semester's courses, then type your current CGPA and the credits it covers. The calculator combines them, weighted by credits." },
    { q: "How do I convert CGPA to percentage?", a: "Use your university's own formula if it has one. Otherwise the calculator offers a simple ratio, and CGPA × 9.5 for the CBSE 10-point scale." },
    { q: "What GPA is an A on a 4.0 scale?", a: "On most 4.0 scales an A is 4.0, a B is 3.0, a C is 2.0 and a D is 1.0. Plus and minus grades vary between universities." },
    { q: "Are my grades saved or uploaded?", a: "No. Everything is calculated in your browser, and nothing is sent to our server." },
  ],
};

const ageCalculator = {
  sections: [
    {
      title: "Free age calculator by date of birth",
      paras: [
        "This **age calculator** tells you how old someone is in completed years, months and days. Enter the date of birth and the result appears straight away, along with the weekday of birth, the time left until the next birthday and the same age counted in months, weeks and days.",
        "Forms often ask for age on a particular day rather than today, for example on the closing date of a job application or the first day of a school session. Change the **Age on date** field and every figure is worked out for that day.",
      ],
    },
    {
      title: "How age is calculated",
      paras: [
        "The calculator first counts the full years and months between the two dates, then counts the days left over. This is why the answer reads like the way people say their age, instead of dividing the total number of days by an average year.",
        "Total days are counted from the date of birth up to the chosen date, so on the day of birth itself the total is zero. If a form counts both the first and last day, add one.",
      ],
    },
    {
      title: "Born on 29 February or at the end of a month",
      paras: [
        "A 29 February birthday only appears in leap years. In other years this calculator counts the new age as completed on 1 March. The same rule applies to month ends: for someone born on 31 January, the first month is completed on 1 March because February has no 31st.",
        "Rules for legal age can differ between countries and organisations. If a deadline depends on it, check the rule used by the office concerned.",
      ],
    },
    {
      title: "Age in the Hijri calendar",
      paras: [
        "Below the main result you will also see the age counted in the Islamic calendar, with the Hijri date of birth. Hijri years are about 11 days shorter than Gregorian years, so the Hijri age grows a little faster. To convert a single date, use the [Hijri date converter](/hijri-date-converter), or check the [today Islamic date](/today-islamic-date).",
      ],
    },
  ],
  uses: [
    "Filling job, school and passport forms",
    "Checking an age limit on a closing date",
    "Counting down to a birthday",
    "Working out a child's age in months",
    "Finding the age on an old record",
    "Seeing age in both calendars",
  ],
  who: [
    "Applicants checking eligibility",
    "Parents tracking a child's age",
    "Teachers and school admission staff",
    "HR and office staff",
    "Families keeping birth records",
    "Anyone curious about their age in days",
  ],
  features: [
    "Age in years, months and days",
    "Age on any date you choose",
    "Days left until the next birthday",
    "Total months, weeks and days",
    "Hijri age and Hijri date of birth",
    "Leap year birthdays handled",
  ],
  faqs: [
    { q: "How do I calculate my age from my date of birth?", a: "Enter your date of birth in the first field. The calculator uses today's date and shows your age in years, months and days." },
    { q: "Can I find my age on a past or future date?", a: "Yes. Change the Age on date field. It can be any date from your date of birth up to the year 2100." },
    { q: "How is a 29 February birthday counted?", a: "In a year without 29 February, this calculator counts the new age as completed on 1 March." },
    { q: "How many days until my next birthday?", a: "The table under your age shows the number of days left, the age you will complete and the weekday it falls on." },
    { q: "Does the total number of days include today?", a: "It counts the days passed since the date of birth, so the day of birth is day zero. Add one if you need to count both ends." },
    { q: "Why is my Hijri age higher than my Gregorian age?", a: "A Hijri year has 354 or 355 days, so more Hijri years fit into the same span of time." },
    { q: "Why is the Hijri age missing?", a: "It is shown for dates from 1938 to 2076, and only in browsers that support the Islamic calendar." },
    { q: "Is my date of birth saved or uploaded?", a: "No. The calculation runs in your browser and the dates you enter are not sent to our server." },
  ],
};

const percentageCalculator = {
  sections: [
    {
      title: "Free percentage calculator",
      paras: [
        "This **percentage calculator** covers the four questions that come up most: a percentage of a number, what percent one number is of another, the percentage increase or decrease between two values, and a number with a percentage added or taken off. The answer updates as you type.",
      ],
    },
    {
      title: "Percentage formulas",
      paras: ["Each mode uses a short formula that you can also work out by hand."],
      list: [
        "X% of Y: Y multiplied by X, divided by 100",
        "X is what percent of Y: X divided by Y, multiplied by 100",
        "Percentage change: new value minus old value, divided by the old value, multiplied by 100",
        "Add or subtract X%: find X% of the number, then add it or take it away",
      ],
    },
    {
      title: "Common mistakes with percentages",
      paras: [
        "An increase and a decrease of the same percentage do not cancel out. Raise 1,000 by 20% and you get 1,200. Take 20% off 1,200 and you get 960, not 1,000, because the second percentage is worked out on a bigger number.",
        "**Percent** and **percentage points** are also different. If a rate moves from 10% to 12%, it has risen by 2 percentage points, which is a 20% increase.",
        "To find the price before a discount, divide instead of adding the percentage back. A price of 800 after 20% off was 800 divided by 0.8, which is 1,000.",
      ],
    },
    {
      title: "Zero and negative numbers",
      paras: [
        "Nothing can be expressed as a percentage of zero, and there is no percentage change from a starting value of zero, so the calculator shows a message in both cases. When the starting value is negative, the change is measured against its size without the minus sign: moving from -50 to -25 is shown as a 50% increase. Check which convention your report or course expects.",
      ],
    },
    {
      title: "Percentages with money and measurements",
      paras: [
        "For prices in another currency, convert the amount with the [currency converter](/currency-converter) first and then apply the percentage. If your figures are in different units, such as grams and kilograms, bring them to the same unit with the [unit converter](/unit-converter) before comparing them.",
      ],
    },
  ],
  uses: [
    "Working out a discount while shopping",
    "Turning exam marks into a percentage",
    "Comparing a salary before and after a raise",
    "Adding tax or a service charge",
    "Checking how much a price has gone up",
    "Splitting a budget into shares",
  ],
  who: [
    "Students and teachers",
    "Shoppers and shop owners",
    "Freelancers preparing quotes",
    "Office and accounts staff",
    "People comparing offers or bills",
    "Anyone doing quick maths on a phone",
  ],
  features: [
    "Four calculation types",
    "Worked example for each",
    "Decimals and negative numbers",
    "Clear message instead of a wrong answer",
    "Copy the result",
    "No signup required",
  ],
  faqs: [
    { q: "How do I calculate a percentage of a number?", a: "Multiply the number by the percentage and divide by 100. For example, 15% of 2,000 is 300." },
    { q: "How do I find what percentage one number is of another?", a: "Divide the part by the total and multiply by 100. For example, 45 out of 60 is 75%." },
    { q: "How do I calculate percentage increase?", a: "Subtract the old value from the new value, divide by the old value and multiply by 100. From 800 to 1,000 is a 25% increase." },
    { q: "How do I calculate percentage decrease?", a: "Use the same formula. If the new value is lower, the answer is a decrease. From 1,000 to 800 is a 20% decrease." },
    { q: "How do I take a discount off a price?", a: "Choose Add / Subtract %, select Subtract, enter the price and the discount percentage." },
    { q: "Why can't I use zero as the starting value?", a: "The formula divides by the starting value, and division by zero has no answer." },
    { q: "Can the percentage be more than 100?", a: "Yes. 150% of 200 is 300, and a value that triples has increased by 200%." },
    { q: "Are my numbers saved?", a: "No. The calculation runs in your browser and the numbers are not sent to our server." },
  ],
};

const youtubeMoneyCalculator = {
  sections: [
    {
      title: "How much does YouTube pay per view?",
      paras: [
        "There is no fixed price per view. YouTube pays creators a share of the money advertisers spend, so a view in one country or topic can be worth many times more than a view in another. This **YouTube money calculator** turns your daily views into a realistic range for a day, a month and a year, so you can plan instead of guessing.",
        "The quickest way to read the result: long videos for a worldwide audience often earn somewhere around one to four dollars per 1,000 views, while Shorts earn a few cents per 1,000 views. If your viewers mostly live in the United States, the UK or Australia, and you make finance or tech videos, the numbers move up a lot.",
      ],
    },
    {
      title: "RPM and CPM: the two numbers that decide your income",
      paras: [
        "**CPM** is what advertisers pay for 1,000 ad impressions. **RPM** is what you, the creator, actually receive for every 1,000 views after YouTube's share, counting all views, including those that showed no ad. RPM is the number that matters for your income, and it is the one this calculator uses.",
        "For long videos, creators in the YouTube Partner Program receive 55% of the ad revenue from their videos. For Shorts, creators receive 45% of the revenue allocated to them from the Shorts ad pool. If you already earn, open YouTube Studio, go to Analytics and then Revenue, and type your own RPM into the optional box for an exact figure. To see what a share or a fee of a few percent means in money, use the [percentage calculator](/percentage-calculator).",
      ],
    },
    {
      title: "Why niche and audience country change everything",
      paras: [
        "Advertisers pay more to reach people who are likely to spend: banks, software companies and online courses bid high, while music and children's content attract cheaper ads and fewer of them. Viewer location matters just as much. The same video can earn several times more from US viewers than from viewers in Pakistan or India, which is why the calculator asks where most of your audience lives.",
      ],
    },
    {
      title: "Getting paid in Pakistan, India and other countries",
      paras: [
        "AdSense pays YouTube earnings in US dollars to your bank account. Choose your own currency in the **Show earnings in** box to see the estimate in rupees, taka, dirhams or riyals. Before your first payment, compare what each payment method leaves you with in the [dollar rate comparison](/dollar-rate-comparison), and use the [currency converter](/currency-converter) or [USD to PKR](/usd-to-pkr) page for a quick rate check.",
        "If you also earn from sponsorships, send brands a clean bill with the [invoice generator](/invoice-generator). Better thumbnails bring more clicks and so more views: study what works with the [YouTube thumbnail downloader](/youtube-thumbnail) and resize your own design with the [image resizer](/image-resizer).",
      ],
    },
    {
      title: "Ways to earn beyond ads",
      paras: [
        "Ad revenue is only one stream. Many channels earn more from:",
      ],
      list: [
        "Brand sponsorships and paid mentions",
        "Channel memberships, Super Chat and Super Thanks",
        "Affiliate links in the description",
        "Selling your own course, ebook or service",
        "YouTube Shopping and merchandise",
      ],
    },
  ],
  uses: [
    "Checking what a channel might earn",
    "Planning a monthly income goal",
    "Comparing Shorts with long videos",
    "Pricing a sponsorship fairly",
    "Seeing earnings in rupees or your own currency",
    "Deciding which niche to focus on",
  ],
  who: [
    "New YouTubers planning a channel",
    "Creators close to joining the Partner Program",
    "Freelance video editors and managers",
    "Brands estimating a creator's ad income",
    "Students curious about YouTube income",
    "Anyone wondering how much YouTubers make",
  ],
  features: [
    "Long videos and Shorts",
    "12 niches and 12 audience countries",
    "Daily, monthly and yearly estimates",
    "Results in 10 currencies",
    "Views needed for an income goal",
    "Use your own RPM from YouTube Studio",
  ],
  faqs: [
    { q: "How much does YouTube pay for 1,000 views?", a: "For long videos, many channels earn roughly 1 to 4 US dollars per 1,000 views, but it can be under 1 dollar or over 10 dollars depending on niche and audience country. Shorts usually earn a few cents per 1,000 views." },
    { q: "How much does YouTube pay for 1 million views?", a: "Using the same rough range, 1 million long-video views often earn between 1,000 and 4,000 US dollars, and much more for finance or US-heavy audiences. Enter about 33,000 views a day (1 million a month) to see your own estimate." },
    { q: "What is the difference between RPM and CPM?", a: "CPM is what advertisers pay per 1,000 ad impressions. RPM is what the creator earns per 1,000 views after YouTube's share, across all views. RPM is lower than CPM and is the better measure of your income." },
    { q: "When can I start earning money on YouTube?", a: "To earn from ads you need to join the YouTube Partner Program. The usual requirement is 1,000 subscribers plus either 4,000 public watch hours in the last 12 months or 10 million public Shorts views in the last 90 days, and you must follow YouTube's policies." },
    { q: "How much do YouTubers earn in Pakistan?", a: "When most viewers are in Pakistan, RPM is often well under 1 US dollar per 1,000 views for long videos. Channels with viewers abroad, or in finance and tech, earn much more. Select Pakistan as the audience and PKR as the currency to see an estimate in rupees." },
    { q: "Do YouTube Shorts make money?", a: "Yes, Shorts in the Partner Program share in Shorts ad revenue, but the pay per view is far lower than for long videos. Shorts are often more useful for growing subscribers than for direct income." },
    { q: "Is this calculator accurate?", a: "It gives an estimate based on typical ranges, not a guarantee. For your real figure, type the RPM from YouTube Studio into the optional box." },
    { q: "Is my data saved?", a: "No. The calculation runs in your browser and nothing you type is sent to our server." },
  ],
};

const invoiceGenerator = {
  sections: [
    {
      title: "A free invoice generator that makes a real PDF",
      paras: [
        "This **invoice generator** builds a tidy, professional invoice in your browser. Type your details, your client and your items, and the preview updates as you go. When it looks right, download it as a PDF and send it by email or WhatsApp. There is no account to create and no watermark on the file.",
        "Your details, logo and payment notes can be remembered on your device, so the next invoice takes seconds. Only the invoice number changes, and you can type the next one yourself.",
      ],
    },
    {
      title: "What to put on an invoice",
      paras: [
        "Clients and their accounts teams look for the same few things. Include all of them so you get paid without questions:",
      ],
      list: [
        "Your name or business name, address and contact details",
        "The client's name and address",
        "A unique invoice number and the invoice date",
        "A due date, so it is clear when payment is expected",
        "Each item or service with quantity, rate and amount",
        "Any discount, tax and shipping, and the final total",
        "How to pay you: bank account and IBAN, Payoneer or Wise details",
      ],
    },
    {
      title: "Invoices for freelancers paid in dollars",
      paras: [
        "Choose the currency your client pays in, such as US dollars, pounds or euros. Before you send it, check how many rupees will actually reach you in the [dollar rate comparison](/dollar-rate-comparison), or get a quick figure from the [currency converter](/currency-converter). If you need to add a fee or a percentage on top, the [percentage calculator](/percentage-calculator) shows the exact amount.",
        "To sign the invoice, create a transparent signature with the [Signature Maker](/signature-maker) and add it to your logo or the printed copy. A [QR code](/qr-generator) with your payment link or website is another quick touch for clients who pay by phone.",
      ],
    },
    {
      title: "Tax, discount and shipping",
      paras: [
        "Enter the discount and tax as percentages and shipping as an amount. The discount is taken off first, tax is charged on the discounted amount, and shipping is added at the end. Tax rules depend on your country and business, so use the rate your accountant or tax office gives you.",
      ],
    },
    {
      title: "Private by design",
      paras: [
        "The invoice is created entirely in your browser. Your client list, prices and bank details are never uploaded to our server. If you prefer a plain text document instead, [Text to PDF](/text-to-pdf) turns any text into a PDF in the same private way.",
      ],
    },
  ],
  uses: [
    "Billing a client for freelance work",
    "Sending a quote or proforma invoice",
    "Invoicing a sponsorship or brand deal",
    "Small shop and home business sales",
    "Recording payments for tutoring or services",
    "Making a quick invoice on your phone",
  ],
  who: [
    "Freelancers on Upwork, Fiverr and direct clients",
    "Designers, developers and writers",
    "YouTubers and content creators",
    "Small businesses and home sellers",
    "Consultants and tutors",
    "Anyone who needs to bill a customer",
  ],
  features: [
    "Download as an A4 PDF",
    "Add your logo",
    "Twenty currencies",
    "Discount, tax and shipping",
    "Six colour themes",
    "Remembers your details on your device",
  ],
  faqs: [
    { q: "Is this invoice generator free?", a: "Yes. You can create and download as many invoices as you like without signing up, and there is no watermark." },
    { q: "Are my invoices saved on your server?", a: "No. The invoice is made in your browser. If you choose, only your own details, logo and notes are remembered in your browser's storage on this device." },
    { q: "Can I make an invoice in dollars or rupees?", a: "Yes. Choose any of twenty currencies, including USD, PKR, EUR, GBP, AED, SAR, INR and CAD." },
    { q: "How is tax calculated?", a: "Tax is charged as a percentage of the subtotal after any discount. Shipping is added after tax." },
    { q: "Can I add my company logo?", a: "Yes. Upload a PNG, JPG or WebP image and it appears at the top of the invoice and the PDF." },
    { q: "How do I number my invoices?", a: "Use a simple sequence such as INV-001, INV-002 and so on. Each invoice should have a unique number for your records." },
    { q: "What should I write in payment details?", a: "Add how the client can pay you, for example your bank name, account title and IBAN, or your Payoneer or Wise details." },
    { q: "Does it work on mobile?", a: "Yes. The form and the PDF download work on phones, tablets and computers." },
  ],
};

const dollarRateComparison = {
  sections: [
    {
      title: "Why the dollar rate you get is not the rate you see",
      paras: [
        "The rate shown on the news or in a [currency converter](/currency-converter) is a reference rate. When you actually receive dollars, every payment method takes something: an exchange margin built into its rate, a percentage fee, a flat charge, or a mix of all three. On a 1,000 dollar payment, the difference between the best and the worst method can easily be several thousand rupees.",
        "This **dollar rate comparison** takes your amount and shows how much each method leaves in your account, side by side, with the best one at the top and the loss for every other option written in rupees.",
      ],
    },
    {
      title: "Payoneer, Wise, bank wire and open market",
      paras: [
        "**Payoneer** is popular with freelancers because Upwork, Fiverr and many marketplaces pay into it. When you withdraw to a local bank in rupees, Payoneer converts the money with a margin of up to about 2% above the mid-market rate. **Wise** uses the mid-market rate and charges a visible fee instead. A **bank wire (SWIFT)** goes straight to your bank, which applies its own buying rate, and intermediary banks may take a flat charge on the way. The **open market** rate is what an exchange company pays for cash dollars.",
        "Each default fee is a typical published figure. Providers change their pricing, so press Edit fees and type in the numbers from your own app or bank. Your edits are remembered in your browser.",
      ],
    },
    {
      title: "Interbank and open market rates in Pakistan",
      paras: [
        "In Pakistan you will often see two dollar rates. The interbank rate is used between banks, while the open market rate is quoted by exchange companies to the public, with separate buying and selling prices. If you plan to sell cash dollars, type today's buying rate into the optional box to add the open market to the comparison. For a quick reference figure and a ready table, see [USD to PKR](/usd-to-pkr).",
      ],
    },
    {
      title: "Tips to keep more of your dollars",
      paras: [
        "Small changes add up over a year of payments:",
      ],
      list: [
        "Withdraw larger amounts less often when a method charges a flat fee",
        "Compare the final amount received, not only the headline rate",
        "Ask clients to pay in the currency your account holds, to avoid double conversion",
        "Keep a clear record of each payment with an [invoice generator](/invoice-generator)",
        "Work out a fee or margin of a few percent with the [percentage calculator](/percentage-calculator)",
      ],
    },
    {
      title: "For creators paid by YouTube",
      paras: [
        "AdSense sends YouTube earnings in dollars to your bank, so the same rules apply. Estimate what your channel could earn with the [YouTube money calculator](/youtube-money-calculator), then use this page to see what will reach your account in rupees.",
      ],
    },
  ],
  uses: [
    "Choosing how to withdraw freelance income",
    "Checking Payoneer against Wise",
    "Deciding whether to sell cash dollars",
    "Estimating rupees before you invoice",
    "Comparing a bank wire with online methods",
    "Explaining fees to a client or partner",
  ],
  who: [
    "Freelancers on Upwork, Fiverr and Freelancer",
    "YouTubers and content creators paid in dollars",
    "Remote workers with foreign clients",
    "Small exporters and online sellers",
    "Students receiving money from abroad",
    "Families receiving remittances",
  ],
  features: [
    "Payoneer, Wise, bank wire and open market",
    "Best method highlighted",
    "Loss shown in rupees",
    "Editable fees saved in your browser",
    "USD, GBP, EUR, CAD, AUD, AED and SAR",
    "Received in PKR, INR or BDT",
  ],
  faqs: [
    { q: "Which is better for Pakistani freelancers, Payoneer or Wise?", a: "It depends on the amount and the current fees. Payoneer charges through its exchange margin, while Wise uses the mid-market rate with a visible fee. Enter your amount and current fees to see which leaves more money for you." },
    { q: "Where does the reference rate come from?", a: "Rates come from Exchange Rate API, which updates them once a day. The page shows when they were last updated." },
    { q: "Are the default fees exact?", a: "No. They are typical published figures and providers change them. Press Edit fees and type in the numbers from your own account for an exact comparison." },
    { q: "What is the open market rate?", a: "It is the rate exchange companies pay or charge for cash. It is not included automatically, because it differs by city and company. Type today's buying rate to add it." },
    { q: "Why is the bank wire often the lowest?", a: "Banks usually apply their own buying rate, and intermediary banks may take a flat fee of around 15 to 30 US dollars, which hurts most on small payments." },
    { q: "Can I compare pounds or euros too?", a: "Yes. Choose GBP, EUR, CAD, AUD, AED or SAR in the Paid in box, and PKR, INR or BDT in the Received in box." },
    { q: "Is this financial advice?", a: "No. It is an estimate to help you compare. Always check the final quote with your provider before you withdraw or send money." },
    { q: "Is it free?", a: "Yes. The comparison is free and needs no signup." },
  ],
};

const dateCalculator = {
  sections: [
    {
      title: "Free date calculator: days between dates",
      paras: [
        "This **date calculator** does two jobs. The first counts the time between two dates in days, and also shows it as years, months and days, as weeks, as weekdays and as hours. The second adds or subtracts days, weeks, months or years from any date, so you can find a deadline, an expiry date or a date in the past.",
        "Today's date is filled in for you from your device, so counting the days until an exam, a trip or a payment date only needs the end date.",
      ],
    },
    {
      title: "How the days are counted",
      paras: [
        "The count runs from the start date up to the end date, so 1 January to 2 January is one day. This is how most people count a gap between two dates.",
        "Some counts include both the first and the last day, for example leave applications, hotel and course bookings or a notice period. Tick **Include the end date** and one day is added.",
      ],
      list: [
        "Weeks are the total days divided by seven, with any days left over shown separately.",
        "Weekdays count Monday to Friday. Public holidays are not removed, because they differ between countries.",
        "Hours are the total days multiplied by 24.",
      ],
    },
    {
      title: "Adding months and years",
      paras: [
        "Days and weeks always add a fixed number of days. Months and years follow the calendar instead, so one month after 15 March is 15 April. When the new month is shorter, the date moves to the last day of that month: one month after 31 January is 28 February, or 29 February in a leap year. The result also shows how many days that is.",
      ],
    },
    {
      title: "Related date tools",
      paras: [
        "To find someone's exact age from a date of birth, use the [age calculator](/age-calculator). For a due date and pregnancy weeks, the [pregnancy calculator](/pregnancy-calculator) works from the first day of the last period. To change a date between the Gregorian and Islamic calendars, try the [Hijri date converter](/hijri-date-converter).",
      ],
    },
  ],
  uses: ["Days until an exam, trip or event", "Notice periods and leave", "Contract and warranty end dates", "Payment and invoice due dates", "Days since a past event", "Project and study plans"],
  who: ["Students and teachers", "Office and HR staff", "Freelancers with deadlines", "Travellers", "Anyone planning ahead"],
  features: ["Days between two dates", "Years, months and days", "Weeks, weekdays and hours", "Add or subtract days, weeks, months or years", "Include the end date option", "Copy the result"],
  faqs: [
    { q: "How do I count the days between two dates?", a: "Choose Days between dates, then pick a start date and an end date. The total days appear straight away, along with weeks, weekdays and hours." },
    { q: "Does the count include the end date?", a: "Not by default, so 1 to 2 January is one day. Tick Include the end date to count both the first and last day." },
    { q: "How do I find the date 90 days from today?", a: "Choose Add or subtract days, keep today's date, tap 90 days, and the new date appears with its weekday." },
    { q: "What happens when I add one month to 31 January?", a: "The date moves to the last day of February, which is the 28th, or the 29th in a leap year." },
    { q: "Are public holidays removed from the weekday count?", a: "No. Weekdays are Monday to Friday. Holidays differ between countries, so take them off yourself if you need to." },
    { q: "Are my dates saved or uploaded?", a: "No. Everything is worked out in your browser, and nothing is sent to our server." },
  ],
};

const pregnancyCalculator = {
  sections: [
    {
      title: "Free pregnancy and due date calculator",
      paras: [
        "This **pregnancy calculator** estimates your due date and tells you how many weeks and days pregnant you are today, which trimester you are in and the dates when the next stages begin. A second tab works out your **ovulation**, fertile days and next periods from your last period and usual cycle length.",
        "It is a planning tool, not a diagnosis. Your doctor or midwife may give you a different date, usually after an early ultrasound, and that is the one to follow.",
      ],
    },
    {
      title: "How the due date is estimated",
      paras: [
        "Pregnancy is usually counted from the first day of the last menstrual period, not from conception. A typical pregnancy is taken as **280 days, or 40 weeks**, from that day. This is known as Naegele's rule.",
      ],
      list: [
        "Last period: the first day of the last period plus 280 days. For cycles longer or shorter than 28 days, the date moves by the difference.",
        "Conception date: the conception date plus 266 days.",
        "IVF transfer: the transfer date plus 266 days, minus the age of the embryo (3 or 5 days).",
      ],
    },
    {
      title: "Trimesters and key dates",
      paras: [
        "The calculator uses common week ranges: the first trimester runs to the end of week 13, the second from week 14 to week 27, and the third from week 28. Full term starts at 39 weeks. Clinics may use slightly different ranges.",
        "Only a small share of babies are born on the due date itself, so it is best seen as the middle of a window of a few weeks.",
      ],
    },
    {
      title: "Ovulation and fertile days",
      paras: [
        "Ovulation is estimated as 14 days before the next period. The fertile window shown is the five days before ovulation and the day after. Real cycles vary from month to month, so these dates are estimates and are not a reliable method of birth control.",
        "To count the days until a date, the [date calculator](/date-calculator) is handy, and the [age calculator](/age-calculator) gives an exact age from any date of birth.",
      ],
    },
  ],
  uses: ["Estimating a due date", "Checking weeks pregnant today", "Knowing the current trimester", "Planning appointments and leave", "Finding fertile days", "Predicting the next period"],
  who: ["Expecting parents", "People trying to conceive", "Partners and family", "Anyone tracking their cycle"],
  features: ["Due date from last period", "Conception and IVF methods", "Weeks and days pregnant", "Trimester and key dates", "Ovulation and fertile days", "Private: nothing is uploaded"],
  faqs: [
    { q: "How is the due date calculated?", a: "From the first day of your last period, 280 days (40 weeks) are added. The date is adjusted if your usual cycle is longer or shorter than 28 days." },
    { q: "How many weeks pregnant am I?", a: "Enter the first day of your last period. The calculator shows the weeks and days since then, which is how pregnancy weeks are normally counted." },
    { q: "How accurate is the due date?", a: "It is an estimate. Only a small share of babies arrive on the due date, and an early ultrasound usually gives a more accurate date." },
    { q: "Can I use my IVF transfer date?", a: "Yes. Choose IVF transfer, pick a day 3 or day 5 embryo, and enter the transfer date." },
    { q: "When do I ovulate?", a: "Ovulation is estimated as 14 days before your next period. The second tab shows this date and your fertile days for the next three cycles." },
    { q: "Is my information stored?", a: "No. Your dates stay in your browser and are not sent to our server." },
  ],
};

const scientificCalculator = {
  sections: [
    {
      title: "Free online scientific calculator",
      paras: [
        "This **scientific calculator** handles everything from simple sums to trigonometry, logarithms, powers, roots and factorials. Tap the keys or type with your keyboard, and a live preview shows the answer as you go. Press **=** or Enter to keep the result.",
        "Your last ten answers are kept in a history list while the page is open. Tap any of them to use it again, or press **Ans** to bring the last answer into a new sum.",
      ],
    },
    {
      title: "Order of operations",
      paras: ["The calculator follows the usual maths order, often remembered as BODMAS or PEMDAS."],
      list: [
        "Brackets first, then powers and roots.",
        "Then multiplication and division, from left to right.",
        "Then addition and subtraction, from left to right.",
        "Powers are worked out from the right, so 2^3^2 is 2^9 = 512, and -2^2 is -4.",
        "A number before a bracket or constant multiplies it, so 2π and 3(4 + 1) work as written.",
      ],
    },
    {
      title: "Degrees or radians",
      paras: [
        "Check the **DEG** or **RAD** setting before using sin, cos or tan. In degree mode, sin(30) is 0.5. In radian mode, the same sum means 30 radians and gives a different answer. Inverse functions such as sin⁻¹ return an angle in the mode you have chosen.",
      ],
    },
    {
      title: "Keys and functions",
      paras: ["The keypad covers the functions most school and college courses need."],
      list: [
        "sin, cos, tan and their inverses for angles.",
        "log for base 10 and ln for the natural logarithm.",
        "x², xʸ, √, 10ˣ and eˣ for powers and roots.",
        "n! for factorials, 1/x for reciprocals and EXP for numbers like 3E8.",
        "% divides by 100, so 15% × 200 gives 30.",
      ],
    },
    {
      title: "Related calculators",
      paras: [
        "For everyday percentage questions, the [percentage calculator](/percentage-calculator) is quicker, and the [unit converter](/unit-converter) turns metres, kilograms and other units from one to another. Students can also work out their grades with the [GPA calculator](/gpa-calculator).",
      ],
    },
  ],
  uses: ["Homework and exam practice", "Trigonometry and geometry", "Logs and exponents", "Physics and chemistry sums", "Engineering checks", "Everyday maths"],
  who: ["School and college students", "Teachers", "Engineers and technicians", "Anyone without a calculator to hand"],
  features: ["Trig and inverse trig", "Log, ln, powers and roots", "Factorials and percent", "DEG and RAD modes", "Live preview and history", "Type or tap"],
  faqs: [
    { q: "Is this scientific calculator free?", a: "Yes. It is free, needs no signup and works on phones, tablets and computers." },
    { q: "Why is sin(30) not 0.5?", a: "The calculator is probably in RAD mode. Switch to DEG to work in degrees, and sin(30) gives 0.5." },
    { q: "What order does it calculate in?", a: "Brackets, then powers, then multiplication and division, then addition and subtraction, the same as BODMAS or PEMDAS." },
    { q: "What is the difference between log and ln?", a: "log is the logarithm to base 10, and ln is the natural logarithm, to base e." },
    { q: "Can I type with my keyboard?", a: "Yes. Type your sum and press Enter. Brackets you leave open are closed for you." },
    { q: "Are my sums saved or uploaded?", a: "No. Everything runs in your browser and the history is cleared when you close the page." },
  ],
};

export const TOOL_CONTENT = {
  "age-calculator": ageCalculator,
  "percentage-calculator": percentageCalculator,
  "discount-calculator": discountCalculator,
  "tip-calculator": tipCalculator,
  "gpa-calculator": gpaCalculator,
  "date-calculator": dateCalculator,
  "pregnancy-calculator": pregnancyCalculator,
  "scientific-calculator": scientificCalculator,
  "today-islamic-date": todayIslamicDate,
  "hijri-date-converter": hijriDateConverter,
  "currency-converter": currencyConverter,
  "usd-to-pkr": usdToPkr,
  "sar-to-pkr": sarToPkr,
  "aed-to-pkr": aedToPkr,
  "gbp-to-pkr": gbpToPkr,
  "eur-to-pkr": eurToPkr,
  "qar-to-pkr": qarToPkr,
  "kwd-to-pkr": kwdToPkr,
  "omr-to-pkr": omrToPkr,
  "cad-to-pkr": cadToPkr,
  "aud-to-pkr": audToPkr,
  "bhd-to-pkr": bhdToPkr,
  "youtube-money-calculator": youtubeMoneyCalculator,
  "invoice-generator": invoiceGenerator,
  "dollar-rate-comparison": dollarRateComparison,
};
