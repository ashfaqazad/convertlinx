// GPA and CGPA maths for the GPA Calculator.

// Letter grades and their points. Universities differ, so the page tells users to check
// their own grading table and offers a "type points" mode for anything else.
export const SCALES = {
  four: {
    label: "4.0 scale (letter grades)",
    max: 4,
    grades: [
      ["A+", 4], ["A", 4], ["A-", 3.67], ["B+", 3.33], ["B", 3], ["B-", 2.67],
      ["C+", 2.33], ["C", 2], ["C-", 1.67], ["D+", 1.33], ["D", 1], ["F", 0],
    ],
  },
  ten: {
    label: "10-point scale (letter grades)",
    max: 10,
    // UGC Choice Based Credit System grades
    grades: [["O", 10], ["A+", 9], ["A", 8], ["B+", 7], ["B", 6], ["C", 5], ["P", 4], ["F", 0]],
  },
  points4: { label: "Type grade points (out of 4)", max: 4 },
  points10: { label: "Type grade points (out of 10)", max: 10 },
};

const isBlank = (v) => String(v ?? "").trim() === "";

/** Points for one course row, or null if the grade is blank. */
export function rowPoints(row, scaleId) {
  const scale = SCALES[scaleId];
  if (scale.grades) {
    const g = scale.grades.find(([letter]) => letter === row.grade);
    return g ? g[1] : null;
  }
  return isBlank(row.grade) ? null : Number(row.grade);
}

/**
 * GPA of the rows that have both credits and a grade.
 * Optionally combines it with an earlier CGPA and the credits it covers.
 */
export function calculateGpa(rows, scaleId, prevCgpa = "", prevCredits = "") {
  const scale = SCALES[scaleId];
  let credits = 0, points = 0, used = 0;

  for (const row of rows) {
    if (isBlank(row.credits) && isBlank(row.grade)) continue;
    const c = Number(row.credits);
    const p = rowPoints(row, scaleId);
    if (isBlank(row.credits) || p === null) continue; // half-filled rows are skipped
    if (!Number.isFinite(c) || c < 0) return { error: "Credits must be 0 or more." };
    if (!Number.isFinite(p) || p < 0 || p > scale.max) {
      return { error: `Grade points must be between 0 and ${scale.max}.` };
    }
    credits += c;
    points += c * p;
    used += 1;
  }
  if (used === 0) return null;
  if (credits === 0) return { error: "Add credit hours to at least one course." };

  const gpa = points / credits;
  let cgpa = null;
  if (!isBlank(prevCgpa) || !isBlank(prevCredits)) {
    if (isBlank(prevCgpa) || isBlank(prevCredits)) {
      return { gpa, credits, points, used, cgpaNote: "Enter both your current CGPA and the credits it covers." };
    }
    const pc = Number(prevCgpa), pcr = Number(prevCredits);
    if (!Number.isFinite(pc) || pc < 0 || pc > scale.max) return { error: `Your current CGPA must be between 0 and ${scale.max}.` };
    if (!Number.isFinite(pcr) || pcr < 0) return { error: "Completed credits must be 0 or more." };
    cgpa = (pc * pcr + points) / (pcr + credits);
  }
  return { gpa, credits, points, used, cgpa, totalCredits: cgpa === null ? credits : credits + Number(prevCredits) };
}

/** CGPA to percentage. "cbse" is CGPA x 9.5 (10-point only); "ratio" is CGPA / max x 100. */
export function cgpaToPercent(cgpa, max, method) {
  if (isBlank(cgpa)) return null;
  const c = Number(cgpa);
  if (!Number.isFinite(c) || c < 0 || c > max) return { error: `Enter a CGPA between 0 and ${max}.` };
  return { value: method === "cbse" ? c * 9.5 : (c / max) * 100 };
}

export const fixed = (n, d = 2) => Number(n).toFixed(d);
