import { useMemo, useState } from "react";
import { ButtonLink, Eyebrow } from "./ui";

const group = (n: number) =>
  Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");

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
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="mt-7 first:mt-0">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="max-w-[24ch] text-sm font-semibold text-midnight">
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
      <span id={`${id}-help`} className="mt-2.5 block text-xs leading-relaxed text-muted">
        {help}
      </span>
    </div>
  );
}

/**
 * Interactive ZAR per-seat AI subscription cost calculator.
 * Uses only the visitor's own inputs and plain arithmetic — no invented
 * vendor prices or promised savings.
 */
export function AiSeatCalculator() {
  const [team, setTeam] = useState(12);
  const [perSeat, setPerSeat] = useState(400);
  const [hiresPerYear, setHiresPerYear] = useState(4);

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
    <div>
      <div className="mb-8 max-w-[640px]">
        <Eyebrow>Per-seat AI subscription check</Eyebrow>
        <h2 className="mt-3.5 text-3xl md:text-4xl">What are monthly AI seats costing your firm?</h2>
        <p className="mt-3.5 max-w-[56ch] text-muted">
          One seat looks small on a card statement. Add your team and next year&apos;s hires, and the bill keeps climbing while your files still leave the building.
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
            label="Your monthly spend per user (ZAR)"
            help="Enter what you actually pay per seat across ChatGPT, Copilot, or similar tools."
            value={perSeat}
            min={200}
            max={1200}
            step={50}
            display={`R${group(perSeat)} / mo`}
            onChange={setPerSeat}
          />
          <Slider
            id="gc-seat-hires"
            label="New hires you add each year"
            help="Every new hire normally adds another monthly licence on a rented plan."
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
              Paid over 36 months on seats you never own — before exchange-rate moves or tool add-ons.
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-cream/10 pt-5">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-cream/55">Year 1 seat bill</dt>
                <dd className="mt-1 font-display text-2xl font-extrabold text-cream">R{group(stats.year1)}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-cream/55">Monthly by Year 3</dt>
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
              Plain arithmetic from your inputs. Not a fixed quote or guaranteed saving — we price private AI after scoping your real work.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
