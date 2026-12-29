/* Favorite tools: a list of tool slugs in localStorage (no file names, no file data).
   Every read and write is wrapped, so blocked or broken storage never breaks the page. */

import { findTool } from "@/lib/navTools";

export const FAV_KEY = "clx-favorite-tools";
const FAV_MAX = 24;

const isToolSlug = (s) => typeof s === "string" && /^[a-z0-9-]+$/.test(s) && !!findTool(`/${s}`);

/* Call only after mount (never during render), so server and client HTML match */
export function readFavorites() {
  try {
    const list = JSON.parse(localStorage.getItem(FAV_KEY) || "[]");
    return Array.isArray(list) ? [...new Set(list.filter(isToolSlug))].slice(0, FAV_MAX) : [];
  } catch {
    return [];
  }
}

function saveFavorites(list) {
  try {
    localStorage.setItem(FAV_KEY, JSON.stringify(list));
  } catch {
    /* storage blocked or full: the change still shows until the page is reloaded */
  }
}

/* Returns the new list: removes the slug if present, otherwise adds it first */
export function toggleFavorite(list, slug) {
  if (!isToolSlug(slug)) return list;
  const next = list.includes(slug) ? list.filter((s) => s !== slug) : [slug, ...list].slice(0, FAV_MAX);
  saveFavorites(next);
  return next;
}

export const slugOf = (href) => (typeof href === "string" ? href.replace(/^\//, "") : "");
