import { useEffect } from "react";
import { CheckList } from "../components/ui";
import { Bento, Sticker, Tile } from "../components/bento";
import { ApplicationForm } from "../components/ApplicationForm";
import { track } from "../lib/analytics";
import { applyEntry } from "../lib/applyFunnel";

/**
 * BACKEND OFFER. Locked headline: "We Take It All Off Your Plate"
 * Booked on a call, not bought in a cart. The form sits first and asks for
 * three things, because every extra step loses someone who was ready: the
 * qualifying questions are asked on the call (see ApplicationForm).
 */
const NEXT = [
  { t: "We talk.", b: "You tell us what still waits on you. We ask how the work really moves through your business." },
  { t: "We tell you straight.", b: "If an audit fits, we agree the scope and the cost before anything starts. If it's not yet, you'll hear that instead." },
  { t: "We map the work.", b: "The audit shows what to build first, what to leave alone, and where your people keep the final say." },
];

export default function CallPage() {
  useEffect(() => track("call_view", { ...applyEntry() }), []);
  const scheduler = import.meta.env.VITE_SCHEDULER_URL;

  return (
    <div className="bg-paper">
      {/* ---- Bento (22 Nov 2026): the same words and the same form, laid out
          like the homepage. The form still sits first on the right, so whoever
          clicked "Apply" can send it without scrolling. ---- */}
      <section className="mx-auto w-[min(1240px,calc(100%-1.5rem))] pb-6 pt-5 md:pt-8">
        <Bento>
          <Tile tone="gold" className="gc-hero-settle flex flex-col justify-center overflow-visible text-center lg:col-span-7 lg:px-12 lg:py-14 lg:text-left">
            <Sticker i={0} tone="night" shape="circle" className="-top-5 right-4 hidden rotate-[10deg] sm:block lg:-right-3" chipClassName="h-24 w-24 text-base">
              Today, not next week
            </Sticker>
            <p className="font-semibold text-midnight">Apply for an AI Work Audit</p>
            <h1 className="mx-auto mt-4 max-w-[14ch] text-[length:clamp(2.25rem,5.4vw,4.5rem)] leading-[1.2] text-midnight lg:mx-0">
              We Take It All{" "}
              <span className="gc-pill-reveal inline-block rounded-[0.5rem] bg-white px-[0.2em] py-[0.04em]">
                Off Your Plate.
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-[46ch] text-lg text-midnight/85 lg:mx-0">
              Let us help you own your intelligence. Leave your number. We'll talk to you today, not next week.
            </p>
            <p className="mx-auto mt-4 hidden max-w-[50ch] text-midnight/75 lg:mx-0 lg:block">
              Private AI prepares the routine work. Your people keep the final sign-off.
            </p>
          </Tile>
          <div className="gc-hero-rise min-w-0 lg:col-span-5 [&>div]:rounded-[2rem] [&>form]:h-full [&>form]:rounded-[2rem] [&>form]:shadow-none">
            <ApplicationForm schedulerUrl={scheduler} />
          </div>

          {/* What happens after the form. Short on purpose: the form is the page. */}
          <Tile tone="night" rise={0} className="flex flex-col justify-center lg:col-span-7 lg:row-span-2 lg:p-12">
            <h2 className="text-3xl text-cream md:text-4xl">What happens next.</h2>
            <ol className="mt-8 grid gap-7">
              {NEXT.map((step) => (
                <li key={step.t}>
                  <h3 className="text-xl text-gold-soft">{step.t}</h3>
                  <p className="mt-2 max-w-[52ch] text-lg leading-relaxed text-cream/80">{step.b}</p>
                </li>
              ))}
            </ol>
          </Tile>

          {/* Who this is for, and who it is not for */}
          <Tile tone="white" rise={1} className="lg:col-span-5">
            <h3 className="text-xl text-midnight">This is for you if</h3>
            <CheckList
              className="mt-5"
              items={[
                "You are the bottleneck, and the business slows down every time you step away",
                "You already have clients and revenue, you just cannot buy back your own time",
                "You want the systems built with your team, not a course to work through",
                "You are ready to move now, not “sometime next quarter”",
              ]}
            />
          </Tile>
          <Tile tone="dashed" rise={2} className="lg:col-span-5">
            <h3 className="text-xl text-midnight">This is not for you if</h3>
            <ul className="mt-5 grid gap-3">
              {[
                "You are looking for a magic button that needs nothing from you",
                "You have no business yet, and no work to hand over",
                "You want the cheapest option, price first, result second",
              ].map((t, i) => (
                <li key={i} className="relative pl-7 leading-relaxed text-ink">
                  <span aria-hidden="true" className="absolute left-0 top-[0.05em] text-muted">
                    &times;
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">
              We would rather tell you now if this is not a fit than take a call that wastes your
              time.
            </p>
          </Tile>
        </Bento>
      </section>
      <div className="h-12 md:h-20" />
    </div>
  );
}
