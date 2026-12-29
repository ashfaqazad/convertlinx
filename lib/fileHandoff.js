"use client";

/* Hands a file (or pasted text) from the homepage drop box to a tool page.

   - Lives only in this tab's memory: never in the URL, localStorage or on a server.
   - One pending item at a time, addressed to one tool slug.
   - The tool takes it once on mount; taking it clears the store.
   - A full page load starts with an empty store, so the tool opens empty as usual.
   - Going anywhere other than the target tool drops the item (see dropStaleHandoff). */

import { useEffect, useRef } from "react";
import { toolArea, toolResult } from "@/lib/dropTargets";

let pending = null; // { slug, files: File[], text: string | null, extra: number }

export function giveToTool(slug, { files = [], text = null, extra = 0 } = {}) {
  pending = { slug, files, text, extra };
  watchUserScroll();
}

/* Did the visitor scroll by hand since the file was handed over? (wheel, touch or scroll keys) */
const SCROLL_KEYS = new Set(["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "]);
let userScrolled = false;
let watching = false;
const onUserScroll = () => { userScrolled = true; };
const onScrollKey = (e) => { if (SCROLL_KEYS.has(e.key) && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName)) userScrolled = true; };
function watchUserScroll() {
  userScrolled = false;
  if (watching || typeof window === "undefined") return;
  watching = true;
  window.addEventListener("wheel", onUserScroll, { passive: true });
  window.addEventListener("touchmove", onUserScroll, { passive: true });
  window.addEventListener("keydown", onScrollKey);
}
function stopWatchingUserScroll() {
  if (!watching) return;
  watching = false;
  window.removeEventListener("wheel", onUserScroll);
  window.removeEventListener("touchmove", onUserScroll);
  window.removeEventListener("keydown", onScrollKey);
}

export function clearHandoff() {
  pending = null;
  stopWatchingUserScroll();
}

/* Called on every route change: keep the item only while we are on (or heading to) its tool */
export function dropStaleHandoff(pathname) {
  if (pending && pathname !== `/${pending.slug}`) clearHandoff();
}

function takeForTool(slug) {
  if (!pending || pending.slug !== slug) return null;
  const item = pending;
  pending = null;
  return item;
}

/* Tool pages: useHandoff("image-compressor", ({ files, text }) => existingHandler(...)).
   The ref makes it run once, also under React Strict Mode, which runs effects twice in dev. */
export function useHandoff(slug, onReceive) {
  const done = useRef(false);
  const cb = useRef(onReceive);
  cb.current = onReceive;

  useEffect(() => {
    if (done.current) return;
    const item = takeForTool(slug);
    if (!item) return;
    done.current = true;
    cb.current(item);
    // bring the tool's card into view once the file has rendered (only for handed-over files,
    // so a tool opened from its URL never scrolls)
    const sel = toolArea(slug);
    const res = toolResult(slug);
    if (res) scrollToResultOnce(res, sel);
    else {
      stopWatchingUserScroll();
      if (sel) setTimeout(() => scrollBelowHeader(document.querySelector(sel)), 250);
    }
  }, [slug]);
}

/* Wait for the tool's preview / progress / result to render and stop moving, then scroll to it once.
   If the visitor scrolls by hand first, or leaves the page, nothing moves. If it never shows up,
   fall back to the tool card after a few seconds. */
function scrollToResultOnce({ result, closest, labelAbove }, areaSel) {
  const path = window.location.pathname;
  const started = Date.now();
  let lastTop = null;
  let stable = 0;

  const find = () => {
    let el = document.querySelector(result);
    if (!el) return null;
    if (closest) el = el.closest(closest) || el;
    if (labelAbove && el.previousElementSibling) el = el.previousElementSibling;
    return el;
  };
  const stop = () => {
    clearInterval(timer);
    stopWatchingUserScroll();
  };
  const tick = () => {
    if (userScrolled || window.location.pathname !== path) return stop();
    const el = find();
    const waited = Date.now() - started;
    if (!el) {
      if (waited > 8000) { stop(); scrollBelowHeader(document.querySelector(areaSel)); }
      return;
    }
    // the block's place on the page must hold still for a moment (images and panels above settle)
    const top = Math.round(el.getBoundingClientRect().top + window.scrollY);
    stable = lastTop !== null && Math.abs(top - lastTop) < 2 ? stable + 1 : 0;
    lastTop = top;
    if (stable >= 3 || waited > 4000) {
      stop();
      scrollBelowHeader(el);
    }
  };
  const timer = setInterval(tick, 100);
}

/* Scroll so `el` sits just under the sticky site header.
   onlyIfHidden: do nothing when el is already fully on screen. Respects reduced motion. */
export function scrollBelowHeader(el, { onlyIfHidden = false } = {}) {
  if (!el || typeof window === "undefined") return;
  const nav = document.querySelector(".clx-nav");
  const navBottom = nav ? Math.max(0, nav.getBoundingClientRect().bottom) : 0;
  const offset = navBottom + 16;
  const rect = el.getBoundingClientRect();
  if (onlyIfHidden && rect.top >= offset && rect.bottom <= window.innerHeight) return;
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: Math.max(0, rect.top + window.scrollY - offset), behavior: reduce ? "auto" : "smooth" });
}

/* A FileList-like event for handlers written as onChange={(e) => ...e.target.files} */
export const fakeFileEvent = (files) => ({ target: { files, value: "" }, preventDefault() {} });
