"use client";

// Extra sections below the Lorem Ipsum generator: one-click copy presets and a
// short dummy text guide. The generators are passed in from the page.
import { useState } from "react";
import Link from "next/link";
import { Copy, Check } from "lucide-react";

const QUICK_COPY = [
  ["words", 50],
  ["words", 100],
  ["words", 500],
  ["characters", 100],
  ["characters", 500],
  ["characters", 1000],
  ["characters", 2000],
];

const USES = [
  ["Design mockups", "Fill cards, headings and buttons so a client can judge spacing and type before the real copy is written."],
  ["Website placeholders", "Hold the shape of a new page or CMS template while content is still being prepared."],
  ["Print layouts", "Check column widths, line breaks and page flow in brochures, flyers and magazines."],
];

const linkClass = "text-purple-600 font-semibold underline hover:text-purple-800";

async function writeClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  }
}

export default function LoremExtras({ generateWords, generateCharacters }) {
  const [last, setLast] = useState(null); // { label, text, ok }

  const copyPreset = async (type, count, label) => {
    const text = type === "words" ? generateWords(count, true) : generateCharacters(count, true);
    const ok = await writeClipboard(text);
    setLast({ label, text, ok });
  };

  return (
    <>
      <hr className="li-divider" />
      <section className="li-section-main py-14 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="li-section-title text-2xl mb-3">Lorem Ipsum Copy: One-Click Presets</h2>
          <p className="li-body-text leading-7 text-sm mb-5">
            Tap a length to generate Lorem Ipsum and copy it straight away. For a 100 characters text,
            use the 100 characters button; spaces are included in the count.
          </p>
          <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Generate and copy">
            {QUICK_COPY.map(([type, count]) => {
              const label = `${count} ${type}`;
              const done = last?.label === label && last.ok;
              return (
                <button key={label} type="button" className="li-preset-btn inline-flex items-center gap-1.5"
                  onClick={() => copyPreset(type, count, label)}>
                  {done ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {`Copy ${label}`}
                </button>
              );
            })}
          </div>
          <p className="li-body-text text-sm font-semibold mt-4" role="status">
            {last && (last.ok ? `Copied ${last.label} to your clipboard.` : "Copy failed. Select the text below and copy it.")}
          </p>
          {last && (
            <textarea readOnly rows={4} value={last.text} aria-label={`Generated ${last.label}`}
              className="w-full mt-2 rounded-xl border border-slate-200 bg-white p-3 text-sm text-left text-slate-600" />
          )}
        </div>
      </section>

      <hr className="li-divider" />
      <section className="li-section-alt py-14 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="li-section-title text-2xl mb-4">Dummy Text Generator</h2>
          <p className="li-body-text leading-7 text-sm mb-4">
            Dummy text stands in for words that are not ready yet. This lorem generator works as a dummy
            text creator for that stage: pick a length, copy the result and carry on with the layout.
            Whether you call it an ipsum generator or want a quick piece of ipsum sample text, the dummy
            text ipsum it produces looks like ordinary writing at a glance without meaning anything.
          </p>
          <ul className="space-y-3">
            {USES.map(([title, desc]) => (
              <li key={title} className="li-body-text leading-7 text-sm">
                <strong>{title}:</strong> {desc}
              </li>
            ))}
          </ul>
          <p className="li-body-text leading-7 text-sm mt-4">
            Once real copy arrives, hear how it sounds with{" "}
            <Link href="/text-to-speech" className={linkClass}>text to speech</Link>, fix its capitals with the{" "}
            <Link href="/case-converter" className={linkClass}>case converter</Link>, check its length in the{" "}
            <Link href="/word-counter" className={linkClass}>word counter</Link> and save a draft with{" "}
            <Link href="/text-to-pdf" className={linkClass}>text to PDF</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
