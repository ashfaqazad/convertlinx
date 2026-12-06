"use client";

import { useRef, useState } from "react";
import { Calculator, History, ShieldCheck, Delete } from "lucide-react";
import { ToolHero, ToolSections, CopyButton } from "@/components/ToolSections";
import { TOOL_CONTENT } from "@/lib/toolContent";
import { calc, formatResult } from "@/lib/scicalc";

// [label, text inserted, style, accessible name]
const KEYS = [
  ["sin", "sin(", "fn"], ["cos", "cos(", "fn"], ["tan", "tan(", "fn"], ["(", "(", "fn"], [")", ")", "fn"],
  ["sin⁻¹", "asin(", "fn", "inverse sine"], ["cos⁻¹", "acos(", "fn", "inverse cosine"], ["tan⁻¹", "atan(", "fn", "inverse tangent"], ["√", "√(", "fn", "square root"], ["x²", "^2", "fn", "square"],
  ["ln", "ln(", "fn"], ["log", "log(", "fn"], ["xʸ", "^", "fn", "power"], ["π", "π", "fn", "pi"], ["e", "e", "fn"],
  ["Ans", "ans", "fn", "previous answer"], ["1/x", "1/(", "fn", "reciprocal"], ["eˣ", "e^(", "fn", "e to the power"], ["10ˣ", "10^(", "fn", "10 to the power"], ["n!", "!", "fn", "factorial"],
  ["7", "7"], ["8", "8"], ["9", "9"], ["÷", "÷", "op", "divide"], ["AC", "AC", "clear", "clear all"],
  ["4", "4"], ["5", "5"], ["6", "6"], ["×", "×", "op", "multiply"], ["⌫", "BACK", "clear", "delete last"],
  ["1", "1"], ["2", "2"], ["3", "3"], ["−", "−", "op", "minus"], ["%", "%", "op", "percent"],
  ["0", "0"], [".", "."], ["EXP", "E", "fn", "times ten to the power"], ["+", "+", "op", "plus"], ["=", "=", "eq", "equals"],
];

// close any brackets left open, so "sin(30" works
const closeBrackets = (s) => s + ")".repeat(Math.max(0, (s.match(/\(/g) || []).length - (s.match(/\)/g) || []).length));

export default function ScientificCalculator({ seo }) {
  const [expr, setExpr] = useState("");
  const [deg, setDeg] = useState(true);
  const [ans, setAns] = useState(0);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  const preview = expr.trim() ? calc(closeBrackets(expr), { deg, ans }) : null;

  const equals = () => {
    if (!expr.trim()) return;
    const full = closeBrackets(expr);
    const r = calc(full, { deg, ans });
    if (!r) return;
    if (r.error) { setError(r.error); return; }
    const text = formatResult(r.value);
    setHistory((h) => [{ expr: full, text, deg }, ...h].slice(0, 10));
    setAns(r.value);
    setExpr(text);
    setError("");
  };

  const press = (insert) => {
    setError("");
    if (insert === "=") return equals();
    if (insert === "AC") return setExpr("");
    if (insert === "BACK") {
      // remove a whole function name such as "sin(" in one press
      const m = /(asin|acos|atan|sin|cos|tan|cbrt|ln|log|ans|√)\($|ans$/.exec(expr);
      return setExpr(m ? expr.slice(0, -m[0].length) : expr.slice(0, -1));
    }
    setExpr((e) => e + insert);
    inputRef.current?.focus({ preventScroll: true });
  };

  return (
    <main className="uc-page dc-page dc-sci">
      <ToolHero crumb="Scientific Calculator" title="Scientific" accent="Calculator"
        intro="A free online scientific calculator with trigonometry, logs, powers, roots, factorials and brackets. Type or tap." />

      <section className="uc-section-main py-10 px-6">
        <div className="max-w-xl mx-auto uc-tool-card">
          <div className="sci-display">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="dc-tabs" role="group" aria-label="Angle unit" style={{ justifyContent: "flex-start" }}>
                {[[true, "DEG"], [false, "RAD"]].map(([id, label]) => (
                  <button key={label} type="button" className="dc-tab sci-mode" aria-pressed={deg === id} onClick={() => setDeg(id)}>
                    {label}
                  </button>
                ))}
              </div>
              <span className="text-xs font-semibold" style={{ color: "#6B7280" }}>{`Ans = ${formatResult(ans)}`}</span>
            </div>
            <input ref={inputRef} className="sci-input" value={expr} inputMode="none" spellCheck={false} autoComplete="off"
              aria-label="Expression" placeholder="0"
              onChange={(e) => { setExpr(e.target.value); setError(""); }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === "=") { e.preventDefault(); equals(); }
                if (e.key === "Escape") setExpr("");
              }} />
            <div className="sci-preview" aria-live="polite">
              {error ? <span style={{ color: "#B91C1C" }}>{error}</span>
                : preview && !preview.error ? `= ${formatResult(preview.value)}` : " "}
            </div>
          </div>

          <div className="sci-keys">
            {KEYS.map(([label, insert, style = "num", name]) => (
              <button key={label} type="button" className={`sci-key sci-${style}`} aria-label={name || label}
                onClick={() => press(insert)}>
                {label === "⌫" ? <Delete className="w-5 h-5 mx-auto" /> : label}
              </button>
            ))}
          </div>

          {history.length > 0 && (
            <>
              <div className="flex items-center justify-between mt-5">
                <p className="mt-section-title" style={{ margin: 0 }}>History</p>
                <button type="button" className="mt-btn-ghost" onClick={() => setHistory([])}>Clear history</button>
              </div>
              <ul className="sci-history">
                {history.map((h, i) => (
                  <li key={`${i}-${h.expr}`}>
                    <button type="button" onClick={() => setExpr(h.text)} title="Use this result">
                      <span>{`${h.expr}${/sin|cos|tan/.test(h.expr) ? (h.deg ? "  (deg)" : "  (rad)") : ""}`}</span>
                      <strong>{`= ${h.text}`}</strong>
                    </button>
                  </li>
                ))}
              </ul>
              <CopyButton text={history.map((h) => `${h.expr} = ${h.text}`).join("\n")} />
            </>
          )}

          <p className="dc-note">
            <strong>Tip:</strong> type with your keyboard and press Enter for the answer. Open brackets are closed for you.
            Check DEG or RAD before using sin, cos or tan.
          </p>
        </div>
      </section>

      <ToolSections
        benefits={[
          { icon: Calculator, color: "#334155", title: "Full Scientific Keys", desc: "Trig, inverse trig, logs, powers, roots, factorials and percent." },
          { icon: History, color: "#0369A1", title: "History and Ans", desc: "See your last ten answers and reuse any of them." },
          { icon: ShieldCheck, color: "#10B981", title: "Private", desc: "All maths runs in your browser. Nothing is uploaded." },
        ]}
        steps={seo.howItWorks}
        related={[
          ["/percentage-calculator", "Percentage Calculator"],
          ["/unit-converter", "Unit Converter"],
          ["/gpa-calculator", "GPA Calculator"],
          ["/date-calculator", "Date Calculator"],
        ]}
        content={TOOL_CONTENT["scientific-calculator"]}
        ctaTitle="Solve another sum"
        ctaText="Free, no signup, and it works on any phone or computer."
      />
    </main>
  );
}
