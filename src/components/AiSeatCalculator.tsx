import { useMemo, useState } from "react";
import { ButtonLink, Eyebrow } from "./ui";

const group = (n: number) =>
  Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");

type VendorPlan = {
  id: string;
  vendor: string;
  plan: string;
  billing: string;
  usdPerSeat: number;
  officialUrl: string;
  note: string;
};

/**
 * Official per-user USD list prices checked 4 December 2026.
 * Converted at the visitor's chosen USD/ZAR rate (default R17.46, Xe mid-market 4 Dec 2026).
 */
const VENDOR_PLANS: VendorPlan[] = [
  {
    id: "chatgpt-biz-annual",
    vendor: "OpenAI",
    plan: "ChatGPT Business (Standard)",
    billing: "Annual ($20/mo)",
    usdPerSeat: 20,
    officialUrl: "https://help.openai.com/en/articles/8792828-chatgpt-business-overview",
    note: "Billed annually; excludes local bank FX fees.",
  },
  {
    id: "chatgpt-biz-monthly",
    vendor: "OpenAI",
    plan: "ChatGPT Business (Standard)",
    billing: "Monthly ($25/mo)",
    usdPerSeat: 25,
    officialUrl: "https://openai.com/business/pricing/",
    note: "Month-to-month per seat; Plus is $20/mo for solo use.",
  },
  {
    id: "claude-team-annual",
    vendor: "Anthropic",
    plan: "Claude Team (Standard)",
    billing: "Annual ($20/mo)",
    usdPerSeat: 20,
    officialUrl: "https://support.claude.com/en/articles/9266767-what-is-the-team-plan",
    note: "Minimum 2 seats; Pro is $20/mo monthly ($17/mo annual).",
  },
  {
    id: "claude-team-monthly",
    vendor: "Anthropic",
    plan: "Claude Team (Standard)",
    billing: "Monthly ($25/mo)",
    usdPerSeat: 25,
    officialUrl: "https://claude.com/pricing",
    note: "Standard seat monthly; Premium seats are $125/mo ($100 annual).",
  },
  {
    id: "copilot-biz",
    vendor: "Microsoft",
    plan: "Microsoft 365 Copilot Business",
    billing: "Annual ($21/mo)",
    usdPerSeat: 21,
    officialUrl: "https://www.microsoft.com/en-za/copilot/pricing/business",
    note: "Add-on to eligible M365 Business plan; excl. VAT (promo $18 until 31 Dec 2026).",
  },
  {
    id: "copilot-ent",
    vendor: "Microsoft",
    plan: "Microsoft 365 Copilot (Enterprise)",
    billing: "Annual ($30/mo)",
    usdPerSeat: 30,
    officialUrl: "https://www.microsoft.com/en-us/copilot/pricing/enterprise",
    note: "Paid yearly; excl. VAT and base Microsoft 365 licence.",
  },
];

function Slider({
  id,
  label,
  help,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  id: string;
  label: string;
  help: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (v: number) => void;
}) {
  const pct = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
  return (
    <div className="mt-6 first:mt-0">
      <div className="mb-2.5 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="max-w-[26ch] text-sm font-semibold text-midnight">
          {label}
        </label>
        <output htmlFor={id} className="font-mono text-lg text-gold">
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-describedby={`${id}-help`}
        className="h-2 w-full cursor-pointer appearance-none rounded-full outline-none [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[3px] [&::-webkit-slider-thumb]:border-gold [&::-webkit-slider-thumb]:bg-paper [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-[3px] [&::-moz-range-thumb]:border-gold [&::-moz-range-thumb]:bg-paper"
        style={{
          background: `linear-gradient(to right, var(--color-gold) 0%, var(--color-gold) ${pct}%, #ddd6c8 ${pct}%, #ddd6c8 100%)`,
        }}
      />
      <span id={`${id}-help`} className="mt-2 block text-xs leading-relaxed text-muted">
        {help}
      </span>
    </div>
  );
}

/**
 * Interactive ZAR per-seat AI subscription cost calculator + dated official
 * ChatGPT, Claude, and Microsoft Copilot comparison table (5, 20, and 50 seats).
 */
export function AiSeatCalculator() {
  const [usdRate, setUsdRate] = useState(17.46);
  const [includeVat, setIncludeVat] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState<string>("chatgpt-biz-monthly");
  const [customZar, setCustomZar] = useState<number | null>(null);
  const [team, setTeam] = useState(20);
  const [hiresPerYear, setHiresPerYear] = useState(4);

  const vatMultiplier = includeVat ? 1.15 : 1;

  const selectedPlan = VENDOR_PLANS.find((p) => p.id === selectedPlanId) ?? VENDOR_PLANS[1];
  const perSeat = customZar ?? Math.round(selectedPlan.usdPerSeat * usdRate * vatMultiplier);

  const stats = useMemo(() => {
    const year1 = team * perSeat * 12;
    const year2Seats = team + hiresPerYear;
    const year3Seats = team + hiresPerYear * 2;
    const year2 = year2Seats * perSeat * 12;
    const year3 = year3Seats * perSeat * 12;
    const threeYear = year1 + year2 + year3;
    const monthlyNow = team * perSeat;
    const monthlyYear3 = year3Seats * perSeat;
    return { year1, threeYear, year3Seats, monthlyNow, monthlyYear3 };
  }, [team, perSeat, hiresPerYear]);

  return (
    <div className="space-y-8">
      {/* ---------- 1. Dated Official Rand Comparison Table (5, 20, 50 seats) ---------- */}
      <div className="rounded-[1.75rem] border border-midnight/15 bg-white p-6 md:p-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[54ch]">
            <Eyebrow>Official list prices · Checked 4 December 2026</Eyebrow>
            <h2 className="mt-2.5 text-2xl text-midnight md:text-3xl">
              Compare your yearly ChatGPT, Claude &amp; Copilot bill in rands.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Click any plan to load it into your calculator below. Adjust your exchange rate or VAT assumption to match your card statement.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-midnight/10 bg-paper px-4 py-3">
            <label className="flex items-center gap-2 text-xs font-semibold text-midnight">
              <span>USD/ZAR</span>
              <input
                type="number"
                aria-label="USD to ZAR exchange rate"
                min={12}
                max={30}
                step={0.05}
                value={usdRate}
                onChange={(e) => {
                  setCustomZar(null);
                  setUsdRate(Math.max(10, Number(e.target.value) || 17.46));
                }}
                className="w-20 rounded-lg border border-midnight/15 bg-white px-2 py-1 text-right font-mono text-sm text-midnight outline-none focus:border-gold"
              />
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-midnight">
              <input
                type="checkbox"
                checked={includeVat}
                onChange={(e) => {
                  setCustomZar(null);
                  setIncludeVat(e.target.checked);
                }}
                className="h-4 w-4 accent-gold"
              />
              <span>Add 15% SA VAT</span>
            </label>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto rounded-2xl border border-midnight/10">
          <table className="w-full min-w-[42rem] border-collapse text-left text-sm text-ink">
            <caption className="sr-only">
              Annual South African rand cost for 5, 20, and 50 seats of ChatGPT Business, Claude Team, and Microsoft 365 Copilot
            </caption>
            <thead className="bg-midnight text-cream">
              <tr>
                <th scope="col" className="px-4 py-3 font-mono text-[12px] uppercase tracking-[0.1em]">Plan &amp; Official Link</th>
                <th scope="col" className="px-3 py-3 text-right font-mono text-[12px] uppercase tracking-[0.1em]">Seat / mo</th>
                <th scope="col" className="px-3 py-3 text-right font-mono text-[12px] uppercase tracking-[0.1em]">5 seats / yr</th>
                <th scope="col" className="px-3 py-3 text-right font-mono text-[12px] uppercase tracking-[0.1em]">20 seats / yr</th>
                <th scope="col" className="px-3 py-3 text-right font-mono text-[12px] uppercase tracking-[0.1em]">50 seats / yr</th>
              </tr>
            </thead>
            <tbody>
              {VENDOR_PLANS.map((plan) => {
                const monthlyZar = plan.usdPerSeat * usdRate * vatMultiplier;
                const active = customZar === null && selectedPlanId === plan.id;
                return (
                  <tr
                    key={plan.id}
                    className={`border-t border-midnight/10 transition-colors ${
                      active ? "bg-gold-soft/25" : "odd:bg-paper"
                    }`}
                  >
                    <td className="px-4 py-3 align-top">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedPlanId(plan.id);
                          setCustomZar(null);
                        }}
                        className="cursor-pointer text-left font-semibold text-midnight hover:text-gold"
                      >
                        {plan.plan}
                      </button>
                      <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-muted">
                        <span>{plan.billing}</span>
                        <span>&middot;</span>
                        <a
                          href={plan.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-midnight underline decoration-gold/70 hover:text-gold"
                        >
                          Official price &#8599;
                        </a>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-right font-mono text-midnight">R{group(monthlyZar)}</td>
                    <td className="px-3 py-3 text-right font-mono text-midnight">R{group(monthlyZar * 5 * 12)}</td>
                    <td className="px-3 py-3 text-right font-mono font-semibold text-midnight">R{group(monthlyZar * 20 * 12)}</td>
                    <td className="px-3 py-3 text-right font-mono font-semibold text-midnight">R{group(monthlyZar * 50 * 12)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-muted">
          We default to R17.46 per USD (Xe mid-market rate, 4 December 2026) {includeVat ? "plus your 15% SA VAT" : "before your VAT and card FX spreads"}. If you buy Premium seats on ChatGPT Business or Claude Team ($100 annual / $125 monthly), multiply your Standard total by five.
        </p>
      </div>

      {/* ---------- 2. Interactive 3-Year Calculator ---------- */}
      <div>
        <div className="mb-6 max-w-[640px]">
          <Eyebrow>Your 3-year rented seat bill</Eyebrow>
          <h3 className="mt-2.5 text-2xl text-midnight md:text-3xl">
            Model your own team size and annual hiring.
          </h3>
          <p className="mt-2.5 max-w-[56ch] text-sm leading-relaxed text-muted">
            One seat looks small on your card statement. Add your team and next year&apos;s hires, and the rented bill keeps climbing while your files still leave the building.
          </p>
        </div>

        <div className="grid items-stretch gap-4 md:grid-cols-2">
          <div className="flex flex-col justify-center rounded-2xl border border-midnight/10 bg-[#f1ede3] p-6 md:p-8">
            <Slider
              id="gc-seat-team"
              label="People on your team who need AI today"
              help="Sales, quoting, admin, finance, client service, and leadership."
              value={team}
              min={3}
              max={80}
              step={1}
              display={`${team} seats`}
              onChange={setTeam}
            />
            <Slider
              id="gc-seat-price"
              label="Monthly spend per user (ZAR)"
              help={
                customZar === null
                  ? `Currently synced to ${selectedPlan.plan} (${selectedPlan.billing}) at R${usdRate.toFixed(2)}/USD.`
                  : "Using your custom rand figure per seat."
              }
              value={Math.min(2500, Math.max(200, perSeat))}
              min={200}
              max={2500}
              step={25}
              display={`R${group(perSeat)} / mo`}
              onChange={(v) => setCustomZar(v)}
            />
            <Slider
              id="gc-seat-hires"
              label="New hires you add each year"
              help="Every new hire adds another monthly licence on a rented plan."
              value={hiresPerYear}
              min={0}
              max={25}
              step={1}
              display={`+${hiresPerYear} / yr`}
              onChange={setHiresPerYear}
            />
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-midnight p-6 text-cream md:p-8">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-gold">3-year rented seat spend</p>
              <p className="mt-3 font-display text-4xl font-extrabold tracking-[-0.04em] text-gold-soft md:text-5xl">
                R{group(stats.threeYear)}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-cream/75">
                Paid over 36 months on seats you never own — before exchange-rate moves, Premium seat upgrades, or add-ons.
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-cream/10 pt-5">
                <div>
                  <dt className="font-mono text-[12px] uppercase tracking-[0.14em] text-cream/55">Year 1 seat bill</dt>
                  <dd className="mt-1 font-display text-2xl font-extrabold text-cream">R{group(stats.year1)}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[12px] uppercase tracking-[0.14em] text-cream/55">Monthly by Year 3</dt>
                  <dd className="mt-1 font-display text-2xl font-extrabold text-cream">
                    R{group(stats.monthlyYear3)}
                  </dd>
                  <p className="mt-0.5 text-xs text-cream/55">{stats.year3Seats} seats billed</p>
                </div>
              </dl>
            </div>

            <div className="mt-7 border-t border-cream/10 pt-5">
              <div className="flex flex-wrap gap-3">
                <ButtonLink to="/call">
                  Scope owned private AI
                </ButtonLink>
                <ButtonLink to="/guides/cheaper-ai-without-sending-client-files" variant="ghostLight">
                  Read the full guide
                </ButtonLink>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-cream/55">
                Plain arithmetic from official vendor list prices and your inputs. Not a fixed quote — we price private AI after scoping your real work.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
