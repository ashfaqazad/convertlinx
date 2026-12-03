"use client";

import { useEffect, useRef, useState } from "react";
import { FileDown, Plus, Trash2, ImagePlus, X, FileText, Lock, Coins } from "lucide-react";
import { ToolHero, ToolSections } from "@/components/ToolSections";
import { TOOL_CONTENT } from "@/lib/toolContent";
import { CURRENCIES } from "@/lib/currencies";
import { invoiceTotals, lineAmount, formatAmount } from "@/lib/invoice";

const STORE = "clx-invoice-profile";
const COLORS = ["#4338CA", "#0F766E", "#DC2626", "#0369A1", "#1F2937", "#B45309"];

const today = () => new Date().toISOString().slice(0, 10);
const plusDays = (iso, d) => {
  const t = new Date(iso + "T00:00:00");
  t.setDate(t.getDate() + d);
  return t.toISOString().slice(0, 10);
};
const niceDate = (iso) =>
  iso ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso + "T00:00:00")) : "";
const newItem = () => ({ id: Math.random().toString(36).slice(2), desc: "", qty: "1", rate: "" });

// Redraw an uploaded logo as a small PNG so it is light to store and safe for the PDF
function loadLogo(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 400 / img.width, 200 / img.height);
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(img.width * scale));
      c.height = Math.max(1, Math.round(img.height * scale));
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve({ data: c.toDataURL("image/png"), w: c.width, h: c.height });
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("bad image")); };
    img.src = url;
  });
}

const hexToRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

export default function InvoiceGenerator({ seo }) {
  const [from, setFrom] = useState({ name: "", details: "" });
  const [to, setTo] = useState({ name: "", details: "" });
  const [meta, setMeta] = useState({ number: "INV-001", date: "", due: "" });
  const [currency, setCurrency] = useState("USD");
  const [items, setItems] = useState(() => [newItem()]);
  const [extra, setExtra] = useState({ discountPct: "", taxPct: "", shipping: "" });
  const [notes, setNotes] = useState("");
  const [terms, setTerms] = useState("");
  const [color, setColor] = useState(COLORS[0]);
  const [logo, setLogo] = useState(null);
  const [remember, setRemember] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const loaded = useRef(false);

  // dates and saved profile are read in the browser only
  useEffect(() => {
    const d = today();
    setMeta((m) => ({ ...m, date: d, due: plusDays(d, 14) }));
    try {
      const p = JSON.parse(localStorage.getItem(STORE) || "null");
      if (p) {
        if (p.from) setFrom(p.from);
        if (p.currency && CURRENCIES[p.currency]) setCurrency(p.currency);
        if (p.notes) setNotes(p.notes);
        if (p.terms) setTerms(p.terms);
        if (COLORS.includes(p.color)) setColor(p.color);
        if (p.logo?.data) setLogo(p.logo);
        if (p.number) setMeta((m) => ({ ...m, number: p.number }));
      }
    } catch { /* ignore */ }
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      if (remember) localStorage.setItem(STORE, JSON.stringify({ from, currency, notes, terms, color, logo, number: meta.number }));
      else localStorage.removeItem(STORE);
    } catch { /* storage full or blocked */ }
  }, [remember, from, currency, notes, terms, color, logo, meta.number]);

  const totals = invoiceTotals({ items, ...extra });
  const money = (v) => formatAmount(v, currency);
  const filled = items.filter((it) => it.desc.trim() || Number(it.rate));
  const canDownload = from.name.trim() && to.name.trim() && filled.length > 0;

  const setItem = (id, key) => (e) => setItems((list) => list.map((it) => (it.id === id ? { ...it, [key]: e.target.value } : it)));

  const onLogo = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      setLogo(await loadLogo(file));
      setError("");
    } catch {
      setError("That logo could not be read. Try a PNG or JPG file.");
    }
  };

  const download = async () => {
    if (!canDownload) return;
    setBusy(true);
    setError("");
    try {
      const [{ jsPDF }, { default: autoTable }] = await Promise.all([import("jspdf"), import("jspdf-autotable")]);
      const doc = new jsPDF({ unit: "mm", format: "a4" });
      const W = doc.internal.pageSize.getWidth();
      const M = 16;
      const rgb = hexToRgb(color);
      let y = M;

      if (logo) {
        const ratio = logo.w / logo.h;
        let h = 18, w = h * ratio;
        if (w > 55) { w = 55; h = w / ratio; }
        doc.addImage(logo.data, "PNG", M, y, w, h);
      }
      doc.setFont("helvetica", "bold").setFontSize(24).setTextColor(...rgb);
      doc.text("INVOICE", W - M, y + 8, { align: "right" });
      doc.setFont("helvetica", "normal").setFontSize(9.5).setTextColor(80);
      const metaLines = [`Invoice no: ${meta.number}`, `Date: ${niceDate(meta.date)}`, meta.due ? `Due: ${niceDate(meta.due)}` : ""].filter(Boolean);
      doc.text(metaLines, W - M, y + 15, { align: "right" });
      y += 34;

      const col = (title, who, x) => {
        doc.setFont("helvetica", "bold").setFontSize(8.5).setTextColor(...rgb);
        doc.text(title, x, y);
        doc.setFont("helvetica", "bold").setFontSize(11).setTextColor(30);
        doc.text(doc.splitTextToSize(who.name, 80), x, y + 6);
        doc.setFont("helvetica", "normal").setFontSize(9.5).setTextColor(90);
        const lines = doc.splitTextToSize(who.details || "", 80);
        doc.text(lines, x, y + 11.5);
        return y + 11.5 + lines.length * 4.3;
      };
      y = Math.max(col("FROM", from, M), col("BILL TO", to, W / 2 + 4)) + 6;

      autoTable(doc, {
        startY: y,
        margin: { left: M, right: M },
        head: [["Description", "Qty", "Rate", "Amount"]],
        body: filled.map((it) => [it.desc, String(it.qty || 0), money(it.rate), money(lineAmount(it))]),
        styles: { font: "helvetica", fontSize: 9.5, cellPadding: 3, textColor: 40 },
        headStyles: { fillColor: rgb, textColor: 255, fontStyle: "bold" },
        columnStyles: { 1: { halign: "right", cellWidth: 18 }, 2: { halign: "right", cellWidth: 34 }, 3: { halign: "right", cellWidth: 36 } },
        alternateRowStyles: { fillColor: [248, 250, 252] },
        didParseCell: (c) => { if (c.section === "head" && c.column.index > 0) c.cell.styles.halign = "right"; },
      });
      y = doc.lastAutoTable.finalY + 8;

      const rows = [["Subtotal", money(totals.subtotal)]];
      if (totals.discount) rows.push([`Discount (${Number(extra.discountPct)}%)`, `-${money(totals.discount)}`]);
      if (totals.tax) rows.push([`Tax (${Number(extra.taxPct)}%)`, money(totals.tax)]);
      if (totals.shipping) rows.push(["Shipping", money(totals.shipping)]);
      doc.setFontSize(10);
      for (const [k, v] of rows) {
        if (y > 270) { doc.addPage(); y = M; }
        doc.setFont("helvetica", "normal").setTextColor(90).text(k, W - M - 50, y);
        doc.setTextColor(30).text(v, W - M, y, { align: "right" });
        y += 6;
      }
      doc.setFillColor(...rgb).rect(W - M - 56, y - 2, 56, 10, "F");
      doc.setFont("helvetica", "bold").setFontSize(11).setTextColor(255);
      doc.text("Total", W - M - 52, y + 4.6);
      doc.text(money(totals.total), W - M - 3, y + 4.6, { align: "right" });
      y += 18;

      const block = (title, text) => {
        if (!text.trim()) return;
        const lines = doc.splitTextToSize(text, W - 2 * M);
        if (y + 8 + lines.length * 4.3 > 285) { doc.addPage(); y = M; }
        doc.setFont("helvetica", "bold").setFontSize(8.5).setTextColor(...rgb).text(title, M, y);
        doc.setFont("helvetica", "normal").setFontSize(9.5).setTextColor(70).text(lines, M, y + 5.5);
        y += 10 + lines.length * 4.3;
      };
      block("NOTES / PAYMENT DETAILS", notes);
      block("TERMS", terms);

      const safe = (meta.number || "invoice").replace(/[^\w.-]+/g, "-");
      doc.save(`${safe}.pdf`);
    } catch (e) {
      console.error(e);
      setError("The PDF could not be created. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const field = (label, value, onChange, props = {}) => (
    <label className="block min-w-0">
      <span className="uc-select-label">{label}</span>
      <input className="dc-field mt-field-sm" value={value} onChange={onChange} {...props} />
    </label>
  );
  const area = (label, value, onChange, placeholder) => (
    <label className="block min-w-0">
      <span className="uc-select-label">{label}</span>
      <textarea className="dc-field mt-field-sm" rows={3} value={value} placeholder={placeholder} onChange={onChange} />
    </label>
  );

  return (
    <main className="uc-page dc-page dc-invoice">
      <ToolHero crumb="Invoice Generator" title="Invoice" accent="Generator"
        intro="Make a clean, professional invoice in a minute. Add your logo, client and items, then download it as a PDF. Nothing is uploaded." />

      <section className="uc-section-main py-10 px-6">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-6 items-start">
          <div className="uc-tool-card">
            <p className="mt-section-title" style={{ marginTop: 0 }}>Your details</p>
            <div className="flex items-center gap-3 mb-3">
              {logo ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={logo.data} alt="Your logo" className="inv-logo" />
                  <button type="button" className="mt-btn-ghost" onClick={() => setLogo(null)}><X className="w-4 h-4" /> Remove logo</button>
                </>
              ) : (
                <label className="mt-btn-ghost">
                  <ImagePlus className="w-4 h-4" /> Add logo (optional)
                  <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={onLogo} />
                </label>
              )}
            </div>
            <div className="space-y-3">
              {field("Business or your name", from.name, (e) => setFrom({ ...from, name: e.target.value }), { placeholder: "e.g. Ali Designs" })}
              {area("Address, email, phone", from.details, (e) => setFrom({ ...from, details: e.target.value }), "Street, city\nemail@example.com")}
            </div>

            <p className="mt-section-title">Bill to</p>
            <div className="space-y-3">
              {field("Client name", to.name, (e) => setTo({ ...to, name: e.target.value }), { placeholder: "e.g. Acme Ltd" })}
              {area("Client address and email", to.details, (e) => setTo({ ...to, details: e.target.value }), "Street, city, country")}
            </div>

            <p className="mt-section-title">Invoice</p>
            <div className="mt-grid-3">
              {field("Invoice no.", meta.number, (e) => setMeta({ ...meta, number: e.target.value }))}
              {field("Date", meta.date, (e) => setMeta({ ...meta, date: e.target.value }), { type: "date" })}
              {field("Due date", meta.due, (e) => setMeta({ ...meta, due: e.target.value }), { type: "date" })}
            </div>
            <label className="block mt-3">
              <span className="uc-select-label">Currency</span>
              <select className="uc-select" value={currency} onChange={(e) => setCurrency(e.target.value)}>
                {Object.keys(CURRENCIES).map((c) => <option key={c} value={c}>{`${c} - ${CURRENCIES[c]}`}</option>)}
              </select>
            </label>

            <p className="mt-section-title">Items</p>
            <table className="inv-items">
              <thead>
                <tr><th>Description</th><th style={{ width: 70 }}>Qty</th><th style={{ width: 100 }}>Rate</th><th style={{ width: 30 }} /></tr>
              </thead>
              <tbody>
                {items.map((it) => (
                  <tr key={it.id}>
                    <td><input className="dc-field mt-field-sm" aria-label="Description" value={it.desc} onChange={setItem(it.id, "desc")} placeholder="Logo design" /></td>
                    <td><input className="dc-field mt-field-sm" aria-label="Quantity" type="number" inputMode="decimal" step="any" value={it.qty} onChange={setItem(it.id, "qty")} /></td>
                    <td><input className="dc-field mt-field-sm" aria-label="Rate" type="number" inputMode="decimal" step="any" value={it.rate} onChange={setItem(it.id, "rate")} placeholder="0" /></td>
                    <td>
                      <button type="button" className="inv-del" aria-label="Remove item" disabled={items.length === 1}
                        onClick={() => setItems((l) => l.filter((x) => x.id !== it.id))}>
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button type="button" className="mt-btn-ghost mt-1" onClick={() => setItems((l) => [...l, newItem()])}>
              <Plus className="w-4 h-4" /> Add item
            </button>

            <div className="mt-grid-3 mt-4">
              {field("Discount (%)", extra.discountPct, (e) => setExtra({ ...extra, discountPct: e.target.value }), { type: "number", inputMode: "decimal", step: "any", placeholder: "0" })}
              {field("Tax (%)", extra.taxPct, (e) => setExtra({ ...extra, taxPct: e.target.value }), { type: "number", inputMode: "decimal", step: "any", placeholder: "0" })}
              {field("Shipping", extra.shipping, (e) => setExtra({ ...extra, shipping: e.target.value }), { type: "number", inputMode: "decimal", step: "any", placeholder: "0" })}
            </div>

            <p className="mt-section-title">Notes</p>
            <div className="space-y-3">
              {area("Payment details", notes, (e) => setNotes(e.target.value), "Bank name, account title, IBAN or Payoneer email")}
              {area("Terms", terms, (e) => setTerms(e.target.value), "e.g. Payment due within 14 days. Thank you!")}
            </div>

            <p className="mt-section-title">Colour</p>
            <div className="flex gap-3" role="group" aria-label="Invoice colour">
              {COLORS.map((c) => (
                <button key={c} type="button" className="inv-swatch clx-keep-colors" style={{ background: c }}
                  aria-label={`Colour ${c}`} aria-pressed={color === c} onClick={() => setColor(c)} />
              ))}
            </div>

            <label className="flex items-center gap-2 mt-5 text-sm" style={{ color: "#374151" }}>
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
              Remember my details, logo and notes on this device
            </label>
          </div>

          <div className="lg:sticky lg:top-24 space-y-4">
            <div className="inv-preview clx-keep-colors" aria-label="Invoice preview">
              <div className="flex justify-between items-start gap-4">
                <div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {logo && <img src={logo.data} alt="" className="inv-logo mb-2" />}
                </div>
                <div className="text-right">
                  <div style={{ color, fontSize: "1.6rem", fontWeight: 800, letterSpacing: "0.04em" }}>INVOICE</div>
                  <div style={{ color: "#6B7280" }}>{`No. ${meta.number}`}</div>
                  <div style={{ color: "#6B7280" }}>{`Date: ${niceDate(meta.date)}`}</div>
                  {meta.due && <div style={{ color: "#6B7280" }}>{`Due: ${niceDate(meta.due)}`}</div>}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-5">
                {[["FROM", from], ["BILL TO", to]].map(([t, who]) => (
                  <div key={t} className="min-w-0">
                    <div style={{ color, fontSize: "0.68rem", fontWeight: 800 }}>{t}</div>
                    <div style={{ fontWeight: 700, color: "#111827" }}>{who.name || "—"}</div>
                    <div style={{ color: "#6B7280", whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{who.details}</div>
                  </div>
                ))}
              </div>
              <table>
                <thead>
                  <tr style={{ background: color }}><th>Description</th><th className="num">Qty</th><th className="num">Rate</th><th className="num">Amount</th></tr>
                </thead>
                <tbody>
                  {(filled.length ? filled : [newItem()]).map((it) => (
                    <tr key={it.id}>
                      <td style={{ overflowWrap: "anywhere" }}>{it.desc || <span style={{ color: "#9CA3AF" }}>Your item</span>}</td>
                      <td className="num">{it.qty || 0}</td>
                      <td className="num">{money(it.rate)}</td>
                      <td className="num">{money(lineAmount(it))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="ml-auto mt-4" style={{ maxWidth: 240 }}>
                <div className="flex justify-between"><span style={{ color: "#6B7280" }}>Subtotal</span><span>{money(totals.subtotal)}</span></div>
                {totals.discount > 0 && <div className="flex justify-between"><span style={{ color: "#6B7280" }}>{`Discount (${Number(extra.discountPct)}%)`}</span><span>{`-${money(totals.discount)}`}</span></div>}
                {totals.tax !== 0 && <div className="flex justify-between"><span style={{ color: "#6B7280" }}>{`Tax (${Number(extra.taxPct)}%)`}</span><span>{money(totals.tax)}</span></div>}
                {totals.shipping !== 0 && <div className="flex justify-between"><span style={{ color: "#6B7280" }}>Shipping</span><span>{money(totals.shipping)}</span></div>}
                <div className="flex justify-between mt-2 px-2 py-1.5 rounded-md" style={{ background: color, color: "#fff", fontWeight: 800 }}>
                  <span>Total</span><span>{money(totals.total)}</span>
                </div>
              </div>
              {notes.trim() && (
                <div className="mt-5">
                  <div style={{ color, fontSize: "0.68rem", fontWeight: 800 }}>NOTES / PAYMENT DETAILS</div>
                  <div style={{ color: "#4B5563", whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{notes}</div>
                </div>
              )}
              {terms.trim() && (
                <div className="mt-3">
                  <div style={{ color, fontSize: "0.68rem", fontWeight: 800 }}>TERMS</div>
                  <div style={{ color: "#4B5563", whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{terms}</div>
                </div>
              )}
            </div>

            <button type="button" className="mt-btn w-full" onClick={download} disabled={!canDownload || busy}>
              <FileDown className="w-5 h-5" /> {busy ? "Making PDF…" : "Download PDF"}
            </button>
            {!canDownload && <p className="mt-help text-center">Add your name, the client name and at least one item to download.</p>}
            {error && <p className="dc-error" role="alert">{error}</p>}
          </div>
        </div>
      </section>

      <ToolSections
        benefits={[
          { icon: FileText, color: "#4338CA", title: "Clean PDF", desc: "A tidy A4 invoice with your logo, items, tax and totals." },
          { icon: Coins, color: "#15803D", title: "Any Currency", desc: "Bill in dollars, rupees, riyals, euros, pounds and more." },
          { icon: Lock, color: "#F59E0B", title: "Private", desc: "Everything stays in your browser. Nothing is uploaded or stored on a server." },
        ]}
        steps={seo.howItWorks}
        related={[
          ["/signature-maker", "Signature Maker"],
          ["/dollar-rate-comparison", "Dollar Rate Comparison"],
          ["/currency-converter", "Currency Converter"],
          ["/text-to-pdf", "Text to PDF"],
          ["/qr-generator", "QR Code Generator"],
        ]}
        content={TOOL_CONTENT["invoice-generator"]}
        ctaTitle="Make your next invoice"
        ctaText="Free, no signup, and your invoice never leaves your device."
      />
    </main>
  );
}
