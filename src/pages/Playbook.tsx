import { type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { Bento, HeroPhotoTile, ON_GOLD_BUTTON, Tile, tileClass } from "../components/bento";
import { PageScene } from "../components/PageScenes";
import { ButtonLink, Eyebrow, PillLink } from "../components/ui";

const BWRAP = "mx-auto w-[min(1240px,calc(100%-1.5rem))]";

const HERO_PHOTO = {
  src: "/images/phila-team.jpg",
  webp: "/images/phila-team-640.webp 640w, /images/phila-team-900.webp 900w",
  alt: "Phila Ngwenya after an AI talk at WeWork Johannesburg, with the talk's slide on the screen behind",
  width: 900,
  height: 1600,
  position: "top" as const,
  stickers: ["Free resources", "South Africa"] as [string, string],
};

const FREE_RESOURCES = [
  {
    to: "/toolkit",
    badge: "12-file kit",
    title: "The 10 Hours Back System",
    line: "Unlock 12 ready-to-use PDF, Word, and Excel playbooks, templates, and trackers on screen.",
  },
  {
    to: "/ai-implementation-guide",
    badge: "7-step guide",
    title: "The AI Implementation Guide",
    line: "Put AI into the tools your team already uses without buying new software first.",
  },
  {
    to: "/brain",
    badge: "Interactive builder",
    title: "Free Business Brain Builder",
    line: "Answer 15 short questions and download your reusable business context document.",
  },
  {
    to: "/tools/admin-time-calculator",
    badge: "Calculator",
    title: "Admin Time & Cost Calculator",
    line: "Move two sliders to see what repetitive weekly admin costs your firm in rands.",
  },
  {
    to: "/tools/ai-seat-cost-calculator",
    badge: "Calculator",
    title: "AI Seat Cost Calculator (ZAR)",
    line: "Compare official ChatGPT, Claude, and Copilot seat bills in rands for 5, 20, and 50 users.",
  },
  {
    to: "/tools/popia-ai-policy-template",
    badge: "Template",
    title: "POPIA Staff AI Policy Template",
    line: "Build and print a one-page staff AI policy with five everyday scenarios and sign-off.",
  },
];

export default function Playbook() {
  return (
    <div className="bg-paper">
      <section className={`${BWRAP} pb-10 pt-5 md:pb-12 md:pt-8`}>
        <Bento>
          <Tile tone="gold" className="gc-hero-settle flex flex-col justify-between lg:col-span-7 lg:px-12 lg:py-14">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-midnight/70">Free starter workflows</p>
              <h1 className="mt-4 max-w-[16ch] text-[length:clamp(2.25rem,5vw,4rem)] leading-[1.06] tracking-[-0.045em] text-midnight">
                Free AI starter workflows you can use today.
              </h1>
              <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-midnight/85">
                Start with our free 12-file toolkit, build your Business Brain in five minutes, or read the seven-step AI Implementation Guide. Everything opens right in your browser.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <PillLink to="/toolkit" className={ON_GOLD_BUTTON}>
                  Open the 12-file toolkit
                </PillLink>
                <ButtonLink
                  to="/brain"
                  variant="outline"
                  className="border-midnight/35 text-midnight hover:border-midnight hover:bg-white/50"
                >
                  Build your Business Brain
                </ButtonLink>
              </div>
            </div>
            <p className="mt-8 border-t border-midnight/15 pt-5 text-sm text-midnight/80">
              I share these same worksheets at my WeWork Johannesburg talks and WeWork Rosebank sessions. Want us to build the systems for you instead?{" "}
              <Link to="/call" className="font-semibold text-midnight underline decoration-midnight/40 underline-offset-4 hover:decoration-midnight">
                Book a Scoping Call
              </Link>
              .
            </p>
          </Tile>

          <HeroPhotoTile photo={HERO_PHOTO} />
        </Bento>
      </section>

      <section className={`${BWRAP} pb-16 pt-2 md:pb-24`}>
        <Eyebrow>Open right now</Eyebrow>
        <h2 className="mt-4 text-3xl text-midnight md:text-4xl">Pick one tool or guide to start.</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FREE_RESOURCES.map((item, i) => {
            const gold = i === 0;
            return (
              <Link
                key={item.to}
                to={item.to}
                style={{ "--i": i % 3 } as CSSProperties}
                className={tileClass(
                  gold ? "gold" : "white",
                  `cc-card gc-bento-rise gc-press group flex h-full flex-col justify-between no-underline md:p-7 ${
                    gold ? "" : "hover:border-gold/60"
                  }`,
                )}
              >
                <div>
                  <div
                    aria-hidden="true"
                    className={`grid place-items-center rounded-[1.4rem] py-3 ${
                      gold ? "bg-white/55" : "bg-paper"
                    }`}
                  >
                    <PageScene path={item.to} className="h-20 w-full text-midnight" />
                  </div>
                  <span
                    className={`mt-5 inline-block rounded-full px-3 py-1 font-mono text-[12px] uppercase tracking-[0.14em] ${
                      gold ? "bg-white/80 text-midnight" : "bg-gold-soft/50 text-midnight"
                    }`}
                  >
                    {item.badge}
                  </span>
                  <h3 className={`mt-3 text-xl text-midnight ${gold ? "" : "group-hover:text-gold"}`}>{item.title}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${gold ? "text-midnight/80" : "text-ink"}`}>{item.line}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-midnight group-hover:text-gold">
                  Open <span aria-hidden="true">&rarr;</span>
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          <Tile tone="night" rise={0} className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center lg:col-span-7 lg:px-10">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-gold">Done for you</p>
              <h2 className="mt-2 text-2xl text-cream md:text-3xl">Want us to take the build off your plate?</h2>
              <p className="mt-3 max-w-[46ch] text-cream/75">
                Book a short scoping call about private AI, custom workflow automation, or corporate team training.
              </p>
            </div>
            <PillLink to="/call" className="shrink-0">
              Book a Scoping Call
            </PillLink>
          </Tile>

          <Tile tone="white" rise={1} className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center lg:col-span-5">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-gold">Live introduction</p>
              <h2 className="mt-2 text-2xl text-midnight">Prefer a live class?</h2>
              <p className="mt-2 text-sm text-ink">
                Register for the free online AI class, or browse all guides on the resources hub.
              </p>
            </div>
            <div className="flex flex-col gap-2 shrink-0">
              <ButtonLink to="/webinar" variant="outline">
                Free class
              </ButtonLink>
              <Link to="/resources" className="text-center text-sm font-semibold text-midnight underline decoration-gold underline-offset-4 hover:text-gold">
                All guides &rarr;
              </Link>
            </div>
          </Tile>
        </div>
      </section>
    </div>
  );
}
