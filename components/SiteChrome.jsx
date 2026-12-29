"use client";

/* Sitewide extras mounted once in the root layout:
   - CommandPalette: tool search that opens with "/" or Ctrl/Cmd+K (or the "clx:open-search" event)
   - MobileBottomNav: Home / Search / Tools / Top bar on small screens
   - recent-tool tracking: remembers on-site tools the visitor opened (browser only, no account) */

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, Home, LayoutGrid, ArrowUp, CornerDownLeft } from "lucide-react";
import { siteTools, findTool, pdfTools } from "@/lib/navTools";
import { dropStaleHandoff } from "@/lib/fileHandoff";

/* palette also lists the PDF tools on the sister site (open in a new tab) */
const searchable = [
  ...siteTools,
  ...pdfTools.map((t) => ({ ...t, group: "PDFLinx", external: true })),
];
import "@/styles/SiteChrome.css";

export const RECENT_KEY = "clx-recent-tools";
const RECENT_MAX = 8;

export const openSearch = () => window.dispatchEvent(new Event("clx:open-search"));

export function readRecent() {
  try {
    const list = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
    return Array.isArray(list) ? list.filter((h) => typeof h === "string" && findTool(h)) : [];
  } catch {
    return [];
  }
}

function rememberTool(href) {
  if (!findTool(href)) return;
  try {
    const next = [href, ...readRecent().filter((h) => h !== href)].slice(0, RECENT_MAX);
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    /* storage blocked: skip */
  }
}

const isTyping = (el) =>
  el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable);

function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const [recent, setRecent] = useState([]);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const onKey = (e) => {
      const k = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && k === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "/" && !isTyping(document.activeElement)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("clx:open-search", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("clx:open-search", onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    setQ("");
    setActive(0);
    setRecent(readRecent());
    const t = setTimeout(() => inputRef.current?.focus(), 10);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) {
      const rec = recent.map(findTool).filter(Boolean);
      const rest = searchable.filter((t) => !recent.includes(t.href));
      return [...rec.map((t) => ({ ...t, recent: true })), ...rest];
    }
    const words = term.split(/\s+/);
    return searchable
      .map((t) => {
        const hay = `${t.label} ${t.group} ${t.href.replace(/[/-]/g, " ")}`.toLowerCase();
        if (!words.every((w) => hay.includes(w))) return null;
        const label = t.label.toLowerCase();
        const score = label.startsWith(term) ? 0 : label.includes(term) ? 1 : 2;
        return { ...t, score };
      })
      .filter(Boolean)
      .sort((a, b) => a.score - b.score);
  }, [q, recent]);

  useEffect(() => setActive(0), [q]);

  useEffect(() => {
    listRef.current?.querySelector(`[data-idx="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  if (!open) return null;

  const go = (t) => {
    setOpen(false);
    if (t.external) window.open(t.href, "_blank", "noopener,noreferrer");
    else router.push(t.href);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      go(results[active]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div className="clx-cmd-overlay" onMouseDown={() => setOpen(false)}>
      <div
        className="clx-cmd"
        role="dialog"
        aria-modal="true"
        aria-label="Search tools"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="clx-cmd-head">
          <Search className="clx-cmd-icon" aria-hidden="true" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search a tool, e.g. compress image"
            aria-label="Search tools"
            autoComplete="off"
            spellCheck={false}
          />
          <kbd className="clx-kbd" onClick={() => setOpen(false)}>Esc</kbd>
        </div>

        <ul className="clx-cmd-list" ref={listRef} role="listbox">
          {results.length === 0 && <li className="clx-cmd-empty">No tool found.</li>}
          {results.map((t, i) => {
            const Icon = t.icon;
            return (
              <li key={t.href} role="option" aria-selected={i === active}>
                <Link
                  href={t.href}
                  {...(t.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  data-idx={i}
                  className={`clx-cmd-item${i === active ? " is-active" : ""}`}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setOpen(false)}
                >
                  <span className="clx-cmd-ico" style={{ background: `${t.color}1f`, color: t.color }}>
                    <Icon size={16} />
                  </span>
                  <span className="clx-cmd-label">{t.label}</span>
                  <span className="clx-cmd-group">{t.recent ? "Recent" : t.group}</span>
                  {i === active && <CornerDownLeft size={14} className="clx-cmd-enter" aria-hidden="true" />}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="clx-cmd-foot">
          <span><kbd className="clx-kbd">↑</kbd><kbd className="clx-kbd">↓</kbd> move</span>
          <span><kbd className="clx-kbd">Enter</kbd> open</span>
          <span><kbd className="clx-kbd">/</kbd> or <kbd className="clx-kbd">Ctrl K</kbd> search</span>
        </div>
      </div>
    </div>
  );
}

function MobileBottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  const goTools = () => {
    if (pathname === "/") document.getElementById("tools")?.scrollIntoView({ behavior: "smooth" });
    else router.push("/#tools");
  };

  return (
    <nav className="clx-bottom-nav" aria-label="Quick navigation">
      <Link href="/" className={`clx-bn-item${pathname === "/" ? " is-active" : ""}`}>
        <Home size={20} />
        <span>Home</span>
      </Link>
      <button type="button" className="clx-bn-item" onClick={openSearch}>
        <Search size={20} />
        <span>Search</span>
      </button>
      <button type="button" className="clx-bn-item" onClick={goTools}>
        <LayoutGrid size={20} />
        <span>Tools</span>
      </button>
      <button
        type="button"
        className="clx-bn-item"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUp size={20} />
        <span>Top</span>
      </button>
    </nav>
  );
}

export default function SiteChrome({ trueColorPaths = [] }) {
  const pathname = usePathname();

  /* a file handed over from the homepage drop box only waits for its own tool */
  useEffect(() => {
    if (pathname) dropStaleHandoff(pathname);
  }, [pathname]);

  useEffect(() => {
    if (!pathname) return;
    rememberTool(pathname);
    /* image/colour tools use true-colour dark CSS instead of the filter (lib/darkScope.js) */
    document.documentElement.toggleAttribute("data-clx-true-colors", trueColorPaths.includes(pathname));
  }, [pathname, trueColorPaths]);

  return (
    <>
      <CommandPalette />
      <MobileBottomNav />
    </>
  );
}
