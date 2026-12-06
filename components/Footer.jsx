"use client";

import React from "react";
import Link from "next/link";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: '#071A1A', borderTop: '3px solid transparent', borderImage: 'linear-gradient(90deg, #14B8A6, #FBBF24) 1' }} className="text-slate-300 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-8">

          {/* ── Brand & Intro ── */}
          <div>
            <h3 className="text-xl font-extrabold text-white mb-3">
              Convert<span style={{ color: '#2DD4BF' }}>Linx</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Free online tools for images, PDFs & files — no signup and no watermarks. The site is supported by advertising.
              <br />Just simple stuff that works.
            </p>

            {/* ── Cross-linking Banner (PDFLinx Link) ── */}
            <div className="pt-3 border-t border-teal-900/60">
              <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                MORE FREE TOOLS
              </span>
              <a
                href="https://pdflinx.com"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-teal-300 transition"
              >
                <span>📄</span>
                <span>PDF Tools → <strong className="text-gray-300 hover:text-teal-200">pdflinx.com</strong></span>
              </a>
            </div>
          </div>

          {/* ── Tools Col 1 ── */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-4">Converters</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/image-to-text" className="hover:text-teal-300 transition">Image to Text (OCR)</Link></li>
              <li><Link href="/image-compressor" className="hover:text-teal-300 transition">Image Compressor</Link></li>
              <li><Link href="/image-converter" className="hover:text-teal-300 transition">Image Converter</Link></li>
              <li><Link href="/heic-to-jpg" className="hover:text-teal-300 transition">HEIC to JPG</Link></li>
              <li><Link href="/webp-to-jpg" className="hover:text-teal-300 transition">WebP to JPG</Link></li>
              <li><Link href="/jpg-to-webp" className="hover:text-teal-300 transition">JPG to WebP</Link></li>
              <li><Link href="/webp-to-png" className="hover:text-teal-300 transition">WebP to PNG</Link></li>
              <li><Link href="/avif-to-jpg" className="hover:text-teal-300 transition">AVIF to JPG</Link></li>
              <li><Link href="/text-to-pdf" className="hover:text-teal-300 transition">Text to PDF</Link></li>
              <li><Link href="/unit-converter" className="hover:text-teal-300 transition">Unit Converter</Link></li>
            </ul>
          </div>

          {/* ── Tools Col 2 ── */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-4">Free Tools</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/qr-generator" className="hover:text-teal-300 transition">QR Code Generator</Link></li>
              <li><Link href="/password-gen" className="hover:text-teal-300 transition">Password Generator</Link></li>
              <li><Link href="/youtube-thumbnail" className="hover:text-teal-300 transition">YouTube Thumbnail</Link></li>
              <li><Link href="/signature-maker" className="hover:text-teal-300 transition">Signature Maker</Link></li>
              <li><Link href="/image-resizer" className="hover:text-teal-300 transition">Image Resizer</Link></li>
              <li><Link href="/image-cropper" className="hover:text-teal-300 transition">Image Cropper</Link></li>
              <li><Link href="/today-islamic-date" className="hover:text-teal-300 transition">Today Islamic Date</Link></li>
              <li><Link href="/hijri-date-converter" className="hover:text-teal-300 transition">Hijri Date Converter</Link></li>
              <li><Link href="/currency-converter" className="hover:text-teal-300 transition">Currency Converter</Link></li>
              <li><Link href="/age-calculator" className="hover:text-teal-300 transition">Age Calculator</Link></li>
              <li><Link href="/percentage-calculator" className="hover:text-teal-300 transition">Percentage Calculator</Link></li>
              <li><Link href="/discount-calculator" className="hover:text-teal-300 transition">Discount Calculator</Link></li>
              <li><Link href="/tip-calculator" className="hover:text-teal-300 transition">Tip Calculator</Link></li>
              <li><Link href="/gpa-calculator" className="hover:text-teal-300 transition">GPA Calculator</Link></li>
              <li><Link href="/scientific-calculator" className="hover:text-teal-300 transition">Scientific Calculator</Link></li>
              <li><Link href="/date-calculator" className="hover:text-teal-300 transition">Date Calculator</Link></li>
              <li><Link href="/pregnancy-calculator" className="hover:text-teal-300 transition">Pregnancy Calculator</Link></li>
              <li><Link href="/youtube-money-calculator" className="hover:text-teal-300 transition">YouTube Money Calculator</Link></li>
              <li><Link href="/invoice-generator" className="hover:text-teal-300 transition">Invoice Generator</Link></li>
              <li><Link href="/dollar-rate-comparison" className="hover:text-teal-300 transition">Dollar Rate Comparison</Link></li>
            </ul>
          </div>

          {/* ── Text & Dev Tools ── */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-4">Text & Dev</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/word-counter" className="hover:text-teal-300 transition">Word Counter</Link></li>
              <li><Link href="/case-converter" className="hover:text-teal-300 transition">Case Converter</Link></li>
              <li><Link href="/lorem-ipsum" className="hover:text-teal-300 transition">Lorem Ipsum Generator</Link></li>
              <li><Link href="/json-formatter" className="hover:text-teal-300 transition">JSON Formatter</Link></li>
              <li><Link href="/base64-tool" className="hover:text-teal-300 transition">Base64 Tool</Link></li>
              <li><Link href="/color-picker" className="hover:text-teal-300 transition">Color Picker</Link></li>
            </ul>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 mt-6 mb-4">Currency Rates</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/usd-to-pkr" className="hover:text-teal-300 transition">USD to PKR</Link></li>
              <li><Link href="/sar-to-pkr" className="hover:text-teal-300 transition">SAR to PKR</Link></li>
              <li><Link href="/aed-to-pkr" className="hover:text-teal-300 transition">AED to PKR</Link></li>
              <li><Link href="/gbp-to-pkr" className="hover:text-teal-300 transition">GBP to PKR</Link></li>
              <li><Link href="/eur-to-pkr" className="hover:text-teal-300 transition">EUR to PKR</Link></li>
            </ul>
          </div>

          {/* ── Connect ── */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-4">Company</h4>
            <ul className="space-y-2 text-sm mb-5">
              <li><Link href="/about" className="hover:text-teal-300 transition">About</Link></li>
              <li><Link href="/contact" className="hover:text-teal-300 transition">Contact</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-teal-300 transition">Privacy Policy</Link></li>
              <li><Link href="/terms-and-conditions" className="hover:text-teal-300 transition">Terms and Conditions</Link></li>
            </ul>
            <Link
              href="/contact"
              className="inline-block font-bold px-5 py-2 rounded-full text-sm transition hover:brightness-105"
              style={{ background: '#FBBF24', color: '#042F2E', boxShadow: '0 6px 16px rgba(251,191,36,0.3)' }}
            >
              Get in Touch →
            </Link>
          </div>
        </div>

        {/* ── Bottom Bar ── */}
        <div className="border-t pt-6 text-center" style={{ borderColor: 'rgba(45,212,191,0.15)' }}>
          <p className="text-slate-400 text-sm">
            © {year} ConvertLinx • All Rights Reserved • Made with ❤️ for people who hate slow, bloated tools
          </p>
          <p className="text-slate-400 text-xs mt-2">
            Free tools • Files are processed in your browser and not stored by us • We use cookies for analytics and advertising, see our <Link href="/privacy-policy" className="underline hover:text-indigo-400">Privacy Policy</Link> • <button type="button" className="underline hover:text-indigo-400" onClick={() => window.dispatchEvent(new Event("cx-open-cookie-settings"))}>Cookie settings</button>
          </p>
<p className="text-slate-400 text-xs mt-2">
<a href="https://github.com/ashfaqazad/convertlinx" target="_blank" rel="noopener noreferrer" className="hover:text-teal-300 transition">⭐ Star ConvertLinx on GitHub</a>
</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;



















































// "use client";

// import React from "react";
// import Link from "next/link";

// const Footer = () => {
//   const year = new Date().getFullYear();

//   return (
//     <footer style={{ background: 'linear-gradient(to top, #1a1a2e, #1e1b4b, #1a1a2e)' }} className="text-gray-300 py-10">
//       <div className="max-w-6xl mx-auto px-6">
//         {/* <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8"> */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-8">

//           {/* ── Brand & Intro ── */}
//           <div>
//             <h3 className="text-xl font-extrabold text-white mb-3">
//               Convert<span style={{ color: '#818CF8' }}>Linx</span>
//             </h3>
//             <p className="text-gray-400 text-sm leading-relaxed">
//               Free online tools for images, PDFs & files — no signup, no ads, no watermarks.
//               <br />Just simple stuff that works.
//             </p>
//           </div>

//           {/* ── Tools Col 1 ── */}
//           <div>
//             <h4 className="text-base font-semibold text-white mb-3">Converters</h4>
//             <ul className="space-y-2 text-sm">
//               <li><Link href="/image-to-text" className="hover:text-indigo-400 transition">Image to Text (OCR)</Link></li>
//               <li><Link href="/image-compressor" className="hover:text-indigo-400 transition">Image Compressor</Link></li>
//               <li><Link href="/image-converter" className="hover:text-indigo-400 transition">Image Converter</Link></li>
//               <li><Link href="/heic-to-jpg" className="hover:text-indigo-400 transition">HEIC to JPG</Link></li>
//               <li><Link href="/text-to-pdf" className="hover:text-indigo-400 transition">Text to PDF</Link></li>
//               <li><Link href="/unit-converter" className="hover:text-indigo-400 transition">Unit Converter</Link></li>

//             </ul>
//           </div>

//           {/* ── Tools Col 2 ── */}
//           <div>
//             <h4 className="text-base font-semibold text-white mb-3">Free Tools</h4>
//             <ul className="space-y-2 text-sm">
//               <li><Link href="/qr-generator" className="hover:text-indigo-400 transition">QR Code Generator</Link></li>
//               <li><Link href="/password-gen" className="hover:text-indigo-400 transition">Password Generator</Link></li>
//               <li><Link href="/youtube-thumbnail" className="hover:text-indigo-400 transition">YouTube Thumbnail</Link></li>
//               <li><Link href="/signature-maker" className="hover:text-indigo-400 transition">Signature Maker</Link></li>
//               <li><Link href="/image-resizer" className="hover:text-indigo-400 transition">Image Resizer</Link></li>
//               <li><Link href="/image-cropper" className="hover:text-indigo-400 transition">Image Cropper</Link></li>

//             </ul>
//           </div>

//           {/* ── Text & Dev Tools ── */}
//           <div>
//             <h4 className="text-base font-semibold text-white mb-3">Text & Dev</h4>
//             <ul className="space-y-2 text-sm">
//               <li><Link href="/word-counter" className="hover:text-indigo-400 transition">Word Counter</Link></li>
//               <li><Link href="/case-converter" className="hover:text-indigo-400 transition">Case Converter</Link></li>
//               <li><Link href="/lorem-ipsum" className="hover:text-indigo-400 transition">Lorem Ipsum Generator</Link></li>
//               <li><Link href="/json-formatter" className="hover:text-indigo-400 transition">JSON Formatter</Link></li>
//               <li><Link href="/base64-tool" className="hover:text-indigo-400 transition">Base64 Tool</Link></li>
//               <li><Link href="/color-picker" className="hover:text-indigo-400 transition">Color Picker</Link></li>
//             </ul>
//           </div>

//           {/* ── Connect ── */}
//           <div>
//             <h4 className="text-base font-semibold text-white mb-3">Company</h4>
//             <ul className="space-y-2 text-sm mb-5">
//               <li><Link href="/about" className="hover:text-indigo-400 transition">About</Link></li>
//               <li><Link href="/contact" className="hover:text-indigo-400 transition">Contact</Link></li>
//               <li><Link href="/privacy-policy" className="hover:text-indigo-400 transition">Privacy Policy</Link></li>
//               <li><Link href="/terms-and-conditions" className="hover:text-indigo-400 transition">Terms of Service</Link></li>
//             </ul>
//             <Link
//               href="/contact"
//               className="inline-block text-white font-semibold px-5 py-2 rounded-lg text-sm transition"
//               style={{ background: 'linear-gradient(135deg, #6366F1, #8B5CF6)', boxShadow: '0 4px 12px rgba(99,102,241,0.35)' }}
//             >
//               Get in Touch →
//             </Link>
//           </div>
//         </div>

//         {/* ── Bottom Bar ── */}
//         <div className="border-t pt-6 text-center" style={{ borderColor: 'rgba(99,102,241,0.15)' }}>
//           <p className="text-gray-500 text-sm">
//             © {year} ConvertLinx • All Rights Reserved • Made with ❤️ for people who hate slow, bloated tools
//           </p>
//           <p className="text-gray-600 text-xs mt-2">
//             Free tools • No data stored • No tracking • Processed in your browser
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;
