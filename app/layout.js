import "./globals.css";
import "@/styles/theme.css";
import "@/styles/dark-true-colors.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SiteChrome from "@/components/SiteChrome";
import { trueColorPaths } from "@/lib/darkScope";
import Script from "next/script";
import ConsentBanner from "@/components/ConsentBanner";
import { Plus_Jakarta_Sans, DM_Serif_Display, Fraunces, Sora, JetBrains_Mono } from "next/font/google";

/* Self-hosted fonts (were render-blocking Google Fonts @imports in each CSS file).
   CSS uses them as var(--font-…), 'Family Name', fallback. */
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-jakarta",
});
const dmSerif = DM_Serif_Display({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-dm-serif", preload: false });
const fraunces = Fraunces({ subsets: ["latin"], weight: ["700", "800"], style: ["normal", "italic"], display: "swap", variable: "--font-fraunces", preload: false });
const sora = Sora({ subsets: ["latin"], weight: ["700", "800"], display: "swap", variable: "--font-sora", preload: false });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], display: "swap", variable: "--font-jetbrains", preload: false });
const fontVars = [jakarta, dmSerif, fraunces, sora, jetbrains].map((f) => f.variable).join(" ");

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0072FF",
};

export const metadata = {
  metadataBase: new URL("https://convertlinx.com"),

  // Google AdSense site verification
  other: { "google-adsense-account": "ca-pub-4413863635768994" },

  title: {
    default: "ConvertLinx - Free Online Converter & Utility Tools",
    template: "%s | ConvertLinx",
  },

  description:
    "ConvertLinx is a free online toolkit with powerful utilities — QR code generator, password generator, unit converter, YouTube thumbnail downloader, image compressor, image to text (OCR), signature converter to convert paper signature to digital, HEIC to JPG, text to PDF, image converter, image resizer, and image cropper. All tools are fast, private, and free.",

  keywords: [
    "ConvertLinx",
    "convertlinx",
    "convertlinx.com",
    "free online tools",
    "online converter tools",
    "qr code generator",
    "free qr code maker",
    "password generator",
    "strong password generator",
    "unit converter",
    "length converter",
    "weight converter",
    "temperature converter",
    "youtube thumbnail downloader",
    "download youtube thumbnail",
    "image compressor",
    "compress image online",
    "image to text",
    "ocr online",
    "extract text from image",
    "signature maker",
    "online signature creator",
    "signature converter",
    "convert signature on paper to digital",
    "convert signature to digital",
    "convert to signature",
    "convert image to digital signature online free",
    "heic to jpg",
    "convert heic to jpeg",
    "text to pdf",
    "convert text to pdf online",
    "image converter",
    "convert image format",
    "image resizer",
    "resize image online",
    "image cropper",
    "crop image online",
    "free image tools",
    "online utility tools",
  ],

  authors: [{ name: "ConvertLinx", url: "https://convertlinx.com" }],
  creator: "ConvertLinx",
  publisher: "ConvertLinx",

  verification: {
    pinterest: "c1ab788f2cb7d222782d9d6ed6196669",
  },

  openGraph: {
    title: "ConvertLinx — Free Online Converter & Utility Tools",
    description:
      "QR codes, password generator, unit converter, image tools, OCR, signature maker, YouTube thumbnail downloader — all free & private.",
    url: "https://convertlinx.com/",
    siteName: "ConvertLinx",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ConvertLinx — Free Online Converter & Utility Tools",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ConvertLinx — Free Online Converter & Utility Tools",
    description:
      "QR codes, password generator, unit converter, image tools, OCR, signature maker, YouTube thumbnail downloader — all free & private.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    // ✅ SVG favicon — browser tab mein circular logo
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/favicon-32x32.png",
  },
};

/* ── Sitewide structured data (plain <script> so it is in the raw HTML) ── */
const JsonLd = ({ data }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(data).replace(/</g, "\\u003c"),
    }}
  />
);

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ConvertLinx",
  url: "https://convertlinx.com",
  logo: {
    "@type": "ImageObject",
    url: "https://convertlinx.com/favicon.svg",
    width: 512,
    height: 512,
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "ConvertLinx",
  url: "https://convertlinx.com",
  description:
    "Free online utility tools — QR code generator, password generator, unit converter, image tools, OCR, signature maker, and more.",
  publisher: { "@type": "Organization", name: "ConvertLinx" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={fontVars} suppressHydrationWarning>
      <head>
        {/* Dark mode: apply the saved choice before first paint (no flash) */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var d=document.documentElement;if(localStorage.getItem('clx-theme')==='dark')d.classList.add('dark');if(" +
              JSON.stringify(trueColorPaths) +
              ".indexOf(location.pathname.replace(/\\/$/,''))>-1)d.setAttribute('data-clx-true-colors','')}catch(e){}",
          }}
        />

        {/* ✅ SVG Favicon — browser tab circular logo */}
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />

        {/* ✅ Pinterest domain verification */}
        <meta
          name="p:domain_verify"
          content="c1ab788f2cb7d222782d9d6ed6196669"
        />

        {/* ✅ SaaSHub verification */}
        <meta name="saashub-verification" content="3x0zxjnb57d4" />

        <meta name="ai-access" content="allow" />
      </head>

      <body className="flex min-h-screen flex-col bg-gray-50 font-sans">
        <Navbar />
        <main className="grow">{children}</main>
        <Footer />
        <ConsentBanner />
        <SiteChrome trueColorPaths={trueColorPaths} />


        {/* ================= Google Analytics GA4 - convertlinx.com ================= */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-03HBVKEYBK"
        />
        <Script id="ga-config" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            var tz = '';
            try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
            var inEurope = tz.indexOf('Europe/') === 0 || /^Atlantic.(Canary|Madeira|Azores|Reykjavik|Faroe)$/.test(tz);
            var saved = null;
            try { saved = localStorage.getItem('cx-consent'); } catch (e) {}
            if (inEurope) {
              var st = saved === 'granted' ? 'granted' : 'denied';
              gtag('consent', 'default', { ad_storage: st, ad_user_data: st, ad_personalization: st, analytics_storage: st });
            }
            gtag('js', new Date());
            gtag('config', 'G-03HBVKEYBK');
          `}
        </Script>

        {/* ================= Google AdSense (Auto ads from the dashboard) =================
            Loaded after the GA config above, so the Consent Mode default for visitors
            in Europe is already set when AdSense starts. */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4413863635768994"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />

        {/* ================= Schema (JSON-LD) ================= */}
        <JsonLd data={orgSchema} />
        <JsonLd data={websiteSchema} />
      </body>
    </html>
  );
}
