"use client";

import { useState } from "react";
import { GraduationCap, BookOpen, ShieldCheck, Plus, Trash2, RotateCcw } from "lucide-react";
import { ToolHero, ToolSections, CopyButton } from "@/components/ToolSections";
import { TOOL_CONTENT } from "@/lib/toolContent";
import { SCALES, calculateGpa, cgpaToPercent, fixed } from "@/lib/gpa";

const emptyRow = (i) => ({ id: `${Date.now()}-${i}-${Math.random()}`, name: "", credits: "3", grade: "" });
const startRows = () => [0, 1, 2, 3].map(emptyRow);

export default function GpaCalculator({ seo }) {
  const [scaleId, setScaleId] = useState("four");
  const [rows, setRows] = useState(startRows);
  const [prevCgpa, setPrevCgpa] = useState("");
  const [prevCredits, setPrevCredits] = useState("");
  const [pctCgpa, setPctCgpa] = useState("");
  const [method, setMethod] = useState("ratio");

  const scale = SCALES[scaleId];
  const result = calculateGpa(rows, scaleId, prevCgpa, prevCredits);
  const ok = result && !result.error;
  const pctMethod = scale.max === 10 ? method : "ratio";
  const pct = cgpaToPercent(pctCgpa, scale.max, pctMethod);

  const setRow = (id, key) => (e) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, [key]: e.target.value } : r)));
  const changeScale = (id) => {
    setScaleId(id);
    setRows((rs) => rs.map((r) => ({ ...r, grade: "" }))); // grades mean different things on each scale
    setPrevCgpa("");
    setPctCgpa("");
  };

  const copy = ok
    ? `GPA ${fixed(result.gpa)} out of ${scale.max} (${result.credits} credits)` + (result.cgpa !== null && result.cgpa !== undefined ? `, CGPA ${fixed(result.cgpa)}` : "")
    : "";

  return (
    <main className="uc-page dc-page dc-gpa">
      <ToolHero crumb="GPA Calculator" title="GPA" accent="Calculator"
        intro="Work out your semester GPA and overall CGPA from your courses, credit hours and grades, on a 4.0 or 10-point scale." />

      <section className="uc-section-main py-10 px-6">
        <div className="max-w-2xl mx-auto uc-tool-card">
          <label className="block mb-5">
            <span className="uc-select-label">Grading scale</span>
            <select className="uc-select" value={scaleId} onChange={(e) => changeScale(e.target.value)}>
              {Object.entries(SCALES).map(([id, s]) => <option key={id} value={id}>{s.label}</option>)}
            </select>
          </label>

          <table className="inv-items">
            <thead>
              <tr>
                <th scope="col">Course (optional)</th>
                <th scope="col" style={{ width: "17%" }}>Credits</th>
                <th scope="col" style={{ width: "40%" }}>{scale.grades ? "Grade" : "Points"}</th>
                <th scope="col" style={{ width: "36px" }}><span className="sr-only">Remove</span></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.id}>
                  <td>
                    <input className="dc-field mt-field-sm" value={r.name} placeholder={`Course ${i + 1}`}
                      aria-label={`Course ${i + 1} name`} onChange={setRow(r.id, "name")} />
                  </td>
                  <td>
                    <input type="number" inputMode="decimal" min="0" step="any" className="dc-field mt-field-sm"
                      value={r.credits} aria-label={`Course ${i + 1} credits`} onChange={setRow(r.id, "credits")} />
                  </td>
                  <td>
                    {scale.grades ? (
                      <select className="uc-select mt-field-sm" style={{ paddingLeft: 10, paddingRight: 26, backgroundPosition: "right 6px center" }} value={r.grade} aria-label={`Course ${i + 1} grade`}
                        onChange={setRow(r.id, "grade")}>
                        <option value="">Grade</option>
                        {scale.grades.map(([g, p]) => <option key={g} value={g}>{`${g} (${p})`}</option>)}
                      </select>
                    ) : (
                      <input type="number" inputMode="decimal" min="0" max={scale.max} step="any"
                        className="dc-field mt-field-sm" value={r.grade} placeholder={`0-${scale.max}`}
                        aria-label={`Course ${i + 1} grade points`} onChange={setRow(r.id, "grade")} />
                    )}
                  </td>
                  <td>
                    <button type="button" className="inv-del" aria-label={`Remove course ${i + 1}`} disabled={rows.length === 1}
                      onClick={() => setRows((rs) => rs.filter((x) => x.id !== r.id))}>
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex flex-wrap gap-2 mt-2">
            <button type="button" className="mt-btn-ghost" disabled={rows.length >= 30}
              onClick={() => setRows((rs) => [...rs, emptyRow(rs.length)])}>
              <Plus className="w-4 h-4" /> Add course
            </button>
            <button type="button" className="mt-btn-ghost" onClick={() => { setRows(startRows()); setPrevCgpa(""); setPrevCredits(""); }}>
              <RotateCcw className="w-4 h-4" /> Clear
            </button>
          </div>

          <p className="mt-section-title">Earlier semesters (optional, for CGPA)</p>
          <div className="mt-row">
            <label className="block min-w-0">
              <span className="uc-select-label">Current CGPA</span>
              <input type="number" inputMode="decimal" min="0" max={scale.max} step="any" className="dc-field" value={prevCgpa}
                placeholder={scale.max === 4 ? "e.g. 3.20" : "e.g. 7.8"} onChange={(e) => setPrevCgpa(e.target.value)} />
            </label>
            <label className="block min-w-0">
              <span className="uc-select-label">Credits completed so far</span>
              <input type="number" inputMode="decimal" min="0" step="any" className="dc-field" value={prevCredits}
                placeholder="e.g. 45" onChange={(e) => setPrevCredits(e.target.value)} />
            </label>
          </div>

          <div aria-live="polite">
            {!result ? (
              <div className="uc-result-empty">Add a credit value and a grade for at least one course</div>
            ) : result.error ? (
              <p className="dc-error">{result.error}</p>
            ) : (
              <>
                <div className="uc-result">
                  <p className="uc-result-unit">{result.cgpa != null ? "New CGPA" : "Semester GPA"}</p>
                  <div className="uc-result-number" style={{ fontSize: "clamp(2rem, 9vw, 3rem)" }}>
                    {fixed(result.cgpa != null ? result.cgpa : result.gpa)}
                  </div>
                  <p className="uc-result-unit">{`out of ${scale.max}`}</p>
                  <CopyButton text={copy} />
                </div>
                <div className="mt-grid-3 mt-4">
                  <div className="mt-stat"><div className="mt-stat-label">Semester GPA</div><div className="mt-stat-value">{fixed(result.gpa)}</div></div>
                  <div className="mt-stat"><div className="mt-stat-label">Credits</div><div className="mt-stat-value">{result.credits}</div>
                    <div className="mt-stat-sub">{`${result.used} ${result.used === 1 ? "course" : "courses"}`}</div></div>
                  <div className="mt-stat"><div className="mt-stat-label">Quality points</div><div className="mt-stat-value">{fixed(result.points)}</div></div>
                </div>
                {result.cgpaNote && <p className="mt-help">{result.cgpaNote}</p>}
              </>
            )}
          </div>

          <p className="mt-section-title">CGPA to percentage</p>
          <div className="mt-row">
            <label className="block min-w-0">
              <span className="uc-select-label">{`CGPA (out of ${scale.max})`}</span>
              <input type="number" inputMode="decimal" min="0" max={scale.max} step="any" className="dc-field" value={pctCgpa}
                placeholder={ok ? fixed(result.cgpa ?? result.gpa) : ""} onChange={(e) => setPctCgpa(e.target.value)} />
            </label>
            {scale.max === 10 ? (
              <label className="block min-w-0">
                <span className="uc-select-label">Formula</span>
                <select className="uc-select" value={method} onChange={(e) => setMethod(e.target.value)}>
                  <option value="ratio">Simple ratio (CGPA ÷ 10 × 100)</option>
                  <option value="cbse">CBSE (CGPA × 9.5)</option>
                </select>
              </label>
            ) : (
              <p className="mt-help self-end">Simple ratio: CGPA ÷ 4 × 100.</p>
            )}
          </div>
          {pct && (pct.error
            ? <p className="dc-error">{pct.error}</p>
            : <div className="mt-stat mt-3" aria-live="polite">
                <div className="mt-stat-label">Percentage</div>
                <div className="mt-stat-value">{`${pct.value.toFixed(2)}%`}</div>
              </div>)}

          <p className="dc-note">
            <strong>Check your own grading table.</strong> Universities do not all give the same points for each letter, and
            many have their own formula for turning CGPA into a percentage. If your points differ, choose
            &quot;Type grade points&quot; and enter them yourself.
          </p>
        </div>
      </section>

      <ToolSections
        benefits={[
          { icon: GraduationCap, color: "#1D4ED8", title: "GPA and CGPA", desc: "Semester GPA, plus your new CGPA with earlier credits." },
          { icon: BookOpen, color: "#7C3AED", title: "4.0 and 10-Point Scales", desc: "Letter grades on both scales, or type your own points." },
          { icon: ShieldCheck, color: "#10B981", title: "Private", desc: "Your grades stay in your browser and are not uploaded." },
        ]}
        steps={seo.howItWorks}
        related={[
          ["/percentage-calculator", "Percentage Calculator"],
          ["/age-calculator", "Age Calculator"],
          ["/word-counter", "Word Counter"],
          ["/text-to-pdf", "Text to PDF"],
        ]}
        content={TOOL_CONTENT["gpa-calculator"]}
        ctaTitle="Try another semester"
        ctaText="Free, no signup, and your grades never leave your browser."
      />
    </main>
  );
}
