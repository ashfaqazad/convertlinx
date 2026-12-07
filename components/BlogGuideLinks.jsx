import Link from "next/link";

// Blog guides that go with a tool, shown as a small link box under the tool.
const GUIDES = {
  "video-compressor": [["/blog/how-to-compress-video-for-whatsapp-and-email", "How to compress a video for WhatsApp and email"]],
  "png-to-ico": [["/blog/png-to-ico-favicon-sizes-guide", "How to make a favicon: PNG to ICO and the right sizes"]],
  "favicon-generator": [["/blog/png-to-ico-favicon-sizes-guide", "How to make a favicon: PNG to ICO and the right sizes"]],
  "signature-maker": [["/blog/electronic-signature-vs-digital-signature", "Electronic signature vs digital signature"]],
  "mp4-to-mp3": [["/blog/convert-mp4-to-mp3-audio-converter-guide", "How to convert MP4 to MP3 and pick the right audio format"]],
  "audio-converter": [["/blog/convert-mp4-to-mp3-audio-converter-guide", "MP3 vs WAV vs AAC: picking the right audio format"]],
  "og-preview-checker": [["/blog/open-graph-tags-social-preview-checker", "Open Graph tags explained"]],
  "metatag-generator": [["/blog/open-graph-tags-social-preview-checker", "Open Graph tags explained"]],
  "qr-generator": [["/blog/static-vs-dynamic-qr-codes", "Static vs dynamic QR codes: are free QR codes really free?"]],
  "today-islamic-date": [["/blog/islamic-date-saudi-arabia-vs-pakistan", "Why Saudi Arabia and Pakistan can differ by a day"]],
  "hijri-date-converter": [["/blog/islamic-date-saudi-arabia-vs-pakistan", "Why Saudi Arabia and Pakistan can differ by a day"]],
  "jfif-to-jpg": [["/blog/what-is-jfif-file-convert-to-jpg", "What is a JFIF file? 3 ways to convert JFIF to JPG"]],
};

export default function BlogGuideLinks({ slug }) {
  const links = GUIDES[slug];
  if (!links) return null;
  return (
    <aside aria-label="Related guide" className="bg-white px-6 pb-10">
      <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-[15px]">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-slate-500">Read the guide</p>
        {links.map(([href, label]) => (
          <p key={href}>
            <Link href={href} className="font-semibold text-teal-700 hover:underline">{label} →</Link>
          </p>
        ))}
      </div>
    </aside>
  );
}
