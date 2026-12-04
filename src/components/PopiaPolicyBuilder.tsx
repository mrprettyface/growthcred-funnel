import { useMemo, useState } from "react";
import { ButtonLink, Eyebrow } from "./ui";

const SECTORS = [
  "Law firm",
  "Financial services",
  "Accounting & tax practice",
  "PPE, uniform or industrial supplier",
  "Logistics or fleet operations",
  "General SME",
] as const;

/**
 * Interactive printable POPIA-Safe Staff AI Policy Builder for South African firms.
 * Runs 100% in the browser — nothing is sent to a server.
 */
export function PopiaPolicyBuilder() {
  const [company, setCompany] = useState("Your Company (Pty) Ltd");
  const [sector, setSector] = useState<(typeof SECTORS)[number]>("Law firm");
  const [officer, setOfficer] = useState("Managing Director / Information Officer");
  const [approvedTools, setApprovedTools] = useState("Approved company workspace only (no personal AI accounts)");
  const [requireHumanSignOff, setRequireHumanSignOff] = useState(true);
  const [forbidClientIds, setForbidClientIds] = useState(true);
  const [requireIncidentReport, setRequireIncidentReport] = useState(true);
  const [copied, setCopied] = useState(false);

  const policyText = useMemo(() => {
    const firm = company.trim() || "Your Company (Pty) Ltd";
    const owner = officer.trim() || "Information Officer";
    const tools = approvedTools.trim() || "Approved company tools only";
    const lines = [
      `STAFF AI POLICY — ${firm.toUpperCase()}`,
      `Sector: ${sector}. Owner: ${owner}.`,
      `Jurisdiction: South Africa (POPIA, Act 4 of 2013).`,
      ``,
      `1. PURPOSE`,
      `This policy sets clear AI rules for ${firm}. You can work faster without exposing client files or private records.`,
      ``,
      `2. APPROVED TOOLS`,
      `Use only tools approved by ${owner}: ${tools}. Do not use personal AI accounts for company or client work.`,
      ``,
      `3. WHAT NEVER GOES INTO PUBLIC AI`,
      forbidClientIds
        ? `- Never paste client names, ID numbers, bank details, tax numbers, or contracts into public AI chats.`
        : `- Ask ${owner} before you enter any client or staff record into an external AI tool.`,
      `- Use made-up or redacted examples when you test a prompt. Make sure nobody can identify a client.`,
      ``,
      `4. POPIA SAFEGUARDS`,
      `- ${owner} approves each workflow before client data enters it. Check POPIA sections 19, 20, 21, and 72 first.`,
      `- Keep sensitive client files on internal systems or private AI set up for ${firm}.`,
      ``,
      `5. HUMAN SIGN-OFF`,
      requireHumanSignOff
        ? `- AI prepares first drafts and checklists. A person at ${firm} checks every number, price, and promise before sending.`
        : `- You remain responsible for checking all AI output before sending it out.`,
      ``,
      `6. MISTAKES`,
      requireIncidentReport
        ? `- If you paste a client file into an unapproved tool by mistake, tell ${owner} today. We check access and POPIA section 22 duties immediately.`
        : `- Report any suspected data leak to ${owner} right away.`,
      ``,
      `Starting template from GrowthCred (growthcred.co.za). Not legal advice. Have your Information Officer or attorney review it first.`,
    ];
    return lines.join("\n");
  }, [company, sector, officer, approvedTools, requireHumanSignOff, forbidClientIds, requireIncidentReport]);

  const copyPolicy = async () => {
    try {
      await navigator.clipboard.writeText(policyText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <div className="mb-8 max-w-[660px]">
        <Eyebrow>Free POPIA staff AI policy builder</Eyebrow>
        <h2 className="mt-3.5 text-3xl md:text-4xl">Draft your one-page staff AI policy in two minutes.</h2>
        <p className="mt-3.5 max-w-[58ch] text-muted">
          Fill in your firm details below. Nothing leaves your browser. Copy the finished policy or print it as a PDF for your team and Information Officer to review.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="space-y-4 rounded-2xl border border-midnight/10 bg-[#f1ede3] p-6 lg:col-span-5">
          <div>
            <label htmlFor="popia-company" className="block text-sm font-semibold text-midnight">
              Company name
            </label>
            <input
              id="popia-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-midnight/15 bg-white px-3.5 py-2.5 text-sm text-midnight outline-none focus:border-gold"
            />
          </div>

          <div>
            <label htmlFor="popia-sector" className="block text-sm font-semibold text-midnight">
              Industry
            </label>
            <select
              id="popia-sector"
              value={sector}
              onChange={(e) => setSector(e.target.value as (typeof SECTORS)[number])}
              className="mt-1.5 w-full rounded-xl border border-midnight/15 bg-white px-3.5 py-2.5 text-sm text-midnight outline-none focus:border-gold"
            >
              {SECTORS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="popia-officer" className="block text-sm font-semibold text-midnight">
              Information Officer / Policy owner
            </label>
            <input
              id="popia-officer"
              type="text"
              value={officer}
              onChange={(e) => setOfficer(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-midnight/15 bg-white px-3.5 py-2.5 text-sm text-midnight outline-none focus:border-gold"
            />
          </div>

          <div>
            <label htmlFor="popia-tools" className="block text-sm font-semibold text-midnight">
              Approved AI tools
            </label>
            <input
              id="popia-tools"
              type="text"
              value={approvedTools}
              onChange={(e) => setApprovedTools(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-midnight/15 bg-white px-3.5 py-2.5 text-sm text-midnight outline-none focus:border-gold"
            />
          </div>

          <div className="space-y-2.5 border-t border-midnight/10 pt-4">
            <label className="flex cursor-pointer items-start gap-2.5 text-sm text-midnight">
              <input
                type="checkbox"
                checked={forbidClientIds}
                onChange={(e) => setForbidClientIds(e.target.checked)}
                className="mt-1 h-4 w-4 accent-gold"
              />
              <span>Block identifiable client files &amp; ID numbers in public AI</span>
            </label>
            <label className="flex cursor-pointer items-start gap-2.5 text-sm text-midnight">
              <input
                type="checkbox"
                checked={requireHumanSignOff}
                onChange={(e) => setRequireHumanSignOff(e.target.checked)}
                className="mt-1 h-4 w-4 accent-gold"
              />
              <span>Require human verification before anything goes to a client</span>
            </label>
            <label className="flex cursor-pointer items-start gap-2.5 text-sm text-midnight">
              <input
                type="checkbox"
                checked={requireIncidentReport}
                onChange={(e) => setRequireIncidentReport(e.target.checked)}
                className="mt-1 h-4 w-4 accent-gold"
              />
              <span>Require same-day reporting of accidental pastes</span>
            </label>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-midnight/15 bg-white p-6 shadow-sm lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-midnight/10 pb-4">
              <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-gold">Ready-to-review policy draft</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={copyPolicy}
                  className="gc-press cursor-pointer rounded-full bg-midnight px-4 py-2 text-xs font-semibold text-cream transition-colors hover:bg-gold hover:text-midnight"
                >
                  {copied ? "Copied to clipboard" : "Copy policy"}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="gc-press cursor-pointer rounded-full border border-midnight/20 bg-paper px-4 py-2 text-xs font-semibold text-midnight transition-colors hover:border-gold hover:text-gold"
                >
                  Print / Save PDF
                </button>
              </div>
            </div>

            <pre className="mt-4 max-h-[420px] overflow-auto whitespace-pre-wrap rounded-xl bg-paper p-4 font-body text-sm leading-relaxed text-ink">
              {policyText}
            </pre>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-midnight/10 pt-4">
            <p className="max-w-[44ch] text-xs leading-relaxed text-muted">
              Operational starting template — not legal advice. Have your Information Officer or lawyer sign off before rolling it out.
            </p>
            <ButtonLink to="/call">
              Want private AI inside your firm?
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}
