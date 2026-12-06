"use client";

// Simple cookie consent for visitors in Europe (EU, EEA, UK and the rest of the Europe time zones).
// - Region is guessed from the browser time zone, so a VPN or an unusual device setting can
//   hide it. Showing the banner to everyone would be the stricter option.
// - The choice is stored in localStorage under "cx-consent" ("granted" or "denied").
// - Google Analytics runs in Consent Mode: layout.js sets the default to "denied" for these
//   visitors and this banner updates it. When AdSense is added later, its script must be
//   loaded only when getConsent() returns "granted" for visitors where needsConsent() is true.
import { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "cx-consent";

export function needsConsent() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    return tz.indexOf("Europe/") === 0 || /^Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe)$/.test(tz);
  } catch {
    return false;
  }
}

export function getConsent() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function applyConsent(value) {
  try {
    localStorage.setItem(KEY, value);
  } catch {}
  const state = value === "granted" ? "granted" : "denied";
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      ad_storage: state,
      ad_user_data: state,
      ad_personalization: state,
      analytics_storage: state,
    });
  }
  window.dispatchEvent(new CustomEvent("cx-consent-change", { detail: value }));
}

export default function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (needsConsent() && !getConsent()) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener("cx-open-cookie-settings", reopen);
    return () => window.removeEventListener("cx-open-cookie-settings", reopen);
  }, []);

  if (!open) return null;

  const choose = (value) => {
    applyConsent(value);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-[100] border-t border-slate-300 bg-white p-4 shadow-2xl"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center">
        <p className="flex-1 text-sm leading-6 text-slate-700">
          We use cookies for analytics and, in future, to show ads. You can accept or reject them.
          Rejecting does not stop the tools from working. Read our{" "}
          <Link href="/privacy-policy" className="font-semibold text-blue-700 underline">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => choose("denied")}
            className="rounded-lg border border-slate-400 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => choose("granted")}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
