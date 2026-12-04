import { Link } from "react-router-dom";
import { Bento, Num, Tile } from "../components/bento";
import { GUIDE } from "../lib/guide";
import { GuideCover } from "../components/GuideCover";

const BWRAP = "mx-auto w-[min(1240px,calc(100%-1.5rem))]";

/**
 * /ai-implementation-guide — the guide itself, where the opt-in sends people
 * and where the emailed copy links. Not indexed and not in the nav: it is the
 * thing people swap their email for, so search should not hand it out.
 */
export default function GuidePage() {
  return (
    <article className="bg-paper">
      <div aria-hidden="true" className="gc-scroll-progress" />
      <section className={`${BWRAP} pb-8 pt-5 md:pb-12 md:pt-8`}>
        <Bento>
          <Tile tone="gold" className="gc-hero-settle lg:col-span-8 lg:px-12 lg:py-14">
            <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-midnight/70">{GUIDE.eyebrow}</p>
            <h1 className="mt-4 max-w-[18ch] text-[length:clamp(2.2rem,5vw,4rem)] leading-[1.08] text-midnight">
              {GUIDE.heading}
            </h1>
            {GUIDE.intro.map((p) => (
              <p key={p} className="mt-5 max-w-[58ch] text-lg leading-relaxed text-midnight/85">
                {p}
              </p>
            ))}
          </Tile>
          <Tile tone="night" className="gc-hero-frame flex items-center justify-center lg:col-span-4">
            <GuideCover className="gc-scroll-float w-44 md:w-52" />
          </Tile>
        </Bento>
      </section>

      <section className={`${BWRAP} pb-16 pt-2 md:pb-24`}>
        <div className="mx-auto max-w-[820px] space-y-5">
          <ol className="space-y-5">
            {GUIDE.steps.map((step, i) => (
              <Tile key={step.n} as="li" tone="white" rise={i % 3}>
                <div className="flex items-start gap-4">
                  <Num n={i + 1} />
                  <div className="min-w-0 flex-1">
                    <h2 className="text-2xl text-midnight md:text-3xl">{step.t}</h2>
                    {step.body.map((p) => (
                      <p key={p} className="mt-4 leading-relaxed text-ink">
                        {p}
                      </p>
                    ))}
                    {step.list ? (
                      <ul className="mt-5 space-y-3 rounded-[1.5rem] border border-midnight/10 bg-paper p-5 md:p-6">
                        {step.list.map((item) => (
                          <li key={item} className="flex items-start gap-3 leading-relaxed text-midnight">
                            <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-gold" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>
              </Tile>
            ))}
          </ol>

          <Tile tone="dashed" rise={0}>
            <h2 className="text-2xl text-midnight md:text-3xl">{GUIDE.avoid.heading}</h2>
            <ul className="mt-6 space-y-5">
              {GUIDE.avoid.items.map((item) => (
                <li key={item.t} className="leading-relaxed text-ink">
                  <strong className="font-semibold text-midnight">{item.t}</strong> {item.b}
                </li>
              ))}
            </ul>
          </Tile>

          <Tile tone="night" rise={1} className="md:p-10">
            <h2 className="text-2xl text-cream md:text-3xl">{GUIDE.next.heading}</h2>
            <p className="mt-4 text-cream/80">{GUIDE.next.body}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {GUIDE.next.links.map((l, i) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className={
                    i === 0
                      ? "gc-press inline-flex min-h-11 items-center justify-center rounded-full bg-gold px-6 font-semibold text-midnight no-underline hover:bg-gold-soft"
                      : "gc-press inline-flex min-h-11 items-center justify-center rounded-full border border-cream/25 px-6 font-semibold text-cream no-underline hover:border-gold"
                  }
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </Tile>
        </div>
      </section>
    </article>
  );
}
