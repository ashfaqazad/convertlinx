# ConvertLinx: notes for Claude

ConvertLinx (https://convertlinx.com) is a free online tools site: text tools, image and media tools, calculators,
currency and Islamic date tools. The owner writes in Roman Urdu (Urdu in Latin letters); reply the same way, short.

## Owner's rules (always follow)

1. **Work on a separate branch, never straight on `main`.** Push the branch, then give the Vercel preview link.
   Push to `main` only when the owner says so (e.g. "main branch men push kardo").
   Before pushing to main, check it is a fast-forward: `git fetch origin main && git merge-base --is-ancestor origin/main HEAD`,
   then `git push origin HEAD:main`.
2. **Do not touch existing pages' content, text, keywords, H1, H2, `<title>` or meta description** (including og:title
   and og:description). New tools get their own new content.
3. Never write fake exchange rates, fake statistics or untrue claims.
4. Do not break existing tools (UI, logic, API) when adding new ones.
5. Do not commit `AGENTS.md` (Next.js build creates it; delete it).

## Stack

- Next.js 16 (App Router), React 19, Tailwind v4, deployed on Vercel from GitHub `ashfaqazad/convertlinx`.
- Vercel project id `prj_IYlAybEWM2DWTj2E9r0Grb0o8Zfv`, team id `team_UDPiFQ02HU5lEz2SHLOjo2jE`
  (use the Vercel MCP `list_deployments` with `branch` or `target: "production"` to get preview / production URLs).
- Every push to a branch makes a Vercel preview; every push to `main` goes live.
- ESLint config is broken (old issue); use `npx next build` to check the code.

## How a tool page works

- One dynamic route: `app/[tool]/page.js`. Slugs come from `lib/seoData.js`; base tools are listed in the `BASE_TOOLS` Set.
  It also outputs BreadcrumbList, WebApplication and HowTo JSON-LD.
- Title template in `app/layout.js` is `"%s | ConvertLinx"`, so seoData titles must NOT include "ConvertLinx".
  Keep the full rendered title at most 60 characters, description at most 155.
- Tool UI is a client component in `components/tools/<Name>.jsx`, using `ToolHero`, a `uc-tool-card`, and `ToolSections`
  (from `components/ToolSections.jsx`): benefits, steps (`seo.howItWorks`), related links, content, CTA.
- Long content lives in `lib/toolContent.js` (`sections[{title, paras, list?}]`, `uses`, `who`, `features`, `faqs`).
  `ToolSections` prints the FAQs and also the FAQPage JSON-LD from the same data, so they always match.
  In text, `[anchor](/path)` becomes an internal link and `**bold**` becomes bold.
- Calculation logic sits in `lib/*.js` (pure functions, easy to test with node).
- Theme colours: `styles/DateCurrency.css`, a `.dc-<name>` block with `--dc-main`, `--dc-second`, `--dc-rgb`, `--dc-bg`,
  `--dc-soft`, `--dc-line`, `--dc-chevron`. The page `<main>` uses `className="uc-page dc-page dc-<name>"`.

### Checklist to add a new tool

1. `lib/<tool>.js` logic, and `components/tools/<Name>.jsx` UI.
2. `lib/seoData.js` entry (title, description, keywords, canonical, h1, howItWorks).
3. `lib/toolContent.js` content const plus a line in `TOOL_CONTENT`.
4. `components/ToolLoader.jsx` dynamic import.
5. `app/[tool]/page.js` add slug to `BASE_TOOLS`.
6. `lib/navTools.js` menu entry (lucide icon; check the icon is not already imported).
7. `components/HomeContent.jsx` home card (tag "New", cat "utility" for calculators).
8. `components/Footer.jsx` "Free Tools" link.
9. `app/sitemap.js` date in `LAST_MODIFIED` and the URL in the list.
10. Theme block in `styles/DateCurrency.css`.
11. `npx next build`, then check in a browser (Playwright is pre-installed): title length, canonical, FAQ schema = visible
    FAQs, results correct, no horizontal overflow on a 375px phone, dark mode.

Currency pages use `EXCHANGE_RATE_API_URL`; when building offline, point it at a local mock JSON server.

## How the blog works

- Posts live in the `blogs` array in `app/blog/[slug]/page.jsx`; posts from December 2026 on live in
  `lib/blogPostsDec2026.js` (spread into that array). Index cards: `app/blog/BlogClient.jsx`. Add each post to `app/sitemap.js`.
- `lib/blogSchema.js` adds Article JSON-LD to every post and FAQPage JSON-LD from the post's own FAQ section
  (or its `faqs` array, printed with `faqHtml`), so schema always matches the visible FAQs.
- New posts: 1000-1200 words, 1 H1 (from the title), H2 sections with Tailwind classes (the blog has no typography
  plugin, so plain `<h2>`/`<ul>` look unstyled), a table, 5 FAQs, "Final thoughts", and real tool screenshots
  (webp in `public/blog/`, alt text, width and height). No fake mockups, stats or unverified claims.
- `components/BlogGuideLinks.jsx` shows a "Read the guide" link under matching tool pages.

## Done so far (all live on main)

- Redesign: amber buttons, tools grid with "Show all", sitewide search (/ and Ctrl+K), dark mode, mobile bottom nav,
  recently used tools, speed fixes.
- Navbar with C·X logo and 3 menus: Text Tools, Image & Media, Calculators.
- YouTube Money Calculator, Invoice Generator (PDF), Dollar Rate Comparison.
- Currency converter SEO: guide, rate source, FAQs, finance schema.
- 4 existing pair pages (usd, sar, aed to pkr) plus 8 new ones: GBP, EUR, QAR, KWD, OMR, CAD, AUD, BHD to PKR.
- Calculators menu: Age, Percentage, Unit Converter, Discount, Tip, GPA, Scientific, Date, Pregnancy.
- AdSense readiness (another session): ads.txt, tool guides (`lib/toolGuides.js`), privacy policy, consent banner.
- Blog: Article + FAQPage schema on every post; new guides: JFIF to JPG, video compression, favicons,
  electronic vs digital signature, MP4 to MP3, Open Graph tags, static vs dynamic QR codes, Saudi vs Pakistan Islamic date.

## Next ideas (not started; owner must say which to build)

From the keyword research (worldwide audience, high volume, low keyword difficulty):
- GST / VAT / Sales Tax Calculator
- Time / Hours Calculator
- Others discussed earlier: Salary, Loan/EMI, BMI and other health calculators.
Build them with the same checklist and the same rules.
