import { useMemo, useState } from "react";
import { ButtonLink, Eyebrow } from "./ui";

type QuoteLine = {
  id: string;
  description: string;
  unit: string;
  qty: number;
  unitPrice: number;
};

type PresetKey = "ppe" | "service" | "blank";

type QuoteState = {
  preset: PresetKey;
  company: string;
  regAndVat: string;
  companyContact: string;
  clientCompany: string;
  clientContact: string;
  quoteNumber: string;
  quoteDate: string;
  validDays: number;
  leadTime: string;
  paymentTerms: string;
  bankDetails: string;
  includeVat: boolean;
  lines: QuoteLine[];
};

const PRESETS: Record<PresetKey, QuoteState> = {
  ppe: {
    preset: "ppe",
    company: "Apex Industrial Safety (Sample Pty Ltd)",
    regAndVat: "Reg 2020/000000/07 · VAT 4000000000",
    companyContact: "Johannesburg · quotes@example.co.za",
    clientCompany: "Highveld Site Security (Sample)",
    clientContact: "Thabo",
    quoteNumber: "Q-2026-0142",
    quoteDate: "2026-12-04",
    validDays: 14,
    leadTime: "7 to 10 working days from deposit",
    paymentTerms: "50% deposit, balance on delivery",
    bankDetails: "FNB Business · Acc 6200 0000 000 · Branch 250655 · Ref: Quote #",
    includeVat: true,
    lines: [
      { id: "p1", description: "SABS Reflective Hi-Vis Vest (Lime, Class 2, M–2XL)", unit: "Each", qty: 60, unitPrice: 85 },
      { id: "p2", description: "D59 Flame-Retardant Conti Suit (Navy, Sizes 34–46)", unit: "Set", qty: 40, unitPrice: 465 },
      { id: "p3", description: "SABS Steel-Toe Chelsea Safety Boots (Sizes 6–12)", unit: "Pair", qty: 40, unitPrice: 520 },
      { id: "p4", description: "Industrial Hard Hat with 4-Point Chin Strap", unit: "Each", qty: 40, unitPrice: 95 },
      { id: "p5", description: "Left-Chest Logo Embroidery (Digitising + 40 Garments)", unit: "Batch", qty: 1, unitPrice: 1450 },
      { id: "p6", description: "Gauteng Metro Courier & Site Drop-Off", unit: "Trip", qty: 1, unitPrice: 650 },
    ],
  },
  service: {
    preset: "service",
    company: "Your Business (Pty) Ltd",
    regAndVat: "Reg 2024/000000/07 · VAT 4000000000",
    companyContact: "Johannesburg · hello@yourbusiness.co.za",
    clientCompany: "Client Company (Pty) Ltd",
    clientContact: "Nomsa",
    quoteNumber: "Q-2026-0088",
    quoteDate: "2026-12-04",
    validDays: 14,
    leadTime: "Start within 5 working days of sign-off",
    paymentTerms: "50% upfront, 50% on handover",
    bankDetails: "Standard Bank · Acc 000 000 000 · Branch 051001 · Ref: Quote #",
    includeVat: true,
    lines: [
      { id: "s1", description: "Site Audit & Scope Sign-Off", unit: "Day", qty: 1, unitPrice: 4500 },
      { id: "s2", description: "Core Installation & Setup", unit: "Project", qty: 1, unitPrice: 14500 },
      { id: "s3", description: "Staff Handover & Printed SOP Pack", unit: "Session", qty: 1, unitPrice: 3200 },
    ],
  },
  blank: {
    preset: "blank",
    company: "Your Company (Pty) Ltd",
    regAndVat: "CIPC Reg · VAT No. (or Non-VAT)",
    companyContact: "City · quotes@yourcompany.co.za",
    clientCompany: "Client Name",
    clientContact: "Client Contact",
    quoteNumber: "Q-2026-0001",
    quoteDate: "2026-12-04",
    validDays: 14,
    leadTime: "Confirm lead time before sending",
    paymentTerms: "50% deposit, balance on delivery",
    bankDetails: "Bank Name · Account No. · Branch Code · Ref: Quote #",
    includeVat: true,
    lines: [
      { id: "b1", description: "Item or service description", unit: "Each", qty: 1, unitPrice: 0 },
      { id: "b2", description: "Second line item", unit: "Each", qty: 0, unitPrice: 0 },
    ],
  },
};

const formatRand = (n: number) => {
  const fixed = Math.round(n * 100) / 100;
  const [whole, dec] = fixed.toFixed(2).split(".");
  return `R${whole.replace(/\B(?=(\d{3})+(?!\d))/g, " ")}.${dec}`;
};

type FollowUpKey = "send" | "chase48" | "expiry";

/**
 * Interactive South African Quotation Toolkit:
 * - Free editable Excel (.xlsx) workbook download (3 tabs, zero signup)
 * - In-browser SA VAT PDF quote builder with worked PPE example
 * - Dynamic WhatsApp follow-up message generator
 */
export function QuotationToolkit() {
  const [state, setState] = useState<QuoteState>(PRESETS.ppe);
  const [followUpTab, setFollowUpTab] = useState<FollowUpKey>("send");
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [hasExported, setHasExported] = useState(false);

  const totals = useMemo(() => {
    const subtotal = state.lines.reduce((sum, l) => sum + (Number(l.qty) || 0) * (Number(l.unitPrice) || 0), 0);
    const vat = state.includeVat ? subtotal * 0.15 : 0;
    const total = subtotal + vat;
    return { subtotal, vat, total };
  }, [state.lines, state.includeVat]);

  const followUpMessages = useMemo(() => {
    const first = state.clientContact.trim() || "there";
    const firm = state.company.trim() || "our team";
    const qNo = state.quoteNumber.trim() || "your quote";
    const totalStr = formatRand(totals.total);
    const vatLabel = state.includeVat ? "incl. VAT" : "excl. VAT";
    const lead = state.leadTime.trim() || "confirmed on order";

    return {
      send: `Hi ${first}, here is quote ${qNo} from ${firm} for ${totalStr} (${vatLabel}). Lead time is ${lead}, and this quote stays valid for ${state.validDays} days. Let me know if you want to adjust any quantities or sizes.`,
      chase48: `Hi ${first}, checking in on quote ${qNo} (${totalStr}) from ${firm}. Did everything match what your team needs, or should we tweak a line item? Happy to confirm stock dates today.`,
      expiry: `Hi ${first}, quick heads-up that quote ${qNo} (${totalStr}) reaches its ${state.validDays}-day validity window soon. Reply here if you want us to hold current pricing or refresh the quote for you.`,
    };
  }, [state, totals.total]);

  const activeMessage = followUpMessages[followUpTab];

  const updateField = <K extends keyof QuoteState>(key: K, value: QuoteState[K]) => {
    setState((prev) => ({ ...prev, [key]: value }));
  };

  const updateLine = (id: string, field: keyof QuoteLine, value: string | number) => {
    setState((prev) => ({
      ...prev,
      lines: prev.lines.map((line) => (line.id === id ? { ...line, [field]: value } : line)),
    }));
  };

  const addLine = () => {
    setState((prev) => ({
      ...prev,
      lines: [
        ...prev.lines,
        { id: `row-${Date.now()}`, description: "", unit: "Each", qty: 1, unitPrice: 0 },
      ],
    }));
  };

  const removeLine = (id: string) => {
    setState((prev) => ({
      ...prev,
      lines: prev.lines.length > 1 ? prev.lines.filter((l) => l.id !== id) : prev.lines,
    }));
  };

  const loadPreset = (preset: PresetKey) => {
    setState(PRESETS[preset]);
  };

  const handlePrintPdf = () => {
    setHasExported(true);
    window.print();
  };

  const handleDownloadCsv = () => {
    setHasExported(true);
    const esc = (v: string | number) => `"${String(v).replaceAll('"', '""')}"`;
    const rows = [
      ["QUOTATION", state.quoteNumber, "Date", state.quoteDate, "Valid (days)", state.validDays],
      ["From", state.company, state.regAndVat, state.companyContact],
      ["To", state.clientCompany, state.clientContact],
      [],
      ["#", "Description", "Unit", "Qty", "Unit Price (ZAR)", "Line Total (ZAR)"],
      ...state.lines.map((l, idx) => [
        idx + 1,
        l.description,
        l.unit,
        l.qty,
        l.unitPrice.toFixed(2),
        ((Number(l.qty) || 0) * (Number(l.unitPrice) || 0)).toFixed(2),
      ]),
      [],
      ["", "", "", "", "Subtotal", totals.subtotal.toFixed(2)],
      ["", "", "", "", state.includeVat ? "VAT (15%)" : "VAT (0%)", totals.vat.toFixed(2)],
      ["", "", "", "", "TOTAL DUE (ZAR)", totals.total.toFixed(2)],
      [],
      ["Lead Time", state.leadTime, "Terms", state.paymentTerms],
      ["Banking", state.bankDetails],
    ];
    const csv = rows.map((r) => r.map(esc).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(state.quoteNumber || "quotation").replace(/[^a-zA-Z0-9_-]/g, "-")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyFollowUp = async () => {
    setHasExported(true);
    try {
      await navigator.clipboard.writeText(activeMessage);
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 2200);
    } catch {
      setCopiedMsg(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* ---------- 1. Instant Download & Preset Bar (no signup) ---------- */}
      <div className="gc-no-print rounded-[1.75rem] border border-midnight/15 bg-midnight p-6 text-cream md:p-7">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="max-w-[46ch]">
            <Eyebrow>Zero signup · Runs in your browser</Eyebrow>
            <h2 className="mt-2.5 text-2xl text-cream md:text-3xl">
              Download the Excel template or build your PDF quote now.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-cream/75">
              You get a blank SA quote, a worked PPE sample, and a quote time tracker in one workbook.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="/downloads/growthcred-sa-quotation-template.xlsx"
              download="growthcred-sa-quotation-template.xlsx"
              onClick={() => setHasExported(true)}
              className="gc-press inline-flex min-h-11 items-center justify-center rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-midnight no-underline transition-colors hover:bg-gold-soft"
            >
              Download Excel (.xlsx)
            </a>
            <button
              type="button"
              onClick={handlePrintPdf}
              className="gc-press inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-cream/30 bg-transparent px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:border-gold hover:text-gold"
            >
              Print / Save PDF
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-cream/10 pt-4">
          <span className="mr-2 font-mono text-[12px] uppercase tracking-[0.14em] text-cream/60">
            Load example:
          </span>
          {(
            [
              ["ppe", "Worked PPE & Uniform Quote"],
              ["service", "Service / Project Quote"],
              ["blank", "Blank SA Quote"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => loadPreset(key)}
              className={`gc-press min-h-11 cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                state.preset === key
                  ? "bg-white text-midnight"
                  : "border border-cream/20 bg-white/5 text-cream/85 hover:border-gold"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ---------- 2. Quote Editor Form (hidden when printing PDF) ---------- */}
      <div className="gc-no-print rounded-[1.75rem] border border-midnight/10 bg-[#f1ede3] p-5 md:p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h3 className="text-xl text-midnight">1. Edit your quote details</h3>
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-semibold text-midnight">
            <input
              type="checkbox"
              checked={state.includeVat}
              onChange={(e) => updateField("includeVat", e.target.checked)}
              className="h-4 w-4 accent-gold"
            />
            <span>Include 15% SA VAT</span>
          </label>
        </div>

        {state.preset === "ppe" && (
          <p className="mt-2 rounded-xl border border-gold/40 bg-gold-soft/20 px-3.5 py-2 text-xs font-medium text-midnight">
            Worked PPE sample loaded with illustrative prices. Replace them with your own price list before sending.
          </p>
        )}

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="qt-company" className="block text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              Your company name
            </label>
            <input
              id="qt-company"
              type="text"
              value={state.company}
              onChange={(e) => updateField("company", e.target.value)}
              className="mt-1 w-full rounded-xl border border-midnight/15 bg-white px-3.5 py-2.5 text-sm text-midnight outline-none focus:border-gold"
            />
          </div>
          <div>
            <label htmlFor="qt-reg" className="block text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              CIPC Reg &amp; VAT number
            </label>
            <input
              id="qt-reg"
              type="text"
              value={state.regAndVat}
              onChange={(e) => updateField("regAndVat", e.target.value)}
              className="mt-1 w-full rounded-xl border border-midnight/15 bg-white px-3.5 py-2.5 text-sm text-midnight outline-none focus:border-gold"
            />
          </div>
          <div>
            <label htmlFor="qt-client" className="block text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              Client company
            </label>
            <input
              id="qt-client"
              type="text"
              value={state.clientCompany}
              onChange={(e) => updateField("clientCompany", e.target.value)}
              className="mt-1 w-full rounded-xl border border-midnight/15 bg-white px-3.5 py-2.5 text-sm text-midnight outline-none focus:border-gold"
            />
          </div>
          <div>
            <label htmlFor="qt-contact" className="block text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              Client contact name
            </label>
            <input
              id="qt-contact"
              type="text"
              value={state.clientContact}
              onChange={(e) => updateField("clientContact", e.target.value)}
              className="mt-1 w-full rounded-xl border border-midnight/15 bg-white px-3.5 py-2.5 text-sm text-midnight outline-none focus:border-gold"
            />
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="qt-num" className="block text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              Quote number
            </label>
            <input
              id="qt-num"
              type="text"
              value={state.quoteNumber}
              onChange={(e) => updateField("quoteNumber", e.target.value)}
              className="mt-1 w-full rounded-xl border border-midnight/15 bg-white px-3.5 py-2.5 text-sm text-midnight outline-none focus:border-gold"
            />
          </div>
          <div>
            <label htmlFor="qt-date" className="block text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              Quote date
            </label>
            <input
              id="qt-date"
              type="date"
              value={state.quoteDate}
              onChange={(e) => updateField("quoteDate", e.target.value)}
              className="mt-1 w-full rounded-xl border border-midnight/15 bg-white px-3.5 py-2.5 text-sm text-midnight outline-none focus:border-gold"
            />
          </div>
          <div>
            <label htmlFor="qt-valid" className="block text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              Valid for (days)
            </label>
            <input
              id="qt-valid"
              type="number"
              min={1}
              max={90}
              value={state.validDays}
              onChange={(e) => updateField("validDays", Number(e.target.value) || 14)}
              className="mt-1 w-full rounded-xl border border-midnight/15 bg-white px-3.5 py-2.5 text-sm text-midnight outline-none focus:border-gold"
            />
          </div>
        </div>

        {/* Line items editor */}
        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              Line items (ZAR)
            </span>
            <button
              type="button"
              onClick={addLine}
              className="gc-press cursor-pointer rounded-full border border-midnight/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-midnight transition-colors hover:border-gold hover:text-gold"
            >
              + Add line item
            </button>
          </div>

          <div className="space-y-2.5">
            {state.lines.map((line, i) => (
              <div
                key={line.id}
                className="grid gap-2 rounded-xl border border-midnight/10 bg-white p-3 sm:grid-cols-[minmax(0,1fr)_5.5rem_5rem_7rem_auto]"
              >
                <input
                  type="text"
                  aria-label={`Line ${i + 1} description`}
                  placeholder="Item or service description"
                  value={line.description}
                  onChange={(e) => updateLine(line.id, "description", e.target.value)}
                  className="rounded-lg border border-midnight/10 bg-paper px-3 py-2 text-sm text-midnight outline-none focus:border-gold"
                />
                <input
                  type="text"
                  aria-label={`Line ${i + 1} unit`}
                  placeholder="Unit"
                  value={line.unit}
                  onChange={(e) => updateLine(line.id, "unit", e.target.value)}
                  className="rounded-lg border border-midnight/10 bg-paper px-2.5 py-2 text-sm text-midnight outline-none focus:border-gold"
                />
                <input
                  type="number"
                  min={0}
                  step="1"
                  aria-label={`Line ${i + 1} quantity`}
                  value={line.qty}
                  onChange={(e) => updateLine(line.id, "qty", Number(e.target.value))}
                  className="rounded-lg border border-midnight/10 bg-paper px-2.5 py-2 text-right font-mono text-sm text-midnight outline-none focus:border-gold"
                />
                <input
                  type="number"
                  min={0}
                  step="0.5"
                  aria-label={`Line ${i + 1} unit price in ZAR`}
                  value={line.unitPrice}
                  onChange={(e) => updateLine(line.id, "unitPrice", Number(e.target.value))}
                  className="rounded-lg border border-midnight/10 bg-paper px-2.5 py-2 text-right font-mono text-sm text-midnight outline-none focus:border-gold"
                />
                <button
                  type="button"
                  onClick={() => removeLine(line.id)}
                  aria-label={`Remove line ${i + 1}`}
                  className="cursor-pointer rounded-lg px-2.5 py-2 text-xs font-semibold text-muted transition-colors hover:bg-midnight/5 hover:text-midnight"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="qt-lead" className="block text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              Lead time &amp; payment terms
            </label>
            <input
              id="qt-lead"
              type="text"
              value={state.leadTime}
              onChange={(e) => updateField("leadTime", e.target.value)}
              className="mt-1 w-full rounded-xl border border-midnight/15 bg-white px-3.5 py-2.5 text-sm text-midnight outline-none focus:border-gold"
            />
          </div>
          <div>
            <label htmlFor="qt-bank" className="block text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              Banking details (printed on quote)
            </label>
            <input
              id="qt-bank"
              type="text"
              value={state.bankDetails}
              onChange={(e) => updateField("bankDetails", e.target.value)}
              className="mt-1 w-full rounded-xl border border-midnight/15 bg-white px-3.5 py-2.5 text-sm text-midnight outline-none focus:border-gold"
            />
          </div>
        </div>
      </div>

      {/* ---------- 3. Live Printable A4 Quote Sheet ---------- */}
      <div className="gc-print-sheet rounded-[1.75rem] border border-midnight/15 bg-white p-6 shadow-sm md:p-9">
        <div className="gc-no-print mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-midnight/10 pb-4">
          <h3 className="text-xl text-midnight">2. Preview &amp; export your quote</h3>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handlePrintPdf}
              className="gc-press min-h-11 cursor-pointer rounded-full bg-midnight px-4 py-2 text-xs font-semibold text-cream transition-colors hover:bg-gold hover:text-midnight"
            >
              Print / Save PDF Quote
            </button>
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="gc-press min-h-11 cursor-pointer rounded-full border border-midnight/20 bg-paper px-4 py-2 text-xs font-semibold text-midnight transition-colors hover:border-gold hover:text-gold"
            >
              Export filled Excel CSV
            </button>
          </div>
        </div>

        {/* Clean printed header */}
        <div className="flex flex-wrap items-start justify-between gap-6 border-b-2 border-midnight pb-5">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-gold">Quotation</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-midnight">{state.company}</p>
            <p className="mt-1 text-xs text-muted">{state.regAndVat}</p>
            <p className="text-xs text-muted">{state.companyContact}</p>
          </div>
          <dl className="space-y-1 text-right text-sm">
            <div>
              <dt className="inline font-mono text-xs uppercase text-muted">Quote #: </dt>
              <dd className="inline font-mono font-semibold text-midnight">{state.quoteNumber}</dd>
            </div>
            <div>
              <dt className="inline font-mono text-xs uppercase text-muted">Date: </dt>
              <dd className="inline font-mono text-midnight">{state.quoteDate}</dd>
            </div>
            <div>
              <dt className="inline font-mono text-xs uppercase text-muted">Valid: </dt>
              <dd className="inline font-mono text-midnight">{state.validDays} days</dd>
            </div>
          </dl>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted">Quoted to</p>
            <p className="mt-1 font-semibold text-midnight">{state.clientCompany}</p>
            <p className="text-sm text-ink">Attn: {state.clientContact}</p>
          </div>
          <div className="sm:text-right">
            <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted">Lead time &amp; terms</p>
            <p className="mt-1 text-sm text-midnight">{state.leadTime}</p>
            <p className="text-xs text-muted">{state.paymentTerms}</p>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[30rem] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-midnight text-cream">
                <th scope="col" className="px-3 py-2.5 font-mono text-xs uppercase">Item</th>
                <th scope="col" className="px-3 py-2.5 font-mono text-xs uppercase">Unit</th>
                <th scope="col" className="px-3 py-2.5 text-right font-mono text-xs uppercase">Qty</th>
                <th scope="col" className="px-3 py-2.5 text-right font-mono text-xs uppercase">Unit Price</th>
                <th scope="col" className="px-3 py-2.5 text-right font-mono text-xs uppercase">Line Total</th>
              </tr>
            </thead>
            <tbody>
              {state.lines.map((l) => {
                const lineTotal = (Number(l.qty) || 0) * (Number(l.unitPrice) || 0);
                return (
                  <tr key={l.id} className="border-b border-midnight/10 odd:bg-paper/60">
                    <td className="px-3 py-2.5 text-midnight">{l.description || "—"}</td>
                    <td className="px-3 py-2.5 text-muted">{l.unit}</td>
                    <td className="px-3 py-2.5 text-right font-mono text-midnight">{l.qty}</td>
                    <td className="px-3 py-2.5 text-right font-mono text-midnight">{formatRand(Number(l.unitPrice) || 0)}</td>
                    <td className="px-3 py-2.5 text-right font-mono font-semibold text-midnight">{formatRand(lineTotal)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex justify-end">
          <dl className="w-full max-w-[20rem] space-y-2 text-sm">
            <div className="flex justify-between border-b border-midnight/10 pb-1.5">
              <dt className="text-muted">Subtotal</dt>
              <dd className="font-mono font-semibold text-midnight">{formatRand(totals.subtotal)}</dd>
            </div>
            <div className="flex justify-between border-b border-midnight/10 pb-1.5">
              <dt className="text-muted">{state.includeVat ? "SA VAT (15%)" : "VAT (Non-VAT vendor)"}</dt>
              <dd className="font-mono font-semibold text-midnight">{formatRand(totals.vat)}</dd>
            </div>
            <div className="flex justify-between rounded-xl bg-midnight px-3.5 py-2.5 text-cream">
              <dt className="font-display font-extrabold">Total Due</dt>
              <dd className="font-mono text-base font-bold text-gold-soft">{formatRand(totals.total)}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-6 grid gap-4 border-t border-midnight/10 pt-4 text-xs text-muted sm:grid-cols-2">
          <div>
            <p className="font-semibold text-midnight">Banking details</p>
            <p className="mt-1 leading-relaxed">{state.bankDetails}</p>
          </div>
          <div className="sm:text-right">
            <p className="font-semibold text-midnight">Client approval</p>
            <p className="mt-3 border-b border-midnight/25 pb-1">Name, PO # &amp; Signature</p>
          </div>
        </div>
      </div>

      {/* ---------- 4. Instant WhatsApp Follow-Up Copy ---------- */}
      <div className="gc-no-print rounded-[1.75rem] border border-midnight/15 bg-white p-6 md:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-gold">
              3. Copy your WhatsApp follow-up
            </p>
            <h3 className="mt-1.5 text-xl text-midnight">Send the quote and chase it without writing from scratch.</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["send", "Send with quote"],
                ["chase48", "48-hour chase"],
                ["expiry", "Before expiry"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFollowUpTab(key)}
                className={`gc-press min-h-11 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  followUpTab === key
                    ? "bg-midnight text-cream"
                    : "border border-midnight/15 bg-paper text-midnight hover:border-gold"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-4 rounded-xl bg-paper p-4 text-sm leading-relaxed text-ink">
          {activeMessage}
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleCopyFollowUp}
            className="gc-press min-h-11 cursor-pointer rounded-full bg-midnight px-5 py-2 text-xs font-semibold text-cream transition-colors hover:bg-gold hover:text-midnight"
          >
            {copiedMsg ? "Copied for WhatsApp" : "Copy WhatsApp message"}
          </button>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(activeMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setHasExported(true)}
            className="gc-press inline-flex min-h-11 items-center rounded-full border border-midnight/20 bg-paper px-5 py-2 text-xs font-semibold text-midnight no-underline transition-colors hover:border-gold hover:text-gold"
          >
            Open in WhatsApp &#8599;
          </a>
        </div>
      </div>

      {/* ---------- 5. Natural Next Step After Export ---------- */}
      <div
        className={`gc-no-print rounded-[1.75rem] border p-6 md:p-7 transition-colors ${
          hasExported
            ? "border-gold bg-gold-soft/35"
            : "border-midnight/15 bg-[#f1ede3]"
        }`}
      >
        <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-midnight/75">
          {hasExported ? "Quote exported — next step for busy teams" : "Outgrowing manual templates?"}
        </p>
        <h3 className="mt-2 text-2xl text-midnight">
          Quote ten or more jobs a week? Stop typing every line yourself.
        </h3>
        <p className="mt-2.5 max-w-[60ch] text-sm leading-relaxed text-ink">
          Templates help today. When bulk PPE, uniform, or service quotes still wait on your desk, a Quote Engine drafts them from your price list. You still approve every price and send.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <ButtonLink to="/quote-engine">See the Quote Engine</ButtonLink>
          <ButtonLink to="/guides/ppe-quotes-without-the-owner" variant="outline">
            Read the PPE quoting guide
          </ButtonLink>
          <ButtonLink to="/call" variant="outline">
            Request a call about quoting
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
