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

type StaffScenario = {
  situation: string;
  rule: "Blocked" | "Redact first" | "Allowed + check";
  popiaCheck: string;
  safeAction: string;
};

const STAFF_SCENARIOS: StaffScenario[] = [
  {
    situation: "Your staff paste a client ID, FICA pack, or tax record into a public AI chat",
    rule: "Blocked",
    popiaCheck: "POPIA s19, s21 & s72",
    safeAction: "Do not paste it. Use your approved internal workflow or private AI inside your firm.",
  },
  {
    situation: "Your team uploads a client contract or tender pack to summarise clauses",
    rule: "Redact first",
    popiaCheck: "POPIA s19 & client NDA",
    safeAction: "Strip names, reg numbers, and prices first, or run it on your approved private AI.",
  },
  {
    situation: "You draft a quote layout or follow-up message from your standard price list",
    rule: "Allowed + check",
    popiaCheck: "Human sign-off required",
    safeAction: "Keep personal data out. You check every price, VAT line, and lead time before sending.",
  },
  {
    situation: "You write an internal SOP or new-hire checklist from your company notes",
    rule: "Allowed + check",
    popiaCheck: "Approved tool only",
    safeAction: "Use your company workspace. Keep your staff ID numbers and payroll data out.",
  },
  {
    situation: "Someone on your team pastes a client file into a personal AI account by mistake",
    rule: "Blocked",
    popiaCheck: "POPIA s22 check",
    safeAction: "Tell your Information Officer the same day. Do not hide it or delete logs quietly.",
  },
];

/**
 * Interactive printable POPIA-Safe Staff AI Policy Builder for South African firms.
 * Includes concrete staff scenarios and a formal reviewer sign-off block.
 * Runs 100% in the browser — nothing is sent to a server.
 */
export function PopiaPolicyBuilder() {
  const [company, setCompany] = useState("Your Company (Pty) Ltd");
  const [sector, setSector] = useState<(typeof SECTORS)[number]>("Law firm");
  const [officer, setOfficer] = useState("Managing Director / Information Officer");
  const [reviewer, setReviewer] = useState("Information Officer / Legal Adviser (Name & Practice #)");
  const [reviewDate, setReviewDate] = useState("2026-12-04");
  const [approvedTools, setApprovedTools] = useState("Approved company workspace only (no personal AI accounts)");
  const [requireHumanSignOff, setRequireHumanSignOff] = useState(true);
  const [forbidClientIds, setForbidClientIds] = useState(true);
  const [requireIncidentReport, setRequireIncidentReport] = useState(true);
  const [includeScenarios, setIncludeScenarios] = useState(true);
  const [copied, setCopied] = useState(false);

  const policyText = useMemo(() => {
    const firm = company.trim() || "Your Company (Pty) Ltd";
    const owner = officer.trim() || "Information Officer";
    const rev = reviewer.trim() || "Information Officer / Legal Reviewer";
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
    ];

    if (includeScenarios) {
      lines.push(
        ``,
        `7. EVERYDAY STAFF SCENARIOS`,
        ...STAFF_SCENARIOS.map(
          (s, idx) => `${idx + 1}. ${s.situation} -> ${s.rule.toUpperCase()} (${s.popiaCheck}). ${s.safeAction}`,
        ),
      );
    }

    lines.push(
      ``,
      `8. REVIEWER SIGN-OFF`,
      `Reviewed by: ${rev}`,
      `Review date: ${reviewDate || "____-__-__"}   Next scheduled review: +6 months`,
      `Signature: _______________________________`,
      ``,
      `Starting template from GrowthCred (growthcred.co.za). Not legal advice. Have your Information Officer or attorney review it first.`,
    );
    return lines.join("\n");
  }, [
    company,
    sector,
    officer,
    reviewer,
    reviewDate,
    approvedTools,
    requireHumanSignOff,
    forbidClientIds,
    requireIncidentReport,
    includeScenarios,
  ]);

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
    <div className="space-y-8">
      {/* ---------- 1. Concrete Staff Scenarios Table (crawlable HTML) ---------- */}
      <div className="gc-no-print rounded-[1.75rem] border border-midnight/15 bg-white p-6 md:p-7">
        <Eyebrow>Concrete South African staff scenarios</Eyebrow>
        <h2 className="mt-2.5 text-2xl text-midnight md:text-3xl">
          Five everyday situations your team needs a straight answer on.
        </h2>
        <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-muted">
          Staff rarely leak client files out of malice. They paste them on a busy afternoon because nobody gave them clear rules for everyday tasks.
        </p>

        <div className="mt-5 overflow-x-auto rounded-2xl border border-midnight/10">
          <table className="w-full min-w-[40rem] border-collapse text-left text-sm text-ink">
            <caption className="sr-only">
              Everyday staff AI scenarios under POPIA with rule status and safe route
            </caption>
            <thead className="bg-midnight text-cream">
              <tr>
                <th scope="col" className="px-4 py-3 font-mono text-[12px] uppercase tracking-[0.1em]">Situation</th>
                <th scope="col" className="px-3 py-3 font-mono text-[12px] uppercase tracking-[0.1em]">Rule</th>
                <th scope="col" className="px-3 py-3 font-mono text-[12px] uppercase tracking-[0.1em]">Check</th>
                <th scope="col" className="px-4 py-3 font-mono text-[12px] uppercase tracking-[0.1em]">Safe route</th>
              </tr>
            </thead>
            <tbody>
              {STAFF_SCENARIOS.map((s) => (
                <tr key={s.situation} className="border-t border-midnight/10 odd:bg-paper">
                  <td className="px-4 py-3 font-medium text-midnight">{s.situation}</td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 font-mono text-[12px] font-semibold ${
                        s.rule === "Blocked"
                          ? "bg-midnight text-cream"
                          : s.rule === "Redact first"
                            ? "bg-gold-soft/60 text-midnight"
                            : "border border-midnight/20 bg-white text-midnight"
                      }`}
                    >
                      {s.rule}
                    </span>
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap font-mono text-xs text-muted">{s.popiaCheck}</td>
                  <td className="px-4 py-3 text-ink">{s.safeAction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ---------- 2. Policy Builder + Printable Sign-Off Sheet ---------- */}
      <div>
        <div className="gc-no-print mb-6 max-w-[660px]">
          <Eyebrow>Free POPIA staff AI policy builder</Eyebrow>
          <h3 className="mt-2.5 text-2xl text-midnight md:text-3xl">
            Draft and print your one-page staff AI policy in two minutes.
          </h3>
          <p className="mt-2.5 max-w-[58ch] text-sm leading-relaxed text-muted">
            Fill in your firm and reviewer details below. Nothing leaves your browser. Print or save as PDF for your Information Officer or attorney to sign off.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <div className="gc-no-print space-y-4 rounded-2xl border border-midnight/10 bg-[#f1ede3] p-6 lg:col-span-5">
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
              <label htmlFor="popia-reviewer" className="block text-sm font-semibold text-midnight">
                Reviewer for sign-off (Attorney / Officer)
              </label>
              <input
                id="popia-reviewer"
                type="text"
                value={reviewer}
                onChange={(e) => setReviewer(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-midnight/15 bg-white px-3.5 py-2.5 text-sm text-midnight outline-none focus:border-gold"
              />
            </div>

            <div>
              <label htmlFor="popia-date" className="block text-sm font-semibold text-midnight">
                Review date
              </label>
              <input
                id="popia-date"
                type="date"
                value={reviewDate}
                onChange={(e) => setReviewDate(e.target.value)}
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
              <label className="flex cursor-pointer items-start gap-2.5 text-sm text-midnight">
                <input
                  type="checkbox"
                  checked={includeScenarios}
                  onChange={(e) => setIncludeScenarios(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-gold"
                />
                <span>Include the 5 everyday staff scenarios in the printed policy</span>
              </label>
            </div>
          </div>

          <div className="gc-print-sheet flex flex-col justify-between rounded-2xl border border-midnight/15 bg-white p-6 shadow-sm lg:col-span-7">
            <div>
              <div className="gc-no-print flex flex-wrap items-center justify-between gap-3 border-b border-midnight/10 pb-4">
                <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-gold">
                  Ready-to-review policy draft
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={copyPolicy}
                    className="gc-press min-h-11 cursor-pointer rounded-full bg-midnight px-4 py-2 text-xs font-semibold text-cream transition-colors hover:bg-gold hover:text-midnight"
                  >
                    {copied ? "Copied to clipboard" : "Copy policy"}
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="gc-press min-h-11 cursor-pointer rounded-full border border-midnight/20 bg-paper px-4 py-2 text-xs font-semibold text-midnight transition-colors hover:border-gold hover:text-gold"
                  >
                    Print / Save PDF
                  </button>
                </div>
              </div>

              <pre className="mt-4 max-h-[480px] overflow-auto whitespace-pre-wrap rounded-xl bg-paper p-4 font-body text-sm leading-relaxed text-ink">
                {policyText}
              </pre>
            </div>

            <div className="gc-no-print mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-midnight/10 pt-4">
              <p className="max-w-[44ch] text-xs leading-relaxed text-muted">
                Operational starting template — not legal advice. Have your Information Officer or attorney sign off before rolling it out.
              </p>
              <ButtonLink to="/call">
                Want private AI inside your firm?
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
