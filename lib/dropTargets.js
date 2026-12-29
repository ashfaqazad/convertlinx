/* Drop box: which tools can take a dropped / pasted file.
   To add a tool: give it a line in TOOLS (slug from lib/navTools.js), list it under the file kinds
   it really supports in KINDS, and add useHandoff() to its component. */

import { findTool, pdfTools } from "@/lib/navTools";

/* multi: tool takes several files at once; otherwise it gets the first file only.
   area: the tool's card (upload + file + result), scrolled into view when a file arrives.
   result: for tools whose preview / progress / result sits far below the upload box, the page
   waits for that part to render and scrolls to it instead (closest / labelAbove pick the block). */
const TOOLS = {
  "image-compressor":   { multi: true, area: ".ic-tool-card",
                          result: ".ic-tool-card .ic-spinner, .ic-tool-card .ic-preview-card, .ic-tool-card .ic-batch-card",
                          closest: ".py-8, .grid, .ic-batch-card" },
  "image-converter":    { multi: true, area: ".cv-tool-card", result: ".cv-tool-card .border-t" },
  "image-resizer":      { multi: true, area: ".ir-tool-card" },
  "background-remover": { multi: true, area: ".br-tool-card",
                          result: ".br-tool-card .br-progress, .br-tool-card .border-t", closest: ".mt-6, .border-t" },
  "image-to-text":      { multi: true, area: ".it-tool-card" },
  "image-cropper":      { multi: false, area: ".icp-tool-card" },
  "add-watermark":      { multi: false, area: ".aw-tool-card", result: ".aw-preview-wrap", labelAbove: true },
  "rotate-flip-image":  { multi: false, area: ".rfi-tool-card" },
  "heic-to-jpg":        { multi: true, area: ".hj-tool-card" },
  "video-compressor":   { multi: false, area: ".vc-card" },
  "mp4-to-mp3":         { multi: true, area: ".tool-card" },
  "audio-converter":    { multi: true, area: ".tool-card" },
  "json-formatter":     { text: true, area: ".jf-tool-card" },
  "word-counter":       { text: true, area: ".wc-tool-card" },
  "case-converter":     { text: true, area: ".cc-tool-card" },
  "base64-tool":        { text: true, area: ".b64-tool-card" },
};

/* Order = order shown. "more" tools sit behind a "More tools" toggle. */
const KINDS = {
  image: {
    label: "Image",
    tools: ["image-compressor", "image-converter", "image-resizer", "image-cropper", "background-remover", "image-to-text"],
    more: ["add-watermark", "rotate-flip-image"],
  },
  // Formats the converter lists in its own accept list; the other image tools read JPG, PNG and WebP
  gif:  { label: "GIF image",  tools: ["image-converter"] },
  svg:  { label: "SVG image",  tools: ["image-converter"] },
  avif: { label: "AVIF image", tools: ["image-converter"] },
  bmp:  { label: "BMP image",  tools: ["image-converter"] },
  heic: { label: "HEIC photo", tools: ["heic-to-jpg"] },
  // MP4, MOV, WebM, MKV: both video tools accept these
  video: { label: "Video", tools: ["video-compressor", "mp4-to-mp3"] },
  // AVI, 3GP, FLV, WMV, MPEG: only MP4 to MP3 accepts these
  videoOther: { label: "Video", tools: ["mp4-to-mp3"] },
  audio: { label: "Audio", tools: ["audio-converter"] },
  json:  { label: "JSON",  tools: ["json-formatter"] },
  text:  { label: "Text",  tools: ["word-counter", "case-converter", "base64-tool"] },
  pdf:   { label: "PDF",   external: true },
};

const EXT = {
  jpg: "image", jpeg: "image", jfif: "image", png: "image", webp: "image",
  gif: "gif", svg: "svg", avif: "avif", bmp: "bmp",
  heic: "heic", heif: "heic",
  mp4: "video", m4v: "video", mov: "video", webm: "video", mkv: "video",
  avi: "videoOther", "3gp": "videoOther", flv: "videoOther", wmv: "videoOther", mpeg: "videoOther", mpg: "videoOther",
  mp3: "audio", wav: "audio", ogg: "audio", oga: "audio", opus: "audio", m4a: "audio", aac: "audio",
  flac: "audio", wma: "audio", aiff: "audio", aif: "audio", amr: "audio",
  json: "json",
  txt: "text", md: "text", csv: "text", log: "text",
  pdf: "pdf",
};

const MIME = {
  "image/jpeg": "image", "image/png": "image", "image/webp": "image",
  "image/gif": "gif", "image/svg+xml": "svg", "image/avif": "avif", "image/bmp": "bmp",
  "image/heic": "heic", "image/heif": "heic",
  "video/mp4": "video", "video/quicktime": "video", "video/webm": "video", "video/x-matroska": "video",
  "application/json": "json", "text/plain": "text", "text/markdown": "text", "text/csv": "text",
  "application/pdf": "pdf",
};

/* Text files bigger than this are not read into a text box */
export const MAX_TEXT_BYTES = 2 * 1024 * 1024;

const extOf = (name = "") => (name.includes(".") ? name.split(".").pop().toLowerCase() : "");

/* Extension first (HEIC often has an empty MIME type), then MIME type, then broad audio/video */
export function kindOfFile(file) {
  const byExt = EXT[extOf(file.name)];
  if (byExt) return byExt;
  const type = (file.type || "").toLowerCase();
  if (MIME[type]) return MIME[type];
  if (type.startsWith("audio/")) return "audio";
  if (type.startsWith("video/")) return "videoOther";
  return null;
}

export function kindOfText(text) {
  const t = text.trim();
  if (!t) return null;
  if (/^[[{]/.test(t)) {
    try { JSON.parse(t); return "json"; } catch { /* not JSON */ }
  }
  return "text";
}

export const toolArea = (slug) => TOOLS[slug]?.area || null;
export const toolResult = (slug) =>
  TOOLS[slug]?.result ? { result: TOOLS[slug].result, closest: TOOLS[slug].closest, labelAbove: TOOLS[slug].labelAbove } : null;

const toolInfo = (slug) => {
  const nav = findTool(`/${slug}`);
  return nav ? { slug, href: nav.href, label: nav.label, icon: nav.icon, color: nav.color, ...TOOLS[slug] } : null;
};

/* { kind, label, tools: [...], more: [...], external } or null when nothing fits */
export function suggestionsFor(kind) {
  const k = KINDS[kind];
  if (!k) return null;
  if (k.external) return { kind, label: k.label, external: true, tools: [], more: [], pdf: pdfTools.filter((t) => !t.href.endsWith("image-to-pdf")) };
  return {
    kind,
    label: k.label,
    tools: k.tools.map(toolInfo).filter(Boolean),
    more: (k.more || []).map(toolInfo).filter(Boolean),
  };
}
