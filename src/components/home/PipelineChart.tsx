import type { ReactNode } from "react";
import { PIPELINE } from "../../lib/home";
import { cn } from "../ui";

/**
 * The GrowthCred AI pipeline, as an org chart: work comes in, private AI
 * prepares it, a person approves it. Words from PIPELINE in src/lib/home.ts.
 *
 * It is real text in an ordered list, so it reads in order to a screen reader,
 * to a crawler and with JavaScript off. The connector lines are drawn, always
 * there, and aria-hidden. The only movement is a gold dot travelling along
 * them (.gc-pipe-dot in index.css): transform and opacity, no-preference only.
 *
 * Wide screens run left to right, with one line fanning out to the three jobs
 * and back in. The three job rows share the card's height equally, which is
 * what keeps the fan's ends (1/6, 1/2, 5/6) on their centres.
 */

/** Three lines between one card and three rows. `flip` brings them back in. */
function Fan({ flip = false, late = false }: { flip?: boolean; late?: boolean }) {
  return (
    <span aria-hidden="true" className="relative block h-10 shrink-0 lg:h-auto lg:w-16">
      <svg
        viewBox="0 0 64 300"
        preserveAspectRatio="none"
        className={cn("absolute inset-0 hidden h-full w-full lg:block", flip && "-scale-x-100")}
        fill="none"
        stroke="var(--color-gold)"
        strokeWidth="2"
      >
        <path vectorEffect="non-scaling-stroke" d="M0 150H64M0 150C36 150 28 50 64 50M0 150C36 150 28 250 64 250" />
      </svg>
      <span className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-gold lg:hidden" />
      <span className={cn("gc-pipe-dot", late && "gc-pipe-dot-late")} />
    </span>
  );
}

function Stage({ stage, who, connector, className, children }: { stage: string; who: string; connector?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <li className={cn("flex min-w-0 flex-col", className)}>
      {/* On a phone the line comes first, then the label, then the card. */}
      {connector ? <div className="lg:hidden">{connector}</div> : null}
      <p className={cn("mb-3 text-center", connector && "lg:pl-16")}>
        <span className="block font-display text-xl font-extrabold tracking-[-0.03em] text-gold-soft">{stage}</span>
        <span className="block text-[15px] text-cream/75">{who}</span>
      </p>
      <div className="flex flex-1">
        {connector ? <div className="hidden lg:flex">{connector}</div> : null}
        <div className="flex min-w-0 flex-1 flex-col">{children}</div>
      </div>
    </li>
  );
}

const CARD = "flex flex-1 flex-col justify-center rounded-[1.75rem] p-6 md:p-7";
const CARD_TITLE = "font-display text-2xl font-extrabold tracking-[-0.03em]";

export function PipelineChart({ className }: { className?: string }) {
  const { intake, execution, signOff } = PIPELINE;
  return (
    <figure className={className} aria-label={PIPELINE.title}>
      <ol className="flex flex-col lg:flex-row">
        <Stage stage={intake.stage} who={intake.who} className="lg:flex-[1]">
          <div className={cn(CARD, "bg-cream text-midnight")}>
            <p className={CARD_TITLE}>{intake.title}</p>
            <ul className="mt-4 grid gap-2">
              {intake.items.map((item) => (
                <li key={item} className="rounded-xl bg-paper px-4 py-2.5 font-medium">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Stage>

        <Stage stage={execution.stage} who={execution.who} connector={<Fan />} className="lg:flex-[1.45]">
          <p className="sr-only">{execution.title}</p>
          <ul className="grid flex-1 auto-rows-fr gap-3">
            {execution.items.map((item) => (
              <li key={item.name} className="flex flex-col justify-center rounded-[1.75rem] border border-gold/45 bg-midnight-soft px-6 py-5">
                <span className="font-display text-xl font-extrabold tracking-[-0.03em] text-cream md:text-2xl">{item.does}</span>
                <span className="mt-1 text-cream/75">{item.name}</span>
              </li>
            ))}
          </ul>
        </Stage>

        <Stage stage={signOff.stage} who={signOff.who} connector={<Fan flip late />} className="lg:flex-[1.25]">
          <div className={cn(CARD, "bg-gold-soft text-midnight")}>
            <p className={CARD_TITLE}>{signOff.title}</p>
            <ul className="mt-4 grid gap-2.5 text-lg font-medium">
              {signOff.items.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Stage>
      </ol>
      <figcaption className="mx-auto mt-8 max-w-[60ch] text-center text-lg text-cream/80">{PIPELINE.caption}</figcaption>
    </figure>
  );
}
