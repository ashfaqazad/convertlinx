// Rate summary and conversion tables for a currency pair page. All data comes from
// getCurrencyExtras() in lib/currencyExtras.js.
import Link from "next/link";
import { Block, Rich } from "@/components/ToolSections";

function RateTable({ head, rows }) {
  return (
    <div className="dc-table-wrap">
      <table className="dc-table">
        <thead>
          <tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(([from, to]) => (
            <tr key={from}><td>{from}</td><td>{to}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function CurrencyPairExtras({ data }) {
  const { code, todayTitle, date, paras, tableTitle, tableIntro, rows, reverseRows, links } = data;

  return (
    <>
      <hr className="uc-divider" />
      <section className="uc-section-alt py-16 px-6">
        <div className="max-w-3xl mx-auto space-y-8 text-sm leading-7 text-gray-500">
          <Block title={todayTitle}>
            {paras.map((p) => <p key={p} className="mb-3"><Rich text={p} /></p>)}
            <p className="text-xs">{`Last updated: ${date}`}</p>
          </Block>

          <Block title={tableTitle}>
            <p className="mb-3">{tableIntro}</p>
            <RateTable head={[code, "PKR"]} rows={rows} />
          </Block>

          <Block title={`PKR to ${code}: reverse table`}>
            <RateTable head={["PKR", code]} rows={reverseRows} />
            <p className="mt-2 text-xs">Indicative values based on the latest daily reference rate.</p>
          </Block>

          <Block title="More currency pages">
            <div className="flex flex-wrap gap-2">
              {links.map(([href, label]) => (
                <Link key={href} href={href} className="dc-chip">{label}</Link>
              ))}
            </div>
          </Block>
        </div>
      </section>
    </>
  );
}
