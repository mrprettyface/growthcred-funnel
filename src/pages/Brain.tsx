import { useEffect, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { AuthorBox, Byline } from "../components/AuthorBox";
import { Bento, HeroPhotoTile, Num, ON_GOLD_BUTTON, Tile, tileClass } from "../components/bento";
import { BrainBuilder } from "../components/BrainBuilder";
import { PageScene } from "../components/PageScenes";
import { ButtonLink, Eyebrow, Faq, PillLink } from "../components/ui";
import { SEARCH_PAGES } from "../content/searchPages";
import { track } from "../lib/analytics";
import { BRAIN_ANSWER, BRAIN_FAQ, BRAIN_PUBLISHED } from "../lib/brainSeo";

const BWRAP = "mx-auto w-[min(1240px,calc(100%-1.5rem))]";

const HERO_PHOTO = {
  src: "/images/stories/operators-intensive-session.jpg",
  webp: "/images/stories/operators-intensive-session.webp",
  alt: "Phila Ngwenya facilitating a live GrowthCred working session with South African business owners at WeWork Rosebank",
  width: 1200,
  height: 900,
  stickers: ["15 questions", "Free builder"] as [string, string],
};

const RELATED = [
  "/guides/business-brain",
  "/company-brain",
  "/toolkit",
  "/ai-implementation-guide",
  "/private-ai",
  "/workshop",
];

const RELATED_LABELS: Record<string, string> = {
  "/toolkit": "The 10 Hours Back System: free AI toolkit",
  "/ai-implementation-guide": "The AI Implementation Guide: seven practical steps",
  "/workshop": "One-day online AI workshop",
};

/**
 * /brain: the free AI Business Brain Builder, redesigned in the homepage
 * bento style with a right-hand hero photo, embedded 15-question builder,
 * practical POPIA boundaries, and a clear path to GrowthCred's Company Brain.
 */
export default function BrainPage() {
  useEffect(() => track("brain_view"), []);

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
                  Business Brain Builder
                </span>
              </nav>

              <p className="mt-6 font-mono text-[12px] uppercase tracking-[0.22em] text-midnight/70">
                Free AI context tool
              </p>
              <h1 className="mt-3 max-w-[18ch] text-[length:clamp(2.2rem,4.8vw,3.85rem)] leading-[1.04] tracking-[-0.045em] text-midnight">
                Build your Business Brain in five minutes.
              </h1>

              <p
                data-direct-answer
                className="mt-6 max-w-[60ch] rounded-[1.25rem] border-l-4 border-midnight/25 bg-white/90 px-5 py-4 text-base font-semibold leading-snug text-midnight md:text-[1.0625rem]"
              >
                {BRAIN_ANSWER}
              </p>

              <p className="mt-5 max-w-[56ch] text-lg font-medium leading-[1.52] text-midnight/85">
                Generic AI writes like a stranger because it knows nothing about your firm. Answer 15 short questions below to write your context once. Want a private Company Brain for your whole team? Book a scoping call.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <PillLink to="/call" className={ON_GOLD_BUTTON}>
                  Book a Scoping Call
                </PillLink>
                <ButtonLink
                  to="/company-brain"
                  variant="outline"
                  className="border-midnight/35 text-midnight hover:border-midnight hover:bg-white/50"
                >
                  See the private Company Brain
                </ButtonLink>
              </div>
            </div>

            <div className="mt-7 border-t border-midnight/15 pt-5">
              <Byline onGold date={BRAIN_PUBLISHED} label="Published" />
            </div>
          </Tile>

          <HeroPhotoTile photo={HERO_PHOTO} />
        </Bento>
      </section>

      {/* ---------- Builder + Explanatory Sections + Sticky Sidebar ---------- */}
      <section className={`${BWRAP} py-8 md:py-12`}>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12">
          <article className="min-w-0 max-w-[46rem]">
            <div id="builder" className="mb-10 scroll-mt-24">
              <BrainBuilder />
            </div>

            <section id="section-1" className="scroll-mt-24 py-10 pt-2">
              <div className="flex items-start gap-4">
                <Num n={1} />
                <h2 className="text-[length:clamp(1.65rem,3vw,2.3rem)] leading-[1.12] tracking-[-0.035em] text-midnight">
                  Why generic AI fails until you write your Business Brain
                </h2>
              </div>
              <p className="mt-4 max-w-[62ch] text-[1.0625rem] leading-[1.72] text-ink">
                Every morning a public chat tab starts from zero. It does not know your services, your margins, or your payment rules. It also does not know the promises you refuse to make.
              </p>
              <p className="mt-4 max-w-[62ch] text-[1.0625rem] leading-[1.72] text-ink">
                At our first Operator Intensive at WeWork Rosebank, Sandile of MNE Waste built his Operator&rsquo;s Brain in one day. Macaela Oor of Demure International told us her Claude worked much better after one session. Same tool. Better context. Read the{" "}
                <Link to="/guides/business-brain" className="font-semibold text-midnight underline decoration-gold underline-offset-4 hover:text-gold">
                  full Business Brain guide
                </Link>{" "}
                for a worked example.
              </p>
            </section>

            <section id="section-2" className="scroll-mt-24 py-10">
              <div aria-hidden="true" className="gc-hairline-draw mb-10 h-px w-full bg-gradient-to-r from-gold/60 via-midnight/10 to-transparent" />
              <div className="flex items-start gap-4">
                <Num n={2} />
                <h2 className="text-[length:clamp(1.65rem,3vw,2.3rem)] leading-[1.12] tracking-[-0.035em] text-midnight">
                  Keep client files and POPIA details out of your reusable brief
                </h2>
              </div>
              <p className="mt-4 max-w-[62ch] text-[1.0625rem] leading-[1.72] text-ink">
                Your Business Brain holds your public positioning, standard pricing structure, voice, and sign-off rules. Do not put customer ID numbers, passwords, bank details, or confidential client contracts into a reusable prompt.
              </p>
              <p className="mt-4 max-w-[62ch] text-[1.0625rem] leading-[1.72] text-ink">
                Read our{" "}
                <Link to="/data-and-security" className="font-semibold text-midnight underline decoration-gold underline-offset-4 hover:text-gold">
                  POPIA and AI data security page
                </Link>{" "}
                and pair your brief with our{" "}
                <Link to="/tools/popia-ai-policy-template" className="font-semibold text-midnight underline decoration-gold underline-offset-4 hover:text-gold">
                  free POPIA staff AI policy template
                </Link>{" "}
                before rolling AI out to staff.
              </p>
            </section>

            <section id="section-3" className="scroll-mt-24 py-10">
              <div aria-hidden="true" className="gc-hairline-draw mb-10 h-px w-full bg-gradient-to-r from-gold/60 via-midnight/10 to-transparent" />
              <div className="flex items-start gap-4">
                <Num n={3} />
                <h2 className="text-[length:clamp(1.65rem,3vw,2.3rem)] leading-[1.12] tracking-[-0.035em] text-midnight">
                  When one document is not enough: upgrade to a Company Brain
                </h2>
              </div>
              <p className="mt-4 max-w-[62ch] text-[1.0625rem] leading-[1.72] text-ink">
                A pasted document helps you in one browser window. When ten or fifty staff members need answers from your files, pasting text breaks down.
              </p>
              <p className="mt-4 max-w-[62ch] text-[1.0625rem] leading-[1.72] text-ink">
                That is where our{" "}
                <Link to="/company-brain" className="font-semibold text-midnight underline decoration-gold underline-offset-4 hover:text-gold">
                  private Company Brain
                </Link>{" "}
                and{" "}
                <Link to="/ai-consulting-south-africa" className="font-semibold text-midnight underline decoration-gold underline-offset-4 hover:text-gold">
                  AI consulting in South Africa
                </Link>{" "}
                step in. We deploy{" "}
                <Link to="/private-ai" className="font-semibold text-midnight underline decoration-gold underline-offset-4 hover:text-gold">
                  private AI
                </Link>{" "}
                inside your firm. Then we train your team to run it.
              </p>
            </section>

            <section
              aria-label="Next step"
              className="gc-zoom-arrive gc-spot gc-spot-dark mt-6 rounded-[2rem] bg-midnight p-7 text-cream md:p-10"
            >
              <p className="font-display text-2xl font-extrabold leading-snug tracking-[-0.03em] text-cream md:text-3xl">
                Want your whole team asking your files instead of interrupting you?
              </p>
              <p className="mt-5 text-lg text-cream/80">
                Book a scoping call to discuss a private Company Brain or done-for-you AI workflows for your business.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <PillLink to="/call">Book a Scoping Call</PillLink>
                <Link
                  to="/toolkit"
                  className="gc-press inline-flex min-h-11 items-center justify-center rounded-full border border-cream/25 px-5 text-sm font-semibold text-cream no-underline hover:border-gold hover:text-gold"
                >
                  Open the 12-file free toolkit
                </Link>
              </div>
            </section>

            <section
              id="faq"
              className="gc-bento-rise mt-10 scroll-mt-24 rounded-[2rem] border border-midnight/10 bg-white p-7 md:p-10"
            >
              <h2 className="text-2xl text-midnight md:text-3xl">Frequently asked questions</h2>
              <div className="mt-6">
                <Faq items={BRAIN_FAQ} />
              </div>
            </section>

            <AuthorBox className="mt-10" />
          </article>

          {/* Desktop sticky TOC + CTA sidebar */}
          <aside aria-label="Page navigation" className="hidden lg:sticky lg:top-24 lg:block">
            <div className="space-y-4">
              <div className="rounded-[2rem] border border-midnight/10 bg-white p-6">
                <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted">On this page</p>
                <ul className="mt-4 space-y-2 text-sm">
                  <li>
                    <a href="#builder" className="block py-1 font-semibold text-midnight no-underline hover:text-gold">
                      15-question builder
                    </a>
                  </li>
                  <li>
                    <a href="#section-1" className="block py-1 text-ink no-underline hover:text-midnight">
                      Why generic AI fails
                    </a>
                  </li>
                  <li>
                    <a href="#section-2" className="block py-1 text-ink no-underline hover:text-midnight">
                      POPIA boundaries
                    </a>
                  </li>
                  <li>
                    <a href="#section-3" className="block py-1 text-ink no-underline hover:text-midnight">
                      Upgrade to Company Brain
                    </a>
                  </li>
                  <li>
                    <a href="#faq" className="block py-1 text-ink no-underline hover:text-midnight">
                      Frequently asked questions
                    </a>
                  </li>
                </ul>
              </div>

              <Tile tone="gold" className="p-6 md:p-6">
                <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-midnight/70">Next step</p>
                <p className="mt-2 font-display text-lg font-extrabold leading-snug text-midnight">
                  Want us to deploy a private Company Brain for your staff?
                </p>
                <div className="mt-4 grid gap-3">
                  <PillLink to="/call" size="sm" className={`w-full ${ON_GOLD_BUTTON}`}>
                    Book a Scoping Call
                  </PillLink>
                  <ButtonLink
                    to="/company-brain"
                    variant="outline"
                    className="w-full border-midnight/35 text-midnight hover:border-midnight hover:bg-white/50"
                  >
                    See Company Brain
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
          {RELATED.map((path, i) => {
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
