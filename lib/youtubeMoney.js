// Rough YouTube earning ranges for the YouTube Money Calculator.
//
// RPM = what the creator receives per 1,000 views, after YouTube's share and
// counting every view (monetised or not). These are typical public ranges for
// general long-form content, used only to make an estimate. Real RPM depends on
// the channel, season, video length, ad formats and viewer location.

export const AUDIENCES = [
  { id: "global", label: "Worldwide mix", rpm: [1.5, 3.5] },
  { id: "us", label: "United States", rpm: [3.5, 7.5] },
  { id: "uk", label: "United Kingdom", rpm: [2.5, 5.5] },
  { id: "ca", label: "Canada", rpm: [2.5, 5.5] },
  { id: "au", label: "Australia", rpm: [3, 6.5] },
  { id: "de", label: "Germany", rpm: [2.5, 5.5] },
  { id: "ae", label: "UAE", rpm: [1.2, 3] },
  { id: "sa", label: "Saudi Arabia", rpm: [1, 2.5] },
  { id: "in", label: "India", rpm: [0.3, 1.2] },
  { id: "pk", label: "Pakistan", rpm: [0.2, 0.9] },
  { id: "bd", label: "Bangladesh", rpm: [0.2, 0.7] },
  { id: "ph", label: "Philippines", rpm: [0.3, 1] },
];

// Multiplier on the audience range: advertisers pay more to reach some topics
export const NICHES = [
  { id: "general", label: "General / mixed", factor: 1 },
  { id: "finance", label: "Finance, business & crypto", factor: 2.4 },
  { id: "tech", label: "Tech & software", factor: 1.6 },
  { id: "education", label: "Education & how-to", factor: 1.3 },
  { id: "health", label: "Health & fitness", factor: 1.3 },
  { id: "food", label: "Food & cooking", factor: 1 },
  { id: "travel", label: "Travel & lifestyle", factor: 1 },
  { id: "entertainment", label: "Entertainment & comedy", factor: 0.85 },
  { id: "vlogs", label: "Vlogs", factor: 0.85 },
  { id: "gaming", label: "Gaming", factor: 0.75 },
  { id: "music", label: "Music", factor: 0.5 },
  { id: "kids", label: "Kids", factor: 0.4 },
];

// Shorts are paid from a shared pool and earn a small fraction of long-form RPM
export const SHORTS_FACTOR = 0.025;

export const DAYS_PER_MONTH = 30.4;

/** RPM range in USD, or [custom, custom] when the user typed their own RPM. */
export function rpmRange({ audience, niche, shorts, customRpm }) {
  if (Number.isFinite(customRpm) && customRpm > 0) return [customRpm, customRpm];
  const a = AUDIENCES.find((x) => x.id === audience) || AUDIENCES[0];
  const n = NICHES.find((x) => x.id === niche) || NICHES[0];
  const f = n.factor * (shorts ? SHORTS_FACTOR : 1);
  return [a.rpm[0] * f, a.rpm[1] * f];
}

/** Earnings in USD for a number of views and an RPM range. */
export function earnings(views, [low, high]) {
  if (!Number.isFinite(views) || views < 0) return null;
  return [(views / 1000) * low, (views / 1000) * high];
}

/** Daily views needed for a monthly target (USD), using the middle of the RPM range. */
export function viewsForTarget(targetUsd, [low, high]) {
  const mid = (low + high) / 2;
  if (!Number.isFinite(targetUsd) || targetUsd <= 0 || mid <= 0) return null;
  const perDay = targetUsd / DAYS_PER_MONTH;
  return Math.ceil((perDay / mid) * 1000);
}
