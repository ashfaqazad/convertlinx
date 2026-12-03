"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { usePathname } from "next/navigation";

import { ChevronDown, Menu, X, Search, Sun, Moon } from "lucide-react";
import { textTools, mediaTools, calcTools, pdfTools } from "@/lib/navTools";

const openSearch = () => window.dispatchEvent(new Event("clx:open-search"));

function ThemeToggle({ className = "" }) {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  const flip = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("clx-theme", next ? "dark" : "light"); } catch {}
    setDark(next);
  };
  return (
    <button
      type="button"
      onClick={flip}
      className={`clx-nav-icon-btn ${className}`}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

// const pdfTools = [
//   { href: "https://pdflinx.com/image-to-pdf",   icon: FileOutput, color: "#EF4444", label: "JPG to PDF"   },
//   { href: "https://pdflinx.com/pdf-to-jpg",     icon: FileInput,  color: "#F97316", label: "PDF to JPG"   },
//   { href: "https://pdflinx.com/compress-pdf",   icon: FileDown,   color: "#EC4899", label: "Compress PDF" },
//   { href: "https://pdflinx.com/sign-pdf",       icon: PenLine,    color: "#8B5CF6", label: "Sign PDF"     },

// ];

// ─────────────────────────────────────────
// TOOL LINK — Desktop
// ─────────────────────────────────────────

function ToolLink({ href, icon: Icon, color, label, external, onClose }) {
  const cls =
    "flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-slate-900/[0.04] transition-all duration-150 group cursor-pointer";

  const inner = (
    <>
      <span
        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: `${color}18` }}
      >
        <Icon size={16} style={{ color }} />
      </span>
      <span className="text-[13px] font-medium text-gray-700 group-hover:text-gray-900 leading-tight">
        {label}
      </span>
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" onClick={onClose} className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} onClick={onClose} className={cls}>
      {inner}
    </Link>
  );
}

// ─────────────────────────────────────────
// SECTION LABEL
// ─────────────────────────────────────────

function SectionLabel({ children }) {
  return (
    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 px-1 mb-2 mt-5 first:mt-0">
      {children}
    </p>
  );
}

// ─────────────────────────────────────────
// DESKTOP DROPDOWN WRAPPER
// ─────────────────────────────────────────

// `wide`: panel is centred on the navbar instead of its button, so a large menu never leaves the screen.
// The wrapper then spans the navbar height, keeping the hover path to the panel unbroken.
function DesktopDropdown({ label, accentFrom, accentTo, open, onOpen, onClose, onClick, width, wide, children }) {
  return (
    <div className={wide ? "flex h-16 items-center" : "relative"} onMouseEnter={onOpen} onMouseLeave={onClose}>
      <button
        type="button"
        onClick={onClick}
        className={`flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 xl:px-3.5 py-2 text-[14px] font-medium transition-colors duration-150 ${
          open
            ? "bg-slate-900/5 text-slate-900"
            : "text-slate-600 hover:bg-slate-900/5 hover:text-slate-900"
        }`}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        {label}
        <ChevronDown
          size={14}
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Invisible bridge keeps the menu open while the pointer crosses the gap */}
      <div
        className={`absolute left-1/2 top-full -translate-x-1/2 transition-all duration-200 origin-top ${
          wide ? "pt-1" : "pt-3"
        } ${open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0"}`}
        style={{ width }}
      >
        <div className="max-h-[calc(100vh-110px)] overflow-y-auto rounded-2xl border border-white/70 bg-white/[0.97] shadow-[0_20px_50px_-12px_rgba(15,23,42,0.25)] ring-1 ring-slate-900/5 backdrop-blur-xl">
          {/* Accent bar */}
          <div
            className="h-[3px]"
            style={{ background: `linear-gradient(to right, ${accentFrom}, ${accentTo})` }}
          />
          {children}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
// MOBILE GROUP
// ─────────────────────────────────────────

function MobileGroup({ title, accentColor, children }) {
  return (
    <details className="group rounded-xl overflow-hidden">
      <summary className="flex justify-between items-center font-semibold text-gray-800 cursor-pointer py-2.5 px-3 rounded-xl hover:bg-gray-50 list-none select-none">
        <span className="flex items-center gap-2.5">
          <span className="w-1.5 h-4 rounded-full" style={{ background: accentColor }} />
          <span className="text-[14px]">{title}</span>
        </span>
        <ChevronDown size={14} className="text-gray-400 group-open:rotate-180 transition-transform duration-200" />
      </summary>
      <div className="pt-1 pb-2 pl-2">{children}</div>
    </details>
  );
}

// ─────────────────────────────────────────
// MOBILE TOOL LINK
// ─────────────────────────────────────────

function MobileToolLink({ href, icon: Icon, color, label, external, onClose }) {
  const cls =
    "flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-gray-50 transition-all duration-150 group";

  const inner = (
    <>
      <span
        className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: `${color}18` }}
      >
        <Icon size={14} style={{ color }} />
      </span>
      <span className="text-[13px] font-medium text-gray-700 group-hover:text-gray-900">{label}</span>
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" onClick={onClose} className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} onClick={onClose} className={cls}>
      {inner}
    </Link>
  );
}

// ─────────────────────────────────────────
// LOGO MARK — two arrows = "convert"
// ─────────────────────────────────────────

function LogoMark({ className = "h-10 w-10" }) {
  // Brand mark "C·X": vector copy of the ConvertLinx logo, sharp at any size (also in /public/logo.svg)
  return (
    <svg viewBox="0 0 512 512" className={className} role="img" aria-label="ConvertLinx logo">
      <defs>
        <radialGradient id="clx-logo-bg" cx="50%" cy="38%" r="65%">
          <stop offset="0" stopColor="#13203F" />
          <stop offset="1" stopColor="#070E1F" />
        </radialGradient>
        <linearGradient id="clx-logo-c" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4FD1FF" />
          <stop offset="1" stopColor="#0A84F0" />
        </linearGradient>
        <filter id="clx-logo-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="10" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <circle cx="256" cy="256" r="252" fill="url(#clx-logo-bg)" />
      <circle cx="256" cy="256" r="238" fill="none" stroke="#1E6FD9" strokeOpacity="0.55" strokeWidth="3" />
      <path d="M 199 191 A 88 88 0 1 0 199 321" fill="none" stroke="url(#clx-logo-c)" strokeWidth="46" strokeLinecap="round" filter="url(#clx-logo-glow)" />
      <circle cx="250" cy="256" r="13" fill="#1AA3FF" filter="url(#clx-logo-glow)" />
      <g stroke="#F3F5F8" strokeWidth="40" strokeLinecap="round">
        <path d="M 292 178 L 388 334" />
        <path d="M 388 178 L 292 334" />
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────
// MAIN NAVBAR
// ─────────────────────────────────────────

export default function Navbar() {
  const [open, setOpen]             = useState(null); // "text" | "media" | "calc" | "pdf" | null
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled]     = useState(false);
  const pathname = usePathname();
  const navRef   = useRef(null);

  useEffect(() => {
    setOpen(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handler = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpen(null);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggle = (key) => setOpen((prev) => (prev === key ? null : key));

  const topLink = (href) =>
    `whitespace-nowrap rounded-full px-2.5 xl:px-3.5 py-2 text-[14px] font-medium transition-colors duration-150 ${
      pathname === href
        ? "bg-indigo-50 text-indigo-700"
        : "text-slate-600 hover:bg-slate-900/5 hover:text-slate-900"
    }`;

  const mobileLink = (href) =>
    `block rounded-xl px-3 py-2.5 text-[14px] font-semibold transition-colors ${
      pathname === href ? "bg-indigo-50 text-indigo-700" : "text-slate-800 hover:bg-slate-900/5"
    }`;

  return (
    <nav
      ref={navRef}
      className={`clx-nav sticky top-0 z-50 border-b backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 ${
        scrolled
          ? "border-slate-200/70 bg-white/70 shadow-[0_1px_20px_-8px_rgba(15,23,42,0.18)]"
          : "border-transparent bg-white/40"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-2.5 lg:gap-2 xl:gap-2.5 lg:mr-2 xl:mr-0">
            <LogoMark className="h-10 w-10 lg:h-9 lg:w-9 xl:h-10 xl:w-10 shrink-0 drop-shadow-[0_4px_12px_rgba(10,132,240,0.35)]" />
            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              Convert<span className="text-indigo-500">Linx</span>
            </span>
          </Link>

          {/* ── DESKTOP NAV ── */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">

            <Link href="/" className={topLink("/")}>
              Home
            </Link>

            {/* Tool menus: each group gets a label and a grid of links */}
            {[
              { key: "text", label: "Text Tools", groups: textTools, from: "#6366F1", to: "#A855F7", cols: "grid-cols-4", width: "min(860px, calc(100vw - 32px))" },
              { key: "media", label: "Image & Media", groups: mediaTools, from: "#06B6D4", to: "#6366F1", cols: "grid-cols-6", width: "min(1120px, calc(100vw - 32px))" },
              { key: "calc", label: "Calculators", groups: calcTools, from: "#15803D", to: "#0369A1", cols: "grid-cols-4", width: "min(860px, calc(100vw - 32px))" },
            ].map((m) => (
              <DesktopDropdown
                key={m.key}
                label={m.label}
                accentFrom={m.from} accentTo={m.to}
                open={open === m.key}
                onOpen={() => setOpen(m.key)}
                onClose={() => setOpen(null)}
                onClick={() => toggle(m.key)}
                wide
                width={m.width}
              >
                <div className="p-4">
                  {m.groups.map((section) => (
                    <div key={section.group} className="mt-4 first:mt-0">
                      <SectionLabel>{section.group}</SectionLabel>
                      <div className={`grid ${m.cols} gap-0.5`}>
                        {section.tools.map((t) => (
                          <ToolLink key={t.href} {...t} onClose={() => setOpen(null)} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </DesktopDropdown>
            ))}

            {/* PDF TOOLS */}
            <DesktopDropdown
              label="PDF Tools"
              accentFrom="#EF4444" accentTo="#F97316"
              open={open === "pdf"}
              onOpen={() => setOpen("pdf")}
              onClose={() => setOpen(null)}
              onClick={() => toggle("pdf")}
              width={260}
            >
              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] font-bold text-red-500 bg-red-50 border border-red-100 px-2.5 py-1 rounded-full">
                    pdflinx.com
                  </span>
                  <span className="text-[10px] text-gray-400">Opens in new tab</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  {pdfTools.map((t) => (
                    <ToolLink key={t.href} {...t} external onClose={() => setOpen(null)} />
                  ))}
                </div>
              </div>
            </DesktopDropdown>

            <Link href="/blog" className={topLink("/blog")}>
              Blog
            </Link>
            <Link href="/about" className={topLink("/about")}>
              About
            </Link>
            <button
              type="button"
              onClick={openSearch}
              className="clx-nav-search ml-1"
              aria-label="Search tools (Ctrl+K)"
            >
              <Search size={15} />
              <span>Search</span>
              <kbd>Ctrl K</kbd>
            </button>
            <ThemeToggle />
            <Link
              href="/contact"
              className={`clx-nav-cta ml-1${pathname === "/contact" ? " is-current" : ""}`}
            >
              Contact
            </Link>

          </div>

          {/* Mobile: search + theme + menu */}
          <div className="lg:hidden flex items-center gap-1">
          <button type="button" onClick={openSearch} className="clx-nav-icon-btn" aria-label="Search tools">
            <Search size={19} />
          </button>
          <ThemeToggle />
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition hover:bg-slate-900/5"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          </div>
        </div>
      </div>

      {/* ── MOBILE MENU ── */}
      {mobileOpen && (
        <div className="clx-nav-mobile lg:hidden max-h-[80vh] overflow-y-auto border-t border-slate-200/60 bg-white/90 backdrop-blur-xl">
          <div className="px-4 py-4 space-y-1">

            <Link href="/" onClick={() => setMobileOpen(false)} className={mobileLink("/")}>
              Home
            </Link>

            {[
              ["Text Tools", "#6366F1", textTools],
              ["Image & Media", "#06B6D4", mediaTools],
              ["Calculators", "#15803D", calcTools],
            ].map(([title, accent, groups]) => (
              <MobileGroup key={title} title={title} accentColor={accent}>
                {groups.map((section) => (
                  <div key={section.group} className="mb-2 mt-1">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 px-3 mb-1">
                      {section.group}
                    </p>
                    {section.tools.map((t) => (
                      <MobileToolLink key={t.href} {...t} onClose={() => setMobileOpen(false)} />
                    ))}
                  </div>
                ))}
              </MobileGroup>
            ))}

            {/* PDF Tools Mobile */}
            <MobileGroup title="PDF Tools" accentColor="#EF4444">
              <div className="flex items-center gap-2 px-3 mb-2 mt-1">
                <span className="text-[10px] font-bold text-red-500 bg-red-50 border border-red-100 px-2 py-0.5 rounded-full">
                  pdflinx.com
                </span>
                <span className="text-[10px] text-gray-400">Opens in new tab</span>
              </div>
              {pdfTools.map((t) => (
                <MobileToolLink key={t.href} {...t} external onClose={() => setMobileOpen(false)} />
              ))}
            </MobileGroup>

            <Link href="/blog" onClick={() => setMobileOpen(false)} className={mobileLink("/blog")}>
              Blog
            </Link>
            <Link href="/about" onClick={() => setMobileOpen(false)} className={mobileLink("/about")}>
              About
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="clx-nav-cta mt-2 block text-center"
            >
              Contact
            </Link>

          </div>
        </div>
      )}
    </nav>
  );
}
