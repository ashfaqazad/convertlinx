"use client";

/* Homepage "drop anything" box: drop, choose or paste a file (or text), then pick a tool.
   The file stays in this tab's memory (lib/fileHandoff.js) and is handed to the tool on click. */

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Upload, ShieldCheck, X, FileQuestion, ExternalLink, ChevronDown } from "lucide-react";
import { kindOfFile, kindOfText, suggestionsFor, MAX_TEXT_BYTES } from "@/lib/dropTargets";
import { giveToTool, clearHandoff, scrollBelowHeader } from "@/lib/fileHandoff";
import "@/styles/DropBox.css";

const isTyping = (el) =>
  !!el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable);

const formatBytes = (b) =>
  b < 1024 ? `${b} B` : b < 1048576 ? `${(b / 1024).toFixed(1)} KB` : `${(b / 1048576).toFixed(1)} MB`;

/* plain clicks only: a new tab would not have this tab's memory */
const isPlainClick = (e) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

export default function DropBox() {
  const [item, setItem] = useState(null); // { kind, files, skipped, text, textName, sizeLabel, tooBig }
  const [dragging, setDragging] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const inputRef = useRef(null);
  const zoneRef = useRef(null);
  const dragDepth = useRef(0);

  // after a paste or file pick, bring the box into view if it is off screen
  useEffect(() => {
    if (item) scrollBelowHeader(zoneRef.current, { onlyIfHidden: true });
  }, [item]);

  const takeFiles = async (list) => {
    const all = Array.from(list || []).filter((f) => f && f.size >= 0);
    if (!all.length) return;
    setShowMore(false);
    const kind = kindOfFile(all[0]);
    const files = kind ? all.filter((f) => kindOfFile(f) === kind) : [all[0]];
    const next = {
      kind,
      files,
      skipped: all.length - files.length,
      text: null,
      textName: files[0].name || "file",
      sizeLabel: formatBytes(files.reduce((s, f) => s + f.size, 0)),
      tooBig: false,
    };
    // JSON and text files go into the tool's text box, so read them here
    if (kind === "json" || kind === "text") {
      if (files[0].size > MAX_TEXT_BYTES) next.tooBig = true;
      else {
        try { next.text = await files[0].text(); } catch { next.kind = null; }
      }
    }
    setItem(next);
  };

  const takeText = (text) => {
    const kind = kindOfText(text);
    if (!kind) return;
    setShowMore(false);
    setItem({
      kind,
      files: [],
      skipped: 0,
      text,
      textName: kind === "json" ? "Pasted JSON" : "Pasted text",
      sizeLabel: `${text.length.toLocaleString()} characters`,
      tooBig: false,
    });
  };

  // Ctrl+V / Cmd+V anywhere on the homepage, except while typing in a field
  useEffect(() => {
    const onPaste = (e) => {
      if (isTyping(e.target) || isTyping(document.activeElement)) return;
      const files = Array.from(e.clipboardData?.files || []);
      if (files.length) {
        e.preventDefault();
        takeFiles(files);
        return;
      }
      const text = e.clipboardData?.getData("text/plain") || "";
      if (text.trim()) {
        e.preventDefault();
        takeText(text);
      }
    };
    document.addEventListener("paste", onPaste);
    return () => document.removeEventListener("paste", onPaste);
  }, []);

  const onDragEnter = (e) => {
    if (!Array.from(e.dataTransfer?.types || []).includes("Files")) return;
    e.preventDefault();
    dragDepth.current += 1;
    setDragging(true);
  };
  const onDragOver = (e) => {
    if (!Array.from(e.dataTransfer?.types || []).includes("Files")) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  };
  const onDragLeave = () => {
    dragDepth.current = Math.max(0, dragDepth.current - 1);
    if (!dragDepth.current) setDragging(false);
  };
  const onDrop = (e) => {
    e.preventDefault();
    dragDepth.current = 0;
    setDragging(false);
    takeFiles(e.dataTransfer?.files);
  };

  const reset = () => {
    setItem(null);
    setShowMore(false);
    clearHandoff();
  };

  const s = item?.kind ? suggestionsFor(item.kind) : null;
  const unsupported = item && (!s || (!s.external && !s.tools.length));

  const handOff = (tool) => (e) => {
    if (!isPlainClick(e)) return;
    if (tool.text) {
      giveToTool(tool.slug, { text: item.text });
    } else {
      const files = tool.multi ? item.files : item.files.slice(0, 1);
      giveToTool(tool.slug, { files, extra: item.files.length - files.length });
    }
  };

  const toolLink = (tool) => {
    const Icon = tool.icon;
    const firstOnly = !tool.text && !tool.multi && item.files.length > 1;
    return (
      <Link key={tool.slug} href={tool.href} className="home-drop-tool" onClick={handOff(tool)}>
        <span className="home-drop-tool-icon" style={{ color: tool.color, background: `${tool.color}14` }}>
          <Icon size={18} aria-hidden="true" />
        </span>
        <span className="home-drop-tool-text">
          <span className="home-drop-tool-name">{tool.label}</span>
          {firstOnly && <span className="home-drop-tool-note">Takes the first file only</span>}
        </span>
      </Link>
    );
  };

  return (
    <section className="home-drop" aria-label="Open a file in a tool">
      <div className="home-container">
        <div
          ref={zoneRef}
          className={`home-drop-zone${dragging ? " is-dragging" : ""}${item ? " has-item" : ""}`}
          onDragEnter={onDragEnter}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
        >
          {!item && (
            <div className="home-drop-empty">
              <span className="home-drop-icon" aria-hidden="true"><Upload size={22} /></span>
              <p className="home-drop-title">
                <span className="home-drop-desktop">Drop a file here, paste with Ctrl+V, or</span>
                <span className="home-drop-mobile">Have a file? Open it in the right tool.</span>
              </p>
              <button type="button" className="home-cta-primary home-drop-choose" onClick={() => inputRef.current?.click()}>
                Choose a file
              </button>
              <p className="home-drop-hint">Images, HEIC, video, audio, JSON, text or PDF</p>
            </div>
          )}

          {item && (
            <div className="home-drop-result" aria-live="polite">
              <div className="home-drop-file">
                <span className="home-drop-file-name" title={item.textName}>
                  {item.textName}
                  {item.files.length > 1 && ` + ${item.files.length - 1} more`}
                </span>
                <span className="home-drop-file-meta">
                  {s ? s.label : "Unknown type"} · {item.sizeLabel}
                </span>
                <button type="button" className="home-drop-clear" onClick={reset} aria-label="Remove file and start again">
                  <X size={16} aria-hidden="true" />
                </button>
              </div>

              {item.skipped > 0 && (
                <p className="home-drop-note">
                  {item.skipped} file{item.skipped > 1 ? "s" : ""} of a different type {item.skipped > 1 ? "were" : "was"} left out.
                  Drop {item.skipped > 1 ? "them" : "it"} separately.
                </p>
              )}

              {item.tooBig ? (
                <p className="home-drop-note">
                  This file is over {formatBytes(MAX_TEXT_BYTES)}, too large to open in a text box.
                </p>
              ) : unsupported ? (
                <div className="home-drop-unknown">
                  <FileQuestion size={20} aria-hidden="true" />
                  <p>
                    We don&apos;t have a tool for this file type yet.{" "}
                    <a href="#tools" className="home-drop-browse" onClick={reset}>Browse all tools</a>
                  </p>
                </div>
              ) : s.external ? (
                <div className="home-drop-pdf">
                  <p className="home-drop-note">
                    PDF tools are on our sister site, PDFLinx. You will need to select the file again there.
                  </p>
                  <div className="home-drop-tools">
                    {s.pdf.map((t) => {
                      const Icon = t.icon;
                      return (
                        <a key={t.href} href={t.href} target="_blank" rel="noopener noreferrer" className="home-drop-tool">
                          <span className="home-drop-tool-icon" style={{ color: t.color, background: `${t.color}14` }}>
                            <Icon size={18} aria-hidden="true" />
                          </span>
                          <span className="home-drop-tool-text">
                            <span className="home-drop-tool-name">{t.label}</span>
                          </span>
                          <ExternalLink size={14} className="home-drop-ext" aria-label="opens in a new tab" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <>
                  <p className="home-drop-pick">Open it in:</p>
                  <div className="home-drop-tools">
                    {s.tools.map(toolLink)}
                    {showMore && s.more.map(toolLink)}
                  </div>
                  {s.more.length > 0 && !showMore && (
                    <button type="button" className="home-drop-more" onClick={() => setShowMore(true)}>
                      More tools <ChevronDown size={15} aria-hidden="true" />
                    </button>
                  )}
                </>
              )}
            </div>
          )}

          <p className="home-drop-private">
            <ShieldCheck size={15} aria-hidden="true" /> Your file stays on your device
          </p>

          <input
            ref={inputRef}
            type="file"
            multiple
            className="home-drop-input"
            tabIndex={-1}
            aria-hidden="true"
            onChange={(e) => {
              takeFiles(e.target.files);
              e.target.value = "";
            }}
          />
        </div>
      </div>
    </section>
  );
}
