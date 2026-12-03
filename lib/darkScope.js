import { seoData } from "@/lib/seoData";

/* Tools whose page shows photos, colours or drawings the user must judge by eye.
   Dark mode leaves their page body light, because the colour-flip filter used for
   other pages cannot keep vivid colours exact. */
const VISUAL_BASE_TOOLS = new Set([
  "image-compressor", "image-converter", "image-resizer", "image-cropper", "image-to-text",
  "heic-to-jpg", "png-to-jpg", "jfif-to-jpg", "format-converter", "png-to-ico",
  "favicon-generator", "background-remover", "add-watermark", "rotate-flip-image",
  "color-picker", "color-palette-generator", "qr-generator", "signature-maker",
  "youtube-thumbnail", "og-preview-checker", "video-compressor",
]);

/* every URL path (base tools + their variants) that stays light */
export const lightPaths = Object.keys(seoData)
  .filter((slug) => VISUAL_BASE_TOOLS.has(seoData[slug].baseTool || slug))
  .map((slug) => "/" + slug);
