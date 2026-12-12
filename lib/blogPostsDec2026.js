// Blog posts added in December 2026. Each post keeps its FAQs in a `faqs` array:
// the same array is printed in the article and used for the FAQPage schema.
// Screenshots in /public/blog were taken from the real tools with real test files.

import { faqHtml } from "./blogSchema";

const h2 = (t) => `<h2 class="text-2xl font-bold text-gray-800 mt-10 mb-3">${t}</h2>`;
const h3 = (t) => `<h3 class="text-xl font-semibold text-gray-800 mt-6 mb-2">${t}</h3>`;
const ul = (items) => `<ul class="list-disc ml-6 space-y-2">\n${items.map((i) => `  <li>${i}</li>`).join("\n")}\n</ul>`;
const ol = (items) => `<ol class="list-decimal ml-6 space-y-2">\n${items.map((i) => `  <li>${i}</li>`).join("\n")}\n</ol>`;
const a = (href, text) => `<a href="${href}" class="text-teal-600 hover:underline">${text}</a>`;
const fig = (src, w, h, alt, caption) => `<figure class="my-8 max-w-xl mx-auto">
  <img src="/blog/${src}" width="${w}" height="${h}" loading="lazy" decoding="async" alt="${alt}" class="w-full h-auto rounded-xl border border-gray-200 shadow-sm" />
  <figcaption class="text-sm text-gray-500 text-center mt-2">${caption}</figcaption>
</figure>`;
const table = (head, rows) => `<div class="overflow-x-auto">
<table class="w-full text-left border-collapse my-4">
  <thead><tr class="border-b-2 border-gray-200">${head.map((c) => `<th class="py-2 pr-4">${c}</th>`).join("")}</tr></thead>
  <tbody>
${rows.map((r) => `    <tr class="border-b border-gray-100">${r.map((c, i) => `<td class="py-2 pr-4${i === 0 ? " font-semibold" : ""}">${c}</td>`).join("")}</tr>`).join("\n")}
  </tbody>
</table>
</div>`;
const cta = (text, href, label) => `<div class="bg-teal-50 border border-teal-200 rounded-xl p-8 text-center my-12">
  <p class="text-xl font-semibold text-teal-800 mb-4">${text}</p>
  <a href="${href}" class="inline-block bg-teal-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-teal-700 transition shadow-lg">${label} →</a>
</div>

<p class="text-center text-gray-600">
  ${a("/blog", "← Back to all guides")}
</p>`;
const faqSection = (faqs) => `${h2("Frequently asked questions")}\n\n${faqHtml(faqs)}`;

/* ───────────────────────── 1. Video compressor ───────────────────────── */

const videoFaqs = [
  { q: "Is the ConvertLinx video compressor free?", a: "Yes. It is free, needs no sign-up and adds no watermark." },
  { q: "Is my video uploaded to a server?", a: "No. The video is compressed by your own browser. Only the compression engine, about 30 MB, is downloaded once the first time you use the tool." },
  { q: "What is the best setting for email?", a: "Start with Smallest size at 720p, then check the result size against your email limit. Gmail allows 25 MB of attachments and Outlook.com 20 MB. If it is still too big, try 480p or trim the video." },
  { q: "Why did my video barely get smaller?", a: "Videos from chat apps and social sites are often compressed already. Lower the resolution to 720p or 480p, or cut the parts you do not need." },
  { q: "Which video formats can I compress?", a: "MP4, MOV, WebM and MKV files up to 200 MB. The result is saved as an MP4 with H.264 video and AAC audio, which plays on almost every device." },
];

const videoPost = {
  slug: "how-to-compress-video-for-whatsapp-and-email",
  metaDescription: "Video too big for WhatsApp or email? Learn why videos get so large, what the size limits are, and how to compress a video free in your browser.",
  metaTitle: "How to Compress a Video for WhatsApp and Email",
  title: "How to Compress a Video for WhatsApp and Email Without Losing Quality",
  date: "Dec 1, 2026",
  isoDate: "2026-12-01",
  image: "/blog/video-compressor-result.webp",
  description:
    "Video too big for WhatsApp or email? Learn why videos get so large, what the size limits are, and how to compress a video free in your browser, no blurry mess.",
  keywords: ["video compressor online free", "reduce video size online", "compress video for whatsapp", "compress video for email", "make video file smaller"],
  faqs: videoFaqs,
  content: `
<p>You record a one-minute clip on your phone, try to email it, and the app refuses: the file is too large. WhatsApp may cut it short or squeeze it into a blurry version. The video is fine. It simply holds far more data than the app wants to carry.</p>

<p>This guide explains why videos get so big, how the common size limits work, and how to shrink a video for free in your browser while keeping it watchable.</p>

${h2("Why are video files so big?")}

<p>A video is a long series of pictures plus a sound track. Three things decide how much space it takes:</p>

${ul([
  "<strong>Resolution.</strong> A 1080p frame has about 2.1 million pixels, and a 4K frame has about 8.3 million. Modern phones often record in 1080p or 4K by default.",
  "<strong>Bitrate.</strong> This is how much data is stored for each second of video, usually given in megabits per second (Mbps). A higher bitrate keeps more detail and makes a bigger file.",
  "<strong>Length.</strong> File size grows with every second. Roughly, size = bitrate × duration. A video at 8 Mbps uses about 1 MB per second, so one minute comes to about 60 MB.",
])}

<p>Frame rate matters too. A 60 frames-per-second clip has twice as many pictures as a 30 fps clip, although good encoders do not need twice the data for it.</p>

${h2("Size limits for WhatsApp and email")}

<p>Before you compress, find out how small the file needs to be.</p>

${ul([
  "<strong>Gmail:</strong> Google's Gmail Help says you can send up to 25 MB in attachments. If you go over, Gmail puts the file in Google Drive and adds a link instead.",
  "<strong>Outlook.com:</strong> Microsoft Support gives a 20 MB limit for the whole message, including the attachment.",
  "<strong>Work email:</strong> company accounts can have a different limit set by the administrator, so check with your IT team.",
  "<strong>WhatsApp:</strong> the limit depends on the app, your device and sometimes your connection, and it has changed over the years. WhatsApp's own Help Center has the current numbers. If WhatsApp says a video is too long or too large, compress it, lower the resolution or trim it.",
])}

<p>Leave a little room under any limit. Email systems encode attachments in a way that makes them a bit larger in transit, so a file just under the limit can still fail.</p>

${h2("How to compress a video with ConvertLinx")}

<p>The ${a("/video-compressor", "ConvertLinx Video Compressor")} works inside your browser. Your video is not uploaded to a server, which matters for family clips and work recordings.</p>

${ol([
  "Open the Video Compressor and click the upload area, or drag a video into it. MP4, MOV, WebM and MKV files up to 200 MB are accepted.",
  "Choose a compression level: <strong>High quality</strong>, <strong>Balanced</strong> or <strong>Smallest size</strong>.",
  "Optionally pick a lower resolution, such as 720p or 480p.",
  "Click <strong>Compress video</strong> and keep the tab open while it works. The first time, the compression engine (about 30 MB) is downloaded once.",
  "Check the original and compressed sizes, preview the result, then click <strong>Download compressed MP4</strong>.",
])}

${fig("video-compressor-upload-settings.webp", 970, 607, "ConvertLinx Video Compressor with an 8.7 MB MP4 file added, Smallest size selected and 720p resolution chosen", "Step 1: add your video, pick a compression level and, if needed, a lower resolution.")}

${fig("video-compressor-result.webp", 970, 854, "Video compression result on ConvertLinx showing the original size of 8.7 MB, the compressed size of 343 KB, a preview player and a download button", "Step 2: compare the sizes, preview the video and download the MP4.")}

<p>In our test we used a 6-second 1080p clip of 8.7 MB, recorded at a deliberately high bitrate. With Smallest size and 720p it came out at 343 KB, as an MP4 at 1280 × 720. That was a computer-generated test pattern, which compresses very well. A real phone video usually saves less, especially if it was already compressed.</p>

${h2("Quality vs size: which setting to choose")}

${table(
  ["Setting", "What it does", "Good for"],
  [
    ["High quality", "Light compression, picture looks almost unchanged", "Videos you will edit again or show on a big screen"],
    ["Balanced", "Medium compression", "Most everyday videos"],
    ["Smallest size", "Strong compression, slightly softer picture", "Email attachments and chat apps"],
    ["720p or 480p", "Fewer pixels in every frame", "Phone videos shot in 1080p or 4K"],
  ]
)}

<p>A few tips that make the biggest difference:</p>

${ul([
  "<strong>Lower the resolution first.</strong> Most people watch shared videos on a phone, where 720p looks sharp. Going from 1080p to 720p cuts the pixel count by more than half.",
  "<strong>Trim before you compress.</strong> Removing ten seconds you do not need saves more than any setting.",
  "<strong>Do not compress the same file again and again.</strong> Each round throws away a little more detail. Always work from the original.",
  "<strong>The tool never upscales.</strong> Choosing 1080p for a 720p video keeps it at 720p.",
])}

${h2("Common problems and fixes")}

${ul([
  "<strong>The result is not much smaller:</strong> the video was probably compressed already. Choose Smallest size with 720p or 480p.",
  "<strong>It is slow:</strong> compression runs on your own device, so long Full HD videos can take several minutes. Keep the tab open, or lower the resolution.",
  "<strong>It fails on a phone:</strong> very large files can run out of memory on older phones. The tool warns about videos over 50 MB on mobile. Try a computer instead.",
  `<strong>You only need the sound:</strong> use ${a("/mp4-to-mp3", "MP4 to MP3")} to keep just the audio, which is much smaller.`,
])}

${faqSection(videoFaqs)}

${h2("Final thoughts")}

<p>A video is large because of its resolution, bitrate and length, so those are the three things to reduce. For most people, Smallest size at 720p is enough to get under an email or chat limit with a picture that still looks good on a phone. If you send photos as well, the ${a("/image-compressor", "Image Compressor")} does the same job for pictures, and our guide to ${a("/blog/compress-images-without-losing-quality", "compressing images without losing quality")} explains the settings. For audio, see ${a("/blog/convert-mp4-to-mp3-audio-converter-guide", "how to convert MP4 to MP3")}.</p>

${cta("Make your video small enough for email or chat, free and without uploading it.", "/video-compressor", "Open the Video Compressor")}
`,
};

/* ───────────────────────── 2. Favicon / PNG to ICO ───────────────────────── */

const faviconFaqs = [
  { q: "What size should a favicon be?", a: "Use a 16, 32 and 48 pixel favicon.ico for browser tabs, a 180 × 180 apple-touch-icon for iPhones and iPads, and 192 × 192 and 512 × 512 PNGs for Android and web apps." },
  { q: "Do I still need a favicon.ico file?", a: "It is still the safest default. Some browsers and tools request /favicon.ico automatically, and one ICO file can hold several sizes." },
  { q: "Can I use a PNG as a favicon?", a: "Yes. Modern browsers accept PNG favicons through a link tag. Many sites provide both a PNG and an ICO file." },
  { q: "Why is my new favicon not showing?", a: "Browsers cache favicons strongly. Check the file path in your HTML, then open the site in a private window or clear the browser cache." },
  { q: "Is my logo uploaded when I make a favicon?", a: "No. The PNG to ICO converter and the Favicon Generator both process your image in the browser." },
];

const faviconPost = {
  slug: "png-to-ico-favicon-sizes-guide",
  title: "How to Make a Favicon: PNG to ICO and the Right Sizes",
  date: "Dec 3, 2026",
  isoDate: "2026-12-03",
  image: "/blog/favicon-generator-result-html.webp",
  description:
    "What a favicon is, ICO vs PNG vs SVG, the favicon sizes you need from 16 to 512 px, the HTML link code, and how to turn a PNG into an ICO file for free.",
  keywords: ["png to ico", "favicon size", "how to make a favicon", "favicon sizes", "apple touch icon size", "favicon html code"],
  faqs: faviconFaqs,
  content: `
<p>A favicon is the small icon in a browser tab, next to a bookmark and in the browser history. It is tiny, but a missing favicon makes a site look unfinished, and a blurry one makes a brand look careless. Making one properly takes a few minutes once you know which files and sizes are needed.</p>

${h2("What is a favicon?")}

<p>The word comes from "favourites icon", from the days when bookmarks were called favourites. Today the same small image appears in several places: browser tabs, bookmarks, the address bar on some browsers, the home screen when someone saves your site on a phone, and sometimes next to your site's name in search results.</p>

<p>Each of those places shows the icon at a different size, which is why one image file is not enough.</p>

${h2("ICO vs PNG vs SVG")}

${table(
  ["Format", "What it is", "Best use"],
  [
    ["ICO", "A container that can hold several sizes in one file", "The classic favicon.ico at the root of your site"],
    ["PNG", "One image at one size, with transparency", "Apple touch icon and Android or web app icons"],
    ["SVG", "A vector drawing that scales to any size", "A sharp tab icon in browsers that support it"],
  ]
)}

<p>A practical setup uses all three ideas: a favicon.ico with small sizes for maximum compatibility, PNG files for phones and web apps, and optionally an SVG. Support for SVG favicons differs between browsers, so do not rely on SVG alone.</p>

${h2("The favicon sizes you need")}

${ul([
  "<strong>16 × 16 and 32 × 32:</strong> browser tabs and bookmarks. 32 px is used on high-density screens.",
  "<strong>48 × 48:</strong> commonly included in favicon.ico and used for Windows site shortcuts.",
  "<strong>180 × 180:</strong> the apple-touch-icon, shown when someone adds your site to an iPhone or iPad home screen.",
  "<strong>192 × 192 and 512 × 512:</strong> listed in the web app manifest and used by Android and installed web apps. 512 px is also used for splash screens.",
])}

<p>Start from a square image of at least 512 × 512 pixels. Shrinking a large, simple logo gives sharp results; enlarging a small one does not.</p>

${h2("The HTML code")}

<p>Put these lines inside the <code>&lt;head&gt;</code> of every page, and the files in the root folder of your site:</p>

<pre class="bg-gray-900 text-green-200 text-sm rounded-xl p-4 overflow-x-auto"><code>&lt;link rel="icon" href="/favicon.ico" sizes="any"&gt;
&lt;link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png"&gt;
&lt;link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png"&gt;
&lt;link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"&gt;
&lt;link rel="manifest" href="/site.webmanifest"&gt;</code></pre>

<p>The manifest file lists the 192 and 512 pixel icons. The ConvertLinx Favicon Generator writes this file and the HTML for you.</p>

${h2("Method 1: Convert a PNG to ICO")}

<p>Use the ${a("/png-to-ico", "PNG to ICO converter")} when you only need the favicon.ico file.</p>

${ol([
  "Upload your square PNG logo.",
  "Choose a preset. <strong>Favicon (16, 32, 48)</strong> is right for websites. Windows (16, 32, 48, 256), All sizes, and single 32 × 32 or 256 × 256 presets are also available, or you can tick sizes yourself.",
  "If the image is not square, choose <strong>Fit (keep full image)</strong> or <strong>Crop to square</strong>.",
  "Check the previews and click <strong>Download .ico</strong>. The tool also shows the HTML line to copy.",
])}

${fig("png-to-ico-sizes-and-download.webp", 700, 873, "ConvertLinx PNG to ICO converter with a 512 by 512 PNG logo loaded, the Favicon preset with 16, 32 and 48 pixel sizes selected, previews and a Download .ico button", "A 512 × 512 PNG turned into a favicon.ico with three sizes. In our test the ICO file was 3.3 KB.")}

${h2("Method 2: Generate the full favicon set")}

<p>For a complete website setup, the ${a("/favicon-generator", "Favicon Generator")} creates every PNG size at once.</p>

${ol([
  "Upload a square logo, ideally 512 × 512 pixels or larger. Non-square images are centre-cropped.",
  "Click <strong>Generate All Favicons</strong>.",
  "Download everything as a ZIP. It contains 16, 32, 48, 96, 180, 192 and 512 pixel PNGs and a site.webmanifest file.",
  "Copy the HTML code shown under the icons into your page head.",
])}

${fig("favicon-generator-upload.webp", 700, 345, "ConvertLinx Favicon Generator with a logo uploaded and the Generate All Favicons button", "Step 1: upload your logo.")}

${fig("favicon-generator-result-html.webp", 634, 676, "Favicon Generator results showing icons from 16 by 16 to 512 by 512 pixels, a Download All ZIP button and the HTML link code", "Step 2: download the ZIP and copy the HTML.")}

${h2("How to test your favicon")}

<p>Upload the files and the HTML, then open your site in a private browser window so the old icon is not taken from the cache. Check the tab, then bookmark the page and look at the bookmark bar. On a phone, use the browser's share menu to add the site to the home screen and see whether your 180 or 192 pixel icon appears. You can also open <code>yoursite.com/favicon.ico</code> directly: if the browser shows a 404 page instead of your icon, the file is not in the root folder. Finally, view the page source and make sure every <code>href</code> in your link tags points to a file that really exists.</p>

${h2("Common mistakes")}

${ul([
  "<strong>Too much detail.</strong> At 16 pixels, text and thin lines disappear. Use a bold symbol or one or two letters.",
  "<strong>A non-square source.</strong> Stretched icons look wrong. Crop to a square first.",
  "<strong>Wrong file path.</strong> If the HTML points to /favicon.ico, the file must be in the root folder, not in /images.",
  "<strong>Forgetting the apple-touch-icon.</strong> Without it, a saved home screen shortcut may show a screenshot or a plain letter instead of your logo.",
  "<strong>Transparent apple-touch icon.</strong> Home screen icons look best on a solid background colour, so add one to the 180 px version.",
  "<strong>Testing in a cached browser.</strong> Favicons are cached aggressively. Use a private window to see the new one.",
])}

${faqSection(faviconFaqs)}

${h2("Final thoughts")}

<p>A good favicon setup is a favicon.ico with 16, 32 and 48 pixel images, a 180 pixel apple-touch-icon, and 192 and 512 pixel PNGs in a manifest. Start from a simple square logo and let the tools do the resizing. Need the logo in another format first? The ${a("/image-converter", "Image Converter")} handles that, and the ${a("/background-remover", "Background Remover")} gives you a transparent PNG. While you are setting up your site, our guide to ${a("/blog/open-graph-tags-social-preview-checker", "Open Graph tags")} covers the preview image people see when your link is shared.</p>

${cta("Turn your PNG logo into a favicon.ico in seconds, free.", "/png-to-ico", "Open PNG to ICO")}
`,
};

/* ───────────────────────── 3. Electronic vs digital signature ───────────────────────── */

const signatureFaqs = [
  { q: "Is a drawn signature image a digital signature?", a: "No. A drawn or typed signature saved as an image is an electronic signature. A digital signature uses a certificate and cryptography to prove who signed and that the file has not changed." },
  { q: "Are electronic signatures legally valid?", a: "Many countries have laws that recognise them, such as the ESIGN Act in the United States and the eIDAS Regulation in the European Union. Rules differ by country and by type of document, so check what applies to you." },
  { q: "When do I need a digital signature instead?", a: "When the receiver asks for a certificate-based signature, for example some government, tax, banking or court filings, or when you need proof that a document was not changed after signing." },
  { q: "Can I add the ConvertLinx signature to a PDF?", a: "Yes. Download the transparent PNG and place it on the PDF with any PDF editor that lets you add an image." },
  { q: "Is my signature uploaded or stored?", a: "No. The Signature Maker runs in your browser, and nothing is stored on our server." },
];

const signaturePost = {
  slug: "electronic-signature-vs-digital-signature",
  metaTitle: "Electronic Signature vs Digital Signature Explained",
  title: "Electronic Signature vs Digital Signature: What's the Difference?",
  date: "Dec 3, 2026",
  isoDate: "2026-12-03",
  image: "/blog/signature-maker-typed-styles.webp",
  description:
    "Electronic signature vs digital signature explained: what each one is, how they differ, when to use which, and how each works on PDFs and online forms.",
  keywords: ["electronic signature vs digital signature", "difference between electronic and digital signature", "what is a digital signature", "e-signature", "sign pdf online"],
  faqs: signatureFaqs,
  content: `
<p>People use "electronic signature" and "digital signature" as if they mean the same thing. They do not. One is about showing that you agree to something. The other is about proving, with mathematics, who signed and that nothing changed afterwards. Knowing the difference helps you pick the right one and avoid having a document rejected.</p>

${h2("What is an electronic signature?")}

<p>An electronic signature is any electronic way of showing that a person agrees to a document. That covers a lot:</p>

${ul([
  "A picture of your handwritten signature placed on a PDF",
  "Your name typed in a cursive style",
  "Ticking an \"I agree\" box or clicking a Sign button",
  "Drawing your signature with a finger on a phone screen",
])}

<p>An electronic signature is about intent. It is quick and familiar, but the image itself does not prove who added it, and it does not show whether the document was edited afterwards. That is why important e-signature services also keep records such as email addresses, time stamps and an audit trail.</p>

${h2("What is a digital signature?")}

<p>A digital signature is a specific technical method. It uses a pair of cryptographic keys and a digital certificate, usually issued by a certificate authority that has checked the signer's identity.</p>

${ol([
  "The software creates a unique fingerprint (a hash) of the document.",
  "The fingerprint is locked with the signer's private key, and the signer's certificate is attached.",
  "Anyone opening the file can check it with the matching public key.",
  "If even one character of the document changes, the check fails and the reader is warned.",
])}

<p>So a digital signature shows <strong>who</strong> signed, through the certificate, and <strong>that the document has not changed</strong> since it was signed.</p>

${h2("The difference at a glance")}

${table(
  ["", "Electronic signature", "Digital signature"],
  [
    ["What it is", "Any electronic sign of agreement", "A cryptographic seal based on a certificate"],
    ["Proves identity", "Not by itself", "Yes, through the certificate"],
    ["Detects changes", "No", "Yes, any change breaks it"],
    ["Needs a certificate", "No", "Yes"],
    ["Effort", "Seconds", "Needs a certificate and signing software"],
    ["Typical use", "Everyday forms, offer letters, delivery notes", "Official filings, high-value contracts, tamper-proof records"],
  ]
)}

<p>A digital signature is a type of electronic signature, but not every electronic signature is digital.</p>

${h2("Which one should you use?")}

<p>Use an <strong>electronic signature</strong> for everyday paperwork where the other side simply needs your agreement: a rental form, a school permission slip, a freelance quote, an internal approval or a delivery receipt.</p>

<p>Use a <strong>digital signature</strong> when the receiver asks for one, or when the document must be provably unchanged. Some government portals, tax systems, banks and courts require certificate-based signatures, and they will tell you which certificate provider they accept.</p>

<p>On the legal side, many countries recognise electronic signatures in law, for example the ESIGN Act in the United States and the eIDAS Regulation in the European Union. Laws often treat some documents differently, such as wills or property papers, and the rules vary between countries. If the stakes are high, follow the instructions of the organisation you are sending the document to, or ask a lawyer.</p>

${h2("Examples with PDFs and online forms")}

${ul([
  "<strong>Signing a job offer PDF:</strong> place an image of your signature on the signature line, save, and email it back. That is an electronic signature, and for most offer letters it is all that is needed.",
  "<strong>An online form:</strong> typing your name and ticking \"I confirm the above is correct\" is also an electronic signature.",
  "<strong>A certificate-signed PDF:</strong> when a PDF is digitally signed, PDF readers that support certificates show a signature panel saying whether the signature is valid and whether the document has changed since signing.",
])}

${h2("Create an electronic signature with ConvertLinx")}

<p>The ${a("/signature-maker", "ConvertLinx Signature Maker")} creates an electronic signature image. It does not create a certificate-based digital signature.</p>

${ol([
  "Open the Signature Maker and choose <strong>Draw / Upload</strong>.",
  "Draw your signature with a mouse, finger or stylus, or upload a photo of your signature on white paper and let the tool remove the background.",
  "Or open the <strong>Type</strong> tab, enter your name and pick one of six handwriting styles.",
  "Choose a pen colour and click <strong>Download PNG</strong>. You get a transparent PNG, trimmed to the ink.",
])}

${fig("signature-maker-draw.webp", 604, 980, "ConvertLinx Signature Maker with a signature drawn on the canvas, pen colour options and a Download PNG button", "Draw your signature with a mouse or finger.")}

${fig("signature-maker-typed-styles.webp", 604, 1064, "ConvertLinx Signature Maker Type tab with the name Ayesha Khan shown in six handwriting styles", "Or type your name and choose a handwriting style.")}

<p>Everything happens in your browser, and your signature is not uploaded. For more ways to use the PNG, read our step-by-step guide to ${a("/blog/create-digital-signature-online-free", "creating a signature online for free")}.</p>

${h2("Keep your signature image safe")}

${ul([
  "Do not post your signature image publicly. Anyone can copy a picture.",
  "Save signed documents as PDF so the signature cannot be moved easily.",
  "For sensitive agreements, use a signing method with an audit trail or a certificate.",
])}

${faqSection(signatureFaqs)}

${h2("Final thoughts")}

<p>An electronic signature shows agreement, and a digital signature adds proof of identity and protection against changes. For everyday forms, a clean signature image is usually enough, and you can make one free with the ${a("/signature-maker", "Signature Maker")}. When a document needs to be sent as a PDF, ${a("/text-to-pdf", "Text to PDF")} can turn plain text into one, and our ${a("/blog/best-free-pdf-tools-online", "guide to free PDF tools")} lists editors for placing your signature.</p>

${cta("Make a transparent signature PNG for your forms, free and private.", "/signature-maker", "Open the Signature Maker")}
`,
};

/* ───────────────────────── 4. MP4 to MP3 ───────────────────────── */

const mp3Faqs = [
  { q: "Is converting MP4 to MP3 free on ConvertLinx?", a: "Yes. It is free, with no sign-up and no watermark." },
  { q: "Which bitrate should I choose?", a: "128 kbps for speech, lectures and podcasts, 192 kbps for most music, and 320 kbps for the highest quality. 64 kbps is fine for voice notes." },
  { q: "Will 320 kbps make the sound better than the original?", a: "No. A higher bitrate cannot add detail that was not in the video. It only makes the file larger." },
  { q: "Can I convert several videos at once?", a: "Yes. You can add up to 10 videos at a time, each up to 100 MB." },
  { q: "Is it legal to convert a video to MP3?", a: "Converting your own recordings, or content you have permission to use, is fine. Downloading or converting copyrighted music or videos without permission can break copyright law and the terms of the site you got it from." },
];

const mp3Post = {
  slug: "convert-mp4-to-mp3-audio-converter-guide",
  metaDescription: "Convert MP4 to MP3 online for free and keep only the sound. Learn MP3 vs WAV vs AAC, what bitrate means, which quality to pick and how to convert.",
  metaTitle: "How to Convert MP4 to MP3 Online Free",
  title: "How to Convert MP4 to MP3 Online (and Pick the Right Audio Format)",
  date: "Dec 5, 2026",
  isoDate: "2026-12-05",
  image: "/blog/mp4-to-mp3-result.webp",
  description:
    "Convert MP4 to MP3 online for free and keep only the sound. Learn MP3 vs WAV vs AAC, what bitrate means, which quality to pick and how to convert step by step.",
  keywords: ["mp4 to mp3", "audio converter online", "convert mp4 to mp3", "extract audio from video", "mp3 vs wav", "audio bitrate"],
  faqs: mp3Faqs,
  content: `
<p>Sometimes you only need the sound from a video: a lecture to listen to on the way to work, a voice recording from a phone video, an interview for transcription, or the music from your own performance. Keeping the whole video wastes space. Converting it to an MP3 keeps the audio and drops the picture.</p>

${h2("Why convert MP4 to MP3?")}

<p>An MP4 file is a container. It usually holds a video track and an audio track together. Extracting the audio gives you a much smaller file that plays in any music app, car stereo or podcast player.</p>

${ul([
  "Listen to recorded classes, sermons or meetings without keeping the screen on",
  "Send a recording as a voice file that is quick to share",
  "Prepare audio for transcription or editing",
  "Save storage on your phone",
])}

${h2("MP3 vs WAV vs AAC: which format?")}

${table(
  ["Format", "Type", "File size", "Best for"],
  [
    ["MP3", "Compressed (lossy)", "Small", "Sharing and playing anywhere"],
    ["AAC / M4A", "Compressed (lossy)", "Small, often better quality than MP3 at the same bitrate", "Apple devices and modern apps"],
    ["WAV", "Uncompressed", "Very large", "Editing and archiving"],
    ["OGG", "Compressed (lossy)", "Small", "Games, web apps and some Android apps"],
  ]
)}

<p>"Lossy" means the format removes sound details that most people do not notice, to make the file smaller. WAV keeps everything, which is why editors like it and why it is so large. For everyday listening, MP3 is the safest choice because almost everything plays it.</p>

${h2("What is bitrate?")}

<p>Bitrate is how much data is used for each second of sound, measured in kilobits per second (kbps). Higher bitrate means better quality and a bigger file. You can estimate the size of an MP3 from its bitrate:</p>

${ul([
  "128 kbps is about 0.96 MB per minute",
  "192 kbps is about 1.44 MB per minute",
  "320 kbps is about 2.4 MB per minute",
  "Uncompressed CD-quality WAV (1,411 kbps) is about 10.6 MB per minute",
])}

<p>A higher bitrate cannot add quality that was never there. If the sound in your video was recorded on a phone in a noisy room, 320 kbps simply gives you a larger file of the same sound.</p>

${h2("How to convert MP4 to MP3 with ConvertLinx")}

${ol([
  `Open the ${a("/mp4-to-mp3", "MP4 to MP3 converter")}.`,
  "Drop in your videos or click to choose them. MP4, MOV, MKV, WebM, AVI, 3GP and more work, up to 100 MB each and 10 files at a time.",
  "Choose a quality: Smallest (64 kbps), Speech (128 kbps), Music (192 kbps) or Best (320 kbps).",
  "Keep Stereo, or choose Mono for voice recordings to make the file about half the size.",
  "Click <strong>Convert to MP3</strong>, then <strong>Download MP3</strong>.",
])}

${fig("mp4-to-mp3-upload-quality.webp", 970, 450, "ConvertLinx MP4 to MP3 converter with a video file added and the Music 192 kbps quality selected", "Step 1: add your video and choose a quality.")}

${fig("mp4-to-mp3-result.webp", 970, 472, "MP4 to MP3 result on ConvertLinx: an 8.7 MB video converted to a 143 KB MP3 with a Download MP3 button", "Step 2: download the MP3.")}

<p>The conversion runs in your browser, so the video is not uploaded. The first time, the converter downloads its engine (about 30 MB) once. In our test, a 6-second, 8.7 MB MP4 became a 143 KB MP3 at 192 kbps and 44.1 kHz, which matches the size you would expect from the bitrate.</p>

${h3("Need WAV, AAC, M4A or OGG instead?")}

<p>Use the ${a("/audio-converter", "Audio Converter")}. It converts audio files between MP3, WAV, OGG, M4A and AAC, which is handy when an editor wants WAV or an iPhone app prefers M4A.</p>

${h2("Tips for better audio files")}

${ul([
  "Choose 128 kbps for speech. Voices do not need more, and the files stay small.",
  "Choose Mono for a single speaker. Stereo only helps when the left and right channels are different.",
  "Convert from the original video, not from a copy that was already compressed by a chat app.",
  "Rename the MP3 straight away with a clear title, so it is easy to find in a music app.",
])}

${h2("Mono or stereo?")}

<p>Stereo stores two channels, left and right, so music and films can place instruments and sounds on different sides. A recording of one person talking usually has the same sound in both channels, so stereo only doubles the size without making it sound any different. Choosing Mono in the converter mixes the two channels into one and makes the file about half the size at the same bitrate. Use Mono for lectures, interviews, voice notes and sermons. Keep Stereo for music, concerts and anything recorded with a proper stereo microphone. If you are unsure, convert a short clip both ways and listen on headphones before converting a long recording.</p>

${h2("A note on copyright")}

<p>Only convert videos you made yourself or have permission to use, such as your own recordings, lectures you are allowed to keep, or content released under a licence that allows it. Converting copyrighted songs, films or videos from streaming sites without permission can break copyright law and the site's terms of use.</p>

${faqSection(mp3Faqs)}

${h2("Final thoughts")}

<p>MP3 at 128 or 192 kbps is the best choice for most people: small, clear and playable everywhere. Use WAV only when you plan to edit, and let the Audio Converter handle other formats. If you need to keep the video but make it smaller, see our guide on ${a("/blog/how-to-compress-video-for-whatsapp-and-email", "compressing a video for WhatsApp and email")}. To turn written text into audio instead, try the ${a("/text-to-speech", "Text to Speech")} tool and our ${a("/blog/free-text-to-speech-converter-online", "text to speech guide")}.</p>

${cta("Keep the sound, drop the video. Convert MP4 to MP3 free in your browser.", "/mp4-to-mp3", "Open MP4 to MP3")}
`,
};

/* ───────────────────────── 5. Open Graph ───────────────────────── */

const ogFaqs = [
  { q: "What are Open Graph tags?", a: "They are meta tags in a page's HTML head, such as og:title, og:description, og:image and og:url, that tell social apps what title, text and image to show when the link is shared." },
  { q: "What size should an og:image be?", a: "1200 × 630 pixels is a widely used size for large link previews. Use a JPG or PNG, keep important text away from the edges, and use an absolute URL." },
  { q: "Why does my old preview still show?", a: "Social platforms cache link previews. After fixing your tags, ask the platform to fetch the page again, for example with Facebook's Sharing Debugger or LinkedIn's Post Inspector." },
  { q: "Does the ConvertLinx checker fetch my URL?", a: "No. You paste the HTML of your page, or just its head section, and the checker reads the tags and draws the previews in your browser." },
  { q: "Do Open Graph tags help SEO?", a: "They do not directly change search rankings, but a clear preview makes people more likely to click a shared link." },
];

const ogPost = {
  slug: "open-graph-tags-social-preview-checker",
  metaTitle: "Open Graph Tags: How to Check Your Social Preview",
  title: "Open Graph Tags Explained: How to Check Your Social Media Preview",
  date: "Dec 5, 2026",
  isoDate: "2026-12-05",
  image: "/blog/og-preview-checker-result.webp",
  description:
    "What Open Graph tags are, the og tags every page needs, the right og:image size, and how to check your Facebook, WhatsApp, LinkedIn and X link preview.",
  keywords: ["open graph checker", "og tag checker", "open graph tags", "og image size", "social media preview", "link preview checker"],
  faqs: ogFaqs,
  content: `
<p>You share a link to your new page, and the preview shows the wrong picture, no picture at all, or a title cut off halfway. Usually the page is fine. What is missing is a handful of lines in its HTML called Open Graph tags.</p>

${h2("What are Open Graph tags?")}

<p>Open Graph is a set of meta tags that Facebook introduced so any web page could describe itself when shared. Today WhatsApp, LinkedIn, Slack, Discord, Telegram and many other apps read the same tags. When someone pastes your link, the app fetches your page, reads these tags and builds a card with a title, description and image.</p>

<p>If the tags are missing, each app guesses. It might use your page title, the first image it finds, or nothing at all.</p>

${h2("The tags every page needs")}

${table(
  ["Tag", "What it controls", "Tip"],
  [
    ["og:title", "The headline in the preview", "Clear and short, about 60 characters or less"],
    ["og:description", "The line of text under the title", "One or two sentences that make people want to click"],
    ["og:image", "The preview picture", "Absolute URL, about 1200 × 630 px"],
    ["og:url", "The canonical address of the page", "The same URL as your canonical link"],
    ["og:type", "The kind of content", "website for most pages, article for blog posts"],
    ["twitter:card", "The card style on X", "summary_large_image for a big image"],
  ]
)}

<p>Here is what they look like in a page's head:</p>

<pre class="bg-gray-900 text-green-200 text-sm rounded-xl p-4 overflow-x-auto"><code>&lt;meta property="og:title" content="Static vs Dynamic QR Codes"&gt;
&lt;meta property="og:description" content="Which QR codes expire, and why."&gt;
&lt;meta property="og:image" content="https://example.com/images/qr-guide.jpg"&gt;
&lt;meta property="og:url" content="https://example.com/blog/qr-codes"&gt;
&lt;meta property="og:type" content="article"&gt;
&lt;meta name="twitter:card" content="summary_large_image"&gt;</code></pre>

<p>If you would rather not write these by hand, the ${a("/metatag-generator", "Meta Tag Generator")} creates them from a simple form. Our guide to ${a("/blog/free-meta-tag-generator-seo-tool", "meta tags for SEO")} explains the other tags in the head.</p>

${h2("Getting the image right")}

${ul([
  "<strong>Size:</strong> 1200 × 630 pixels is widely used for large previews. Smaller images may be shown as a small thumbnail instead.",
  "<strong>Safe area:</strong> apps crop images differently, so keep logos and text near the centre.",
  "<strong>Absolute URL:</strong> write the full address starting with https://, not a path like /images/card.jpg.",
  "<strong>Format and weight:</strong> JPG or PNG are the safest choices. Keep the file reasonably small so apps can download it quickly.",
  "<strong>Public access:</strong> the image must open without a login. Images behind a password or blocked for bots will not appear.",
])}

${h2("Different pages, different tags")}

<p>Every page should describe itself. A blog post works best with og:type set to article, a title that matches the headline and an image made for that post. A product page should show the product photo and a short line about what it does. Your home page can use your logo or a branded banner. Avoid using the same og:image across the whole site, because a shared link then looks identical whichever page it points to. If your site runs on a content management system or a framework such as Next.js or WordPress, set default tags in the template and override them on each page, so nothing is ever left empty.</p>

${h2("How to check your preview with ConvertLinx")}

<p>The ${a("/og-preview-checker", "OG Preview Checker")} reads the HTML you paste and shows how the link will look. It does not need to visit your site, so you can test a page before it goes live.</p>

${ol([
  "Open your page in a browser and view its source (Ctrl+U on most desktop browsers). Copy the whole source, or just the part inside &lt;head&gt;.",
  "Paste it into the box on the OG Preview Checker and click <strong>Check Now</strong>.",
  "Look at the Facebook / LinkedIn / WhatsApp preview and the Twitter / X preview.",
  "Read the tag checklist. Any missing tag is marked with a tip on how to fix it.",
])}

${fig("og-preview-checker-paste-html.webp", 796, 240, "The HTML head of a ConvertLinx blog post pasted into the OG Preview Checker", "Step 1: paste your page's HTML head.")}

${fig("og-preview-checker-result.webp", 796, 1393, "OG Preview Checker showing a Facebook, LinkedIn and WhatsApp preview, an X preview and a tag checklist with 8 of 8 tags found", "Step 2: check both previews and the tag checklist.")}

<p>For the screenshot above we pasted the head of our own JFIF guide. All eight checks passed: page title, meta description, og:title, og:description, og:image, og:url, og:type and twitter:card.</p>

${h2("Common problems and fixes")}

${ul([
  "<strong>The old preview keeps showing:</strong> platforms cache link previews. Use Facebook's Sharing Debugger or LinkedIn's Post Inspector to ask them to fetch the page again. Other apps refresh on their own schedule.",
  "<strong>No image appears:</strong> check that og:image is an absolute https URL, that the file opens in a private browser window, and that your server does not block bots.",
  "<strong>The wrong image appears:</strong> there may be several og:image tags. Keep one main image per page.",
  "<strong>The title is cut off:</strong> shorten og:title. Long titles are trimmed differently in each app.",
  "<strong>Every page shows the same preview:</strong> your site template probably uses fixed tags. Give each page its own og:title, og:description and og:url.",
])}

${faqSection(ogFaqs)}

${h2("Final thoughts")}

<p>Four tags do most of the work: og:title, og:description, og:image and og:url. Add twitter:card for X, use a 1200 × 630 image with a full URL, and check the result before you share. The ${a("/og-preview-checker", "OG Preview Checker")} shows you the card in seconds. While you are polishing your pages, our guide to ${a("/blog/png-to-ico-favicon-sizes-guide", "favicon sizes")} covers the small icon in the browser tab, and ${a("/text-to-slug", "Text to Slug")} gives you clean page URLs.</p>

${cta("See exactly how your link will look before you share it.", "/og-preview-checker", "Open the OG Preview Checker")}
`,
};

/* ───────────────────────── 6. Static vs dynamic QR ───────────────────────── */

const qrFaqs = [
  { q: "Do ConvertLinx QR codes expire?", a: "No. They are static QR codes, so the data is stored inside the code itself and there is no service that can be switched off." },
  { q: "Can I edit a QR code after printing it?", a: "Not a static one. If you might need to change the destination later, point the code to a page on your own website and update that page instead." },
  { q: "Does the ConvertLinx QR generator track scans?", a: "No. The code points straight to your content with no redirect, so scans are not counted or tracked." },
  { q: "What can I put in a QR code?", a: "A website link, plain text, WiFi details, a contact card (vCard), an email, a phone number, an SMS, a WhatsApp chat or a map location." },
  { q: "How big should a printed QR code be?", a: "At least 2 × 2 cm (about 0.8 inches) for close scanning, and larger for posters or anything scanned from a distance. Always test-scan the printed copy." },
];

const qrPost = {
  slug: "static-vs-dynamic-qr-codes",
  metaTitle: "Static vs Dynamic QR Codes: Are Free Ones Really Free?",
  title: "Static vs Dynamic QR Codes: Are Free QR Codes Really Free?",
  date: "Dec 7, 2026",
  isoDate: "2026-12-07",
  image: "/blog/qr-generator-preview.webp",
  description:
    "Static vs dynamic QR codes explained: why some free QR codes stop working, which ones never expire, what a QR code can hold, and tips for reliable scans.",
  keywords: ["qr code generator no sign up", "qr code no expiration", "static vs dynamic qr code", "free qr code that never expires", "permanent qr code"],
  faqs: qrFaqs,
  content: `
<p>A restaurant prints a thousand menus with a QR code. Six months later the code opens a page asking for a subscription. Nothing was wrong with the printing. The QR code was dynamic, and the free trial behind it had ended. Knowing the difference between static and dynamic QR codes before you print saves that kind of trouble.</p>

${h2("What is a static QR code?")}

<p>A static QR code stores your content directly in its pattern of squares. If it holds a website address, the address itself is inside the code. When a phone scans it, the phone reads the address and opens it. No other server is involved.</p>

${ul([
  "It never expires, because there is nothing to switch off.",
  "It cannot be edited after printing. A new destination needs a new code.",
  "Nobody in the middle can count, track or redirect the scans.",
])}

${h2("What is a dynamic QR code?")}

<p>A dynamic QR code stores a short link that belongs to a QR service. When someone scans it, they first go to the service's server, which then sends them on to your real destination.</p>

${ul([
  "You can change the destination later without reprinting.",
  "The service can show statistics such as the number of scans.",
  "The code only works while the service keeps that short link active.",
])}

${h2("Static vs dynamic at a glance")}

${table(
  ["", "Static QR code", "Dynamic QR code"],
  [
    ["Where the data lives", "Inside the code", "On the QR service's server"],
    ["Expires", "Never", "Only works while the service keeps it active"],
    ["Edit after printing", "No", "Yes"],
    ["Scan statistics", "No", "Usually"],
    ["Extra step when scanned", "None", "A redirect through the service"],
    ["Typical cost", "Free", "Often part of a paid plan"],
  ]
)}

${h2("Why some \"free\" QR codes stop working")}

<p>Many QR websites let you make a code for free but create a dynamic code by default. The code works during a trial, and the terms decide what happens afterwards. If the plan ends or the account is closed, the short link can stop forwarding people, and every printed copy is affected.</p>

<p>Before you print, check three things: whether the code is static or dynamic, whether you need an account, and what the terms say about expiry. If you do not need to edit the code or count scans, a static code is the safer choice.</p>

${h2("What the ConvertLinx QR generator makes")}

<p>The ${a("/qr-generator", "ConvertLinx QR Code Generator")} creates static QR codes. There is no sign-up, the codes do not expire, and they do not redirect through our server, so scans are not tracked. The code is generated in your browser.</p>

<p>You can choose what the code holds:</p>

${ul([
  "<strong>URL</strong> for a website, menu, portfolio or form",
  "<strong>Text</strong> for a short note or a serial number",
  "<strong>WiFi</strong> so guests can join without typing the password",
  "<strong>vCard</strong> for a contact card",
  "<strong>Email, Phone and SMS</strong> for quick contact",
  "<strong>WhatsApp</strong> to open a chat with your number",
  "<strong>Location</strong> to open a place on a map",
])}

${h2("How to make a QR code that never expires")}

${ol([
  "Open the QR Code Generator and choose a type, for example URL.",
  "Enter your content. For links, https:// is added for you if it is missing.",
  "Optionally change the colours, add a logo, or add a frame with a label such as \"Scan me\".",
  "Choose PNG, WebP or SVG and a size, then click <strong>Download QR Code</strong>.",
  "Scan the downloaded code with your own phone before you print it.",
])}

${fig("qr-generator-url-input.webp", 580, 765, "ConvertLinx QR Code Generator with the URL type selected and a website link entered, plus colour and logo options", "Step 1: choose the type and enter your content.")}

${fig("qr-generator-preview.webp", 385, 342, "The generated static QR code preview for a ConvertLinx link", "Step 2: check the preview, download the code and test-scan it.")}

<p>There is also a bulk option that turns a list of links, one per line, into a ZIP of QR codes.</p>

${h2("Print tips for reliable scanning")}

${ul([
  "<strong>Size:</strong> at least 2 × 2 cm (about 0.8 inches) for close scanning, larger for posters and signs.",
  "<strong>Contrast:</strong> a dark code on a light background scans best. Light codes on dark backgrounds fail on some scanners, and the generator warns you when contrast is low.",
  "<strong>Quiet zone:</strong> keep the white border around the code. Do not let text or images touch it.",
  "<strong>Logos:</strong> keep the logo small. When you add one, the generator uses the highest error correction level so the code still scans.",
  "<strong>Short content:</strong> shorter links make simpler codes that scan faster, especially when printed small.",
  "<strong>Test the print:</strong> scan the printed copy with two different phones before printing in bulk.",
])}

<p>If you might need to change the destination later, point a static code to a page on your own website, such as yoursite.com/menu, and update that page whenever you like. You keep the flexibility without depending on a QR service.</p>

${faqSection(qrFaqs)}

${h2("Final thoughts")}

<p>Static QR codes are free in the full sense: no account, no expiry and no tracking. Dynamic codes are useful when you need statistics or editing, but they depend on a service staying active. For menus, business cards, WiFi signs and flyers, a static code from the ${a("/qr-generator", "QR Code Generator")} is usually all you need. For a step-by-step walkthrough, see our guide on ${a("/blog/how-to-generate-qr-code-online-free", "how to generate a QR code online for free")}. If your code holds a WiFi password, make it strong with the ${a("/password-gen", "Password Generator")}, and share pages with a clean preview using our ${a("/blog/open-graph-tags-social-preview-checker", "Open Graph guide")}.</p>

${cta("Create a permanent QR code with no sign-up and no expiry.", "/qr-generator", "Open the QR Code Generator")}
`,
};

/* ───────────────────────── 7. Islamic date Saudi vs Pakistan ───────────────────────── */

const islamicFaqs = [
  { q: "Which calendar does Saudi Arabia use for today's Islamic date?", a: "For civil and official dates, Saudi Arabia uses the Umm al-Qura calendar, which is calculated in advance. The start of Ramadan, Shawwal and Dhul Hijjah can be decided by reported moon sightings." },
  { q: "Who announces the Islamic month in Pakistan?", a: "The Ruet-e-Hilal Committee announces the moon sighting and the start of each Hijri month in Pakistan, after meeting on the evening of the 29th." },
  { q: "Why is Pakistan's Islamic date often one day behind Saudi Arabia?", a: "Saudi civil dates come from a calculated calendar, while Pakistan waits for the crescent to be seen locally. The sun sets earlier in Pakistan, so the moon is younger and harder to see that evening." },
  { q: "Which date does the ConvertLinx tool show?", a: "It shows the Umm al-Qura date by default. Use the -1 day or +1 day button to match the date announced in your country." },
  { q: "Can the Islamic date be different in the same country?", a: "Occasionally, when local groups follow different sighting reports. For religious occasions, follow the authority your community follows." },
];

const islamicPost = {
  slug: "islamic-date-saudi-arabia-vs-pakistan",
  metaDescription: "Why is the Islamic date in Saudi Arabia often a day ahead of Pakistan? How the Umm al-Qura calendar and moon sighting work, and how to check it.",
  metaTitle: "Islamic Date Today: Why Saudi Arabia & Pakistan Differ",
  title: "Islamic Date Today: Why Saudi Arabia and Pakistan Can Differ by a Day",
  date: "Dec 7, 2026",
  isoDate: "2026-12-07",
  image: "/blog/today-islamic-date-card.webp",
  description:
    "Why is the Islamic date in Saudi Arabia often a day ahead of Pakistan? How the Umm al-Qura calendar and moon sighting work, and how to check the Hijri date.",
  keywords: ["islamic date today in saudi arabia", "islamic date today in pakistan", "hijri date today", "umm al-qura calendar", "chand ki tareekh aaj"],
  faqs: islamicFaqs,
  content: `
<p>You check the Islamic date on a Saudi website and it says the 27th. A relative in Pakistan says it is the 26th. Both can be right. The difference comes from how each country decides when a new Islamic month begins.</p>

${h2("Hijri calendar basics")}

<p>The Hijri, or Islamic, calendar is lunar. Each month begins with the new crescent moon, so a month has either 29 or 30 days. Twelve months make a year of 354 or 355 days, about 11 days shorter than the Gregorian year. That is why Ramadan and Eid move about 11 days earlier each year.</p>

<p>The key question is the evening of the 29th. If the new month starts the next day, the current month has 29 days. If not, it has 30. Countries answer that question in different ways.</p>

${h2("Two ways to decide: calculation and sighting")}

${h3("The Umm al-Qura calendar (Saudi Arabia)")}

<p>Saudi Arabia's official civil calendar is called Umm al-Qura. It is calculated in advance from astronomical data, so dates can be printed on documents years ahead. According to the documentation of the calendar's rules by astronomer Robert van Gent of Utrecht University, a month begins on the day after the 29th if, at Mecca, the moon sets after the sun that evening, with the conjunction (new moon) also before sunset in the version in use since 2002.</p>

<p>The same source notes that the calendar is meant for civil purposes. For Ramadan, Shawwal and Dhul Hijjah, Saudi religious authorities can announce the start of the month based on reported moon sightings, which can move the date from the printed calendar.</p>

${h3("Moon sighting (Pakistan)")}

<p>Pakistan does not use a printed calculation to start its months. The Ruet-e-Hilal Committee meets on the evening of the 29th of each Islamic month, collects reports from zonal and district committees, and announces whether the crescent has been seen. Dawn has reported that the Pakistan Ruet-e-Hilal Act, 2023, makes the committee the only body authorised to announce the moon sighting, and that private announcements are not allowed.</p>

${h2("Why the dates often differ by one day")}

${table(
  ["", "Saudi Arabia (civil calendar)", "Pakistan"],
  [
    ["Method", "Calculated Umm al-Qura calendar", "Local moon sighting"],
    ["Decided", "In advance", "On the evening of the 29th"],
    ["Who decides", "Published official calendar; sightings for some months", "Ruet-e-Hilal Committee"],
    ["Typical result", "Month often starts earlier", "Month often starts the same day or a day later"],
  ]
)}

<p>Two things push Pakistan's date later:</p>

${ul([
  "<strong>Calculation vs seeing.</strong> The Umm al-Qura rule only asks whether the moon sets after the sun. A very young crescent can satisfy that rule and still be too faint to see with the eye or a telescope.",
  "<strong>Geography.</strong> The sun sets in Pakistan roughly two hours before it sets in Mecca. On the same evening the moon is younger when people in Pakistan look for it, so it is harder to see.",
])}

<p>The difference is usually zero or one day. It is not fixed: some months start on the same day in both countries.</p>

${h2("An example")}

<p>On 7 December 2026, the Umm al-Qura calendar gives 27 Jumada al-Thani 1448. If Pakistan's month began a day later after local sighting, the date in Pakistan that day would be 26 Jumada al-Thani.</p>

<p>The same applies to Ramadan. The Umm al-Qura calendar lists 1 Ramadan 1448 on Monday, 8 February 2027. The actual first fast in each country will be announced after the moon is sighted, so treat any date printed in advance as an estimate.</p>

${h2("How to check today's Islamic date")}

<p>The ${a("/today-islamic-date", "Today Islamic Date")} page shows the Hijri date in English and Urdu, based on the Umm al-Qura calendar.</p>

${ol([
  "Open Today Islamic Date. The date is shown straight away, with the Gregorian date underneath.",
  "If your country's announced date is a day behind or ahead, press <strong>-1 day</strong> or <strong>+1 day</strong> under Moon sighting adjustment.",
  "Click <strong>Copy</strong> to paste the date into a message or document.",
])}

${fig("today-islamic-date-card.webp", 700, 681, "ConvertLinx Today Islamic Date showing 27 Jumada al-Thani 1448 AH in English and Urdu with the Gregorian date 7 December 2026 and moon sighting adjustment buttons", "Today's Hijri date by Umm al-Qura, with buttons to match your local sighting.")}

<p>To convert any other date, use the ${a("/hijri-date-converter", "Hijri Date Converter")}. Choose Gregorian to Hijri or Hijri to Gregorian, pick the date, and adjust by a day if needed.</p>

${fig("hijri-date-converter-result.webp", 700, 715, "ConvertLinx Hijri Date Converter showing that 8 February 2027 is 1 Ramadan 1448 AH in the Umm al-Qura calendar", "Converting 8 February 2027: 1 Ramadan 1448 by Umm al-Qura.")}

<p>For a deeper look at converting dates, read our ${a("/blog/hijri-to-gregorian-date-conversion-guide", "Hijri to Gregorian conversion guide")}.</p>

${h2("Which date should you follow?")}

${ul([
  "<strong>Religious occasions</strong> such as fasting, Eid and Hajj-related days: follow the announcement of the authority your community follows. In Pakistan, that is the Ruet-e-Hilal Committee.",
  "<strong>Official documents in Saudi Arabia:</strong> the Umm al-Qura date is used.",
  "<strong>Planning ahead:</strong> use the calculated date as an estimate and allow for a day either way.",
])}

${faqSection(islamicFaqs)}

${h2("Final thoughts")}

<p>Saudi civil dates come from a calendar calculated in advance, while Pakistan starts each month after the crescent is seen locally, and the moon is younger at sunset in Pakistan. That is why the dates often differ by a day. Check the ${a("/today-islamic-date", "Islamic date today")}, adjust it to your local announcement, and use the converter for other dates. If you need a person's age in both calendars, the ${a("/age-calculator", "Age Calculator")} shows the Hijri age too.</p>

${cta("See today's Hijri date in English and Urdu, adjusted to your country.", "/today-islamic-date", "Open Today Islamic Date")}
`,
};

export const DEC_2026_POSTS = [videoPost, faviconPost, signaturePost, mp3Post, ogPost, qrPost, islamicPost];

// Short entries for the /blog index cards
export const DEC_2026_CARDS = [
  { slug: videoPost.slug, date: videoPost.isoDate, title: videoPost.title, category: "Video & Audio", description: "Why videos get so big, how size limits work for email and chat apps, and how to compress a video free in your browser." },
  { slug: faviconPost.slug, date: faviconPost.isoDate, title: faviconPost.title, category: "Image Tools", description: "ICO vs PNG vs SVG, the favicon sizes you need from 16 to 512 pixels, the HTML code, and how to make the files free." },
  { slug: signaturePost.slug, date: signaturePost.isoDate, title: signaturePost.title, category: "Utilities", description: "What sets a digital signature apart from an electronic one, when you need each, and how they work on PDFs and forms." },
  { slug: mp3Post.slug, date: mp3Post.isoDate, title: mp3Post.title, category: "Video & Audio", description: "Extract the sound from a video, compare MP3, WAV and AAC, and choose the right bitrate for speech or music." },
  { slug: ogPost.slug, date: ogPost.isoDate, title: ogPost.title, category: "Developer", description: "The og tags every page needs, the right preview image size, and how to check your link preview before you share it." },
  { slug: qrPost.slug, date: qrPost.isoDate, title: qrPost.title, category: "Utilities", description: "Why some free QR codes stop working, how static codes differ from dynamic ones, and print tips for reliable scans." },
  { slug: islamicPost.slug, date: islamicPost.isoDate, title: islamicPost.title, category: "Utilities", description: "How the Umm al-Qura calendar and moon sighting work, and why Saudi Arabia and Pakistan can be a day apart." },
];
