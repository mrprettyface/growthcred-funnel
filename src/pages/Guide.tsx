import { type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { AuthorBox, Byline } from "../components/AuthorBox";
import { Bento, HeroPhotoTile, Num, ON_GOLD_BUTTON, Tile, tileClass } from "../components/bento";
import { PageScene } from "../components/PageScenes";
import { ButtonLink, Eyebrow, Faq, PillLink } from "../components/ui";
import { SEARCH_PAGES } from "../content/searchPages";
import { GUIDE, GUIDE_ANSWER, GUIDE_FAQ, GUIDE_MODIFIED, GUIDE_PUBLISHED } from "../lib/guide";

const BWRAP = "mx-auto w-[min(1240px,calc(100%-1.5rem))]";

const RELATED_LABELS: Record<string, string> = {
  "/toolkit": "The 10 Hours Back System: free AI toolkit",
  "/brain": "Free AI Business Brain builder",
  "/corporate-ai-training": "Corporate AI training for teams",
  "/workshop": "One-day online AI workshop",
};

/**
 * /ai-implementation-guide: GrowthCred's seven-step AI implementation guide,
 * styled in the homepage bento system with a side hero photo, TOC, FAQs, and
 * direct path to a scoping call or the free AI toolkit.
 */
export default function GuidePage() {
  const tocItems = [
    ...GUIDE.steps.map((step, i) => ({ id: `step-${i + 1}`, label: `${step.n}. ${step.t}` })),
    { id: "avoid", label: GUIDE.avoid.heading },
    { id: "faq", label: "Frequently asked questions" },
  ];

  return (
    <div className="bg-paper">
      <div aria-hidden="true" className="gc-scroll-progress" />

      {/* ---------- Homepage-style Bento Hero with right-hand photo ---------- */}
      <section className={`${BWRAP} pb-6 pt-5 md:pb-8 md:pt-8`}>
        <Bento>
          <Tile tone="gold" className="gc-hero-settle flex flex-col justify-between lg:col-span-7 lg:px-12 lg:py-12">
            <div>
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[12px] uppercase tracking-[0.14em] text-midnight/70 [&_a]:text-midnight [&_a]:no-underline [&_a:hover]:underline"
              >
                <Link to="/">Home</Link>
                <span aria-hidden="true">/</span>
                <Link to="/resources">Resources</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page" className="text-midnight/85">
                  AI Implementation Guide
                </span>
                <span aria-hidden="true" className="mx-1 opacity-40">&middot;</span>
                <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-midnight">5 min read</span>
              </nav>

              <p className="mt-6 font-mono text-[12px] uppercase tracking-[0.22em] text-midnight/70">{GUIDE.eyebrow}</p>
              <h1 className="mt-3 max-w-[18ch] text-[length:clamp(2.2rem,4.8vw,3.85rem)] leading-[1.04] tracking-[-0.045em] text-midnight">
                {GUIDE.heading}
              </h1>

              <p
                data-direct-answer
                className="mt-6 max-w-[60ch] rounded-[1.25rem] border-l-4 border-midnight/25 bg-white/90 px-5 py-4 text-base font-semibold leading-snug text-midnight md:text-[1.0625rem]"
              >
                {GUIDE_ANSWER}
              </p>

              {GUIDE.intro.map((p) => (
                <p key={p} className="mt-5 max-w-[56ch] text-lg font-medium leading-[1.52] text-midnight/85">
                  {p}
                </p>
              ))}

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <PillLink to="/call" className={ON_GOLD_BUTTON}>
                  Book a Scoping Call
                </PillLink>
                <ButtonLink
                  to="/toolkit"
                  variant="outline"
                  className="border-midnight/35 text-midnight hover:border-midnight hover:bg-white/50"
                >
                  Open the free AI toolkit
                </ButtonLink>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-midnight/15 pt-5">
              <Byline onGold date={GUIDE_PUBLISHED} label="Published" />
              <span className="text-sm text-midnight/75">
                &middot; Updated <time dateTime={GUIDE_MODIFIED}>24 December 2026</time>
              </span>
            </div>
          </Tile>

          <HeroPhotoTile photo={GUIDE.heroPhoto} />
        </Bento>
      </section>

      {/* ---------- Seven Steps + Sticky Sidebar ---------- */}
      <section className={`${BWRAP} py-8 md:py-12`}>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12">
          <article className="min-w-0 max-w-[46rem]">
            <ol className="space-y-5">
              {GUIDE.steps.map((step, i) => (
                <li key={step.n} id={`step-${i + 1}`} className="scroll-mt-24">
                  <Tile tone="white" rise={i % 3}>
                    <div className="flex items-start gap-4">
                      <Num n={i + 1} />
                      <div className="min-w-0 flex-1">
                        <h2 className="text-2xl text-midnight md:text-3xl">{step.t}</h2>
                        {step.body.map((p) => (
                          <p key={p} className="mt-4 text-[1.0625rem] leading-[1.72] text-ink">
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
                        {step.n === "02" && (
                          <p className="mt-4 text-sm font-semibold text-midnight">
                            <Link to="/tools/admin-time-calculator" className="underline decoration-gold underline-offset-4 hover:text-gold">
                              Price those weekly hours in our free admin time calculator &rarr;
                            </Link>
                          </p>
                        )}
                        {step.n === "04" && (
                          <p className="mt-4 text-sm font-semibold text-midnight">
                            <Link to="/brain" className="underline decoration-gold underline-offset-4 hover:text-gold">
                              Write that page in five minutes with our free Business Brain builder &rarr;
                            </Link>
                          </p>
                        )}
                        {step.n === "06" && (
                          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-midnight">
                            <Link to="/data-and-security" className="underline decoration-gold underline-offset-4 hover:text-gold">
                              Read how we handle POPIA and AI data security &rarr;
                            </Link>
                            <Link to="/guides/can-staff-paste-client-files-into-chatgpt" className="underline decoration-gold underline-offset-4 hover:text-gold">
                              Can staff paste client files into ChatGPT? &rarr;
                            </Link>
                          </p>
                        )}
                      </div>
                    </div>
                  </Tile>
                  {step.n === "03" && (
                    <aside
                      aria-label="Mid-guide next step"
                      className="gc-bento-rise mt-5 rounded-[2rem] bg-gold-soft p-7 text-midnight md:p-9"
                    >
                      <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-midnight/70">Want help picking that first task?</p>
                      <p className="mt-3 max-w-[58ch] text-lg font-medium leading-relaxed text-midnight">
                        Book a scoping call if you want us to map your week and build the workflow for you, or open the free 12-file toolkit to run it yourself.
                      </p>
                      <div className="mt-6 flex flex-wrap items-center gap-4">
                        <PillLink to="/call" className={ON_GOLD_BUTTON}>
                          Book a Scoping Call
                        </PillLink>
                        <ButtonLink
                          to="/toolkit"
                          variant="outline"
                          className="border-midnight/35 text-midnight hover:border-midnight hover:bg-white/50"
                        >
                          Open the free AI toolkit
                        </ButtonLink>
                      </div>
                    </aside>
                  )}
                </li>
              ))}
            </ol>

            <section id="avoid" className="mt-8 scroll-mt-24">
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
            </section>

            <section
              aria-label="Next step"
              className="gc-zoom-arrive gc-spot gc-spot-dark mt-8 rounded-[2rem] bg-midnight p-7 text-cream md:p-10"
            >
              <h2 className="text-2xl text-cream md:text-3xl">{GUIDE.next.heading}</h2>
              {GUIDE.next.body.map((p) => (
                <p key={p} className="mt-4 leading-relaxed text-cream/80">
                  {p}
                </p>
              ))}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {GUIDE.next.links.map((l, i) =>
                  i === 0 ? (
                    <PillLink key={l.to} to={l.to}>
                      {l.label}
                    </PillLink>
                  ) : (
                    <Link
                      key={l.to}
                      to={l.to}
                      className="gc-press inline-flex min-h-11 items-center justify-center rounded-full border border-cream/25 px-5 text-sm font-semibold text-cream no-underline hover:border-gold hover:text-gold"
                    >
                      {l.label}
                    </Link>
                  ),
                )}
              </div>
            </section>

            <section
              id="faq"
              className="gc-bento-rise mt-10 scroll-mt-24 rounded-[2rem] border border-midnight/10 bg-white p-7 md:p-10"
            >
              <h2 className="text-2xl text-midnight md:text-3xl">Frequently asked questions</h2>
              <div className="mt-6">
                <Faq items={GUIDE_FAQ} />
              </div>
            </section>

            <AuthorBox className="mt-10" />
          </article>

          {/* Mobile TOC */}
          <aside aria-label="On this page" className="order-first lg:hidden">
            <details className="rounded-[1.5rem] border border-midnight/10 bg-white px-5 py-4">
              <summary className="cursor-pointer font-mono text-[12px] uppercase tracking-[0.16em] text-midnight">
                On this page ({tocItems.length} sections)
              </summary>
              <ul className="gc-faq-body mt-4 space-y-2 text-sm">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="text-midnight no-underline hover:text-gold">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          </aside>

          {/* Desktop sticky TOC + CTA sidebar */}
          <aside aria-label="Page navigation" className="hidden lg:sticky lg:top-24 lg:block">
            <div className="space-y-4">
              <div className="rounded-[2rem] border border-midnight/10 bg-white p-6">
                <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted">On this page</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {tocItems.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="block py-1 leading-snug text-ink no-underline hover:text-midnight">
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <Tile tone="gold" className="p-6 md:p-6">
                <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-midnight/70">Next step</p>
                <p className="mt-2 font-display text-lg font-extrabold leading-snug text-midnight">
                  Want us to scope this for your firm?
                </p>
                <div className="mt-4 grid gap-3">
                  <PillLink to="/call" size="sm" className={`w-full ${ON_GOLD_BUTTON}`}>
                    Book a Scoping Call
                  </PillLink>
                  <ButtonLink
                    to="/toolkit"
                    variant="outline"
                    className="w-full border-midnight/35 text-midnight hover:border-midnight hover:bg-white/50"
                  >
                    Open the free toolkit
                  </ButtonLink>
                </div>
              </Tile>
            </div>
          </aside>
        </div>
      </section>

      {/* ---------- Keep going ---------- */}
      <section className={`${BWRAP} pb-16 pt-4 md:pb-24`}>
        <Eyebrow>Keep going</Eyebrow>
        <h2 className="mt-4 text-3xl text-midnight md:text-4xl">Your next useful step.</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {GUIDE.related.map((path, i) => {
            const target = SEARCH_PAGES.find((p) => p.path === path);
            const gold = i === 0;
            return (
              <Link
                key={path}
                to={path}
                style={{ "--i": i } as CSSProperties}
                className={tileClass(
                  gold ? "gold" : "white",
                  `cc-card gc-bento-rise gc-press group flex flex-col justify-between gap-6 no-underline md:p-7 ${
                    gold ? "" : "hover:border-gold/60"
                  }`,
                )}
              >
                <div>
                  <div
                    aria-hidden="true"
                    className={`mb-5 grid place-items-center rounded-[1.25rem] py-3 ${
                      gold ? "bg-white/55" : "bg-paper"
                    }`}
                  >
                    <PageScene path={path} className="h-20 w-full text-midnight" />
                  </div>
                  <span
                    className={`block font-display text-xl font-extrabold leading-snug tracking-[-0.02em] text-midnight ${
                      gold ? "" : "group-hover:text-gold"
                    }`}
                  >
                    {target?.heading ?? RELATED_LABELS[path] ?? path}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className={`grid h-10 w-10 place-items-center self-end rounded-full transition-transform duration-200 group-hover:translate-x-1 ${
                    gold ? "bg-white text-midnight" : "bg-midnight text-gold"
                  }`}
                >
                  &rarr;
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
