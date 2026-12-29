"use client";

/* "Your favorites" and "Recently used" rows under the homepage drop box.
   Both lists come from localStorage, read by HomeContent after mount; an empty list shows nothing. */

import Link from "next/link";
import { Star, Clock } from "lucide-react";
import { findTool } from "@/lib/navTools";

function Row({ label, icon, tools, action }) {
  return (
    <div className="home-recent">
      <span className="home-recent-label">
        {icon} {label}
      </span>
      <div className="home-recent-list">
        {tools.map((t) => {
          const Icon = t.icon;
          return (
            <Link key={t.href} href={t.href} className="home-recent-item">
              <span style={{ color: t.color }}>
                <Icon size={15} aria-hidden="true" />
              </span>
              {t.label}
            </Link>
          );
        })}
      </div>
      {action}
    </div>
  );
}

export default function HomeShortcuts({ favorites, recent, onClearRecent }) {
  const favTools = favorites.map((s) => findTool(`/${s}`)).filter(Boolean);
  const recentTools = recent.map(findTool).filter(Boolean);
  if (!favTools.length && !recentTools.length) return null;

  return (
    <section className="home-shortcuts" aria-label="Your tools">
      <div className="home-container">
        {favTools.length > 0 && (
          <Row
            label="Your favorites"
            icon={<Star className="w-4 h-4" aria-hidden="true" />}
            tools={favTools}
          />
        )}
        {recentTools.length > 0 && (
          <Row
            label="Recently used"
            icon={<Clock className="w-4 h-4" aria-hidden="true" />}
            tools={recentTools}
            action={
              <button type="button" className="home-recent-clear" onClick={onClearRecent} aria-label="Clear recently used tools">
                Clear
              </button>
            }
          />
        )}
      </div>
    </section>
  );
}
