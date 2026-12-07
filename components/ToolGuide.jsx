import Link from "next/link";
import { TOOL_GUIDES } from "@/lib/toolGuides";

// Extra guidance below a tool: when to use it, steps, tips, FAQs and related links.
// Rendered on the server so the text is in the page HTML. FAQs are visible text only
// (no FAQ schema) so they never duplicate a schema block a tool already outputs.
export default function ToolGuide({ slug }) {
  const g = TOOL_GUIDES[slug];
  if (!g) return null;

  return (
    <section
      aria-label="Guide"
      className="border-t border-slate-200 bg-white px-6 py-14 text-slate-700"
    >
      <div className="mx-auto max-w-3xl space-y-8 text-[15px] leading-7">
        <div>
          <h2 className="mb-3 text-2xl font-bold text-slate-900">When to use this tool</h2>
          <p>{g.intro}</p>
        </div>

        <div>
          <h2 className="mb-3 text-2xl font-bold text-slate-900">Step by step</h2>
          <ol className="list-decimal space-y-2 pl-6">
            {g.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>

        <div>
          <h2 className="mb-3 text-2xl font-bold text-slate-900">Practical tips</h2>
          <ul className="list-disc space-y-2 pl-6">
            {g.tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-2xl font-bold text-slate-900">Common questions</h2>
          <div className="space-y-3">
            {g.faqs.map((f) => (
              <details key={f.q} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <summary className="cursor-pointer font-semibold text-slate-800">{f.q}</summary>
                <p className="mt-2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-2xl font-bold text-slate-900">Related tools and guides</h2>
          <ul className="flex flex-wrap gap-2">
            {g.links.map(([href, label]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-block rounded-full border border-slate-300 px-4 py-1.5 text-sm font-medium text-slate-700 hover:border-slate-500"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
