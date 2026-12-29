"use client";

/* Hands a file (or pasted text) from the homepage drop box to a tool page.

   - Lives only in this tab's memory: never in the URL, localStorage or on a server.
   - One pending item at a time, addressed to one tool slug.
   - The tool takes it once on mount; taking it clears the store.
   - A full page load starts with an empty store, so the tool opens empty as usual.
   - Going anywhere other than the target tool drops the item (see dropStaleHandoff). */

import { useEffect, useRef } from "react";

let pending = null; // { slug, files: File[], text: string | null, extra: number }

export function giveToTool(slug, { files = [], text = null, extra = 0 } = {}) {
  pending = { slug, files, text, extra };
}

export function clearHandoff() {
  pending = null;
}

/* Called on every route change: keep the item only while we are on (or heading to) its tool */
export function dropStaleHandoff(pathname) {
  if (pending && pathname !== `/${pending.slug}`) pending = null;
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
  }, [slug]);
}

/* A FileList-like event for handlers written as onChange={(e) => ...e.target.files} */
export const fakeFileEvent = (files) => ({ target: { files, value: "" }, preventDefault() {} });
