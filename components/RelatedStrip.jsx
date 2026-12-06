import Link from "next/link";
import { siteTools, findTool } from "@/lib/navTools";

/* "Related tools" row for tool pages that did not have one.
   Same wording as the shared ToolSections block; no headings added. */
export default function RelatedStrip({ path }) {
  const current = findTool(path);
  if (!current) return null;
  const sameGroup = siteTools.filter((t) => t.group === current.group && t.href !== path);
  const tools = sameGroup.slice(0, 8);
  if (!tools.length) return null;

  return (
    <section className="clx-related">
      <div className="clx-related-box">
        <p className="clx-related-title">You may also find these free tools helpful:</p>
        <div className="clx-related-list">
          {tools.map((t) => {
            const Icon = t.icon;
            return (
              <Link key={t.href} href={t.href} className="clx-related-chip">
                <span style={{ color: t.color }}>
                  <Icon size={15} aria-hidden="true" />
                </span>
                {t.label}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
