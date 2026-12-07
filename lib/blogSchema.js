// Structured data for blog posts: Article for every post, and FAQPage built from
// the post's own FAQ section, so the schema always matches the visible text.

const SITE = "https://convertlinx.com";
const DEFAULT_IMAGE = `${SITE}/og-image.png`;

const ENTITIES = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&nbsp;": " ", "&rarr;": "→", "&larr;": "←" };

/** HTML fragment to plain text, as a reader sees it. */
export function htmlToText(html) {
  return html
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z#0-9]+;/gi, (e) => ENTITIES[e] ?? e)
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Finds the "Frequently asked questions" heading in a post's HTML and reads the
 * question/answer pairs below it, up to the next h2/h3 heading. Supports the
 * layouts used in the blog:
 *   <p><strong>Question?</strong> Answer</p>
 *   <strong>Question?</strong> <p>Answer</p>
 *   <h4>Question?</h4> <p>Answer</p>
 */
export function extractFaqs(html) {
  const head = /<h[23][^>]*>\s*(frequently asked questions|faqs?)\s*<\/h[23]>/i.exec(html);
  if (!head) return [];
  const rest = html.slice(head.index + head[0].length);
  const next = rest.search(/<h[23][\s>]/i);
  const section = next === -1 ? rest : rest.slice(0, next);

  const faqs = [];
  const inline = /<p[^>]*>\s*<strong[^>]*>([\s\S]*?)<\/strong>([\s\S]*?)<\/p>/gi;
  const block = /<(?:strong|h4)[^>]*>([\s\S]*?)<\/(?:strong|h4)>\s*<p[^>]*>([\s\S]*?)<\/p>/gi;
  for (const re of [inline, block]) {
    let m;
    while ((m = re.exec(section)) !== null) {
      const q = htmlToText(m[1]);
      const a = htmlToText(m[2]);
      if (q.endsWith("?") && a && !faqs.some((f) => f.q === q)) faqs.push({ q, a });
    }
    if (faqs.length) break;
  }
  return faqs;
}

const toIso = (blog) => {
  if (blog.isoDate) return blog.isoDate;
  const d = new Date(`${blog.date} UTC`);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString().slice(0, 10);
};

/** Article and (when the post has FAQs) FAQPage JSON-LD for one post. */
export function blogSchemas(blog) {
  const url = `${SITE}/blog/${blog.slug}`;
  const date = toIso(blog);
  const org = { "@type": "Organization", name: "ConvertLinx", url: SITE, logo: { "@type": "ImageObject", url: `${SITE}/logo.svg` } };
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: blog.title,
      description: blog.description,
      ...(date ? { datePublished: date, dateModified: blog.modified || date } : {}),
      author: { "@type": "Organization", name: "ConvertLinx", url: SITE },
      publisher: org,
      image: blog.image ? `${SITE}${blog.image}` : DEFAULT_IMAGE,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      url,
    },
  ];
  const faqs = blog.faqs || extractFaqs(blog.content);
  if (faqs.length) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  return schemas;
}

/** Visible FAQ markup for posts that keep their FAQs in a `faqs` array. */
export function faqHtml(faqs) {
  return faqs.map((f) => `<p><strong>${f.q}</strong><br />${f.a}</p>`).join("\n\n");
}
