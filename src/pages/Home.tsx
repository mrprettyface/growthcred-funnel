import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "../components/Reveal";
import { DarkBackdrop, Faq } from "../components/ui";
import { Bento, ON_GOLD_BUTTON, Tile, type TileTone } from "../components/bento";
import { HomeScene, METHOD_SCENES } from "../components/HomeScenes";
import { BentoHero } from "../components/home/BentoHero";
import { PipelineChart } from "../components/home/PipelineChart";
import { ApplyButton, HomeFooter, HomeHeader } from "../components/home/HomeChrome";
import { trackHomeView } from "../lib/applyFunnel";
import { APPLY_LABEL } from "../lib/apply";
import { OFFER, MODULES, METHOD, FOUNDER, GUARANTEE, CLOSE, STORIES, FAQ, type HomeStory } from "../lib/home";
import { EVENTS_PATH, HERO as EVENT_HERO, HOME_EVENT, POSTERS } from "../lib/events";

/**
 * THE LANDING PAGE. One job: get a fit owner to apply at /call.
 *
 * Every word comes from src/lib/home.ts. This file is layout only. The order
 * is hero, offer, how we work, work, founder, guarantee, FAQ, close.
 *
 * Motion rules (STATUS.md, CLAUDE.md): everything that moves is CSS, sits
 * behind prefers-reduced-motion: no-preference, animates transform or opacity
 * only, and rests in its finished state. No scroll handlers, no blur filters.
 * The page reads completely, and every apply button works, with motion and
 * JavaScript both switched off.
 */

/** The bento sections share the hero's width. */
const BWRAP = "mx-auto w-[min(1240px,calc(100%-1.5rem))]";
const H2 = "text-[length:clamp(2.25rem,5vw,4rem)] leading-[1.06]";

/** The three pipelines: the first is the gold one, the way the bento always leads. */
const MODULE_TONES: TileTone[] = ["gold", "white", "white"];

/** Who does what inside a pipeline card. */
function Split({ label, children, gold }: { label: string; children: ReactNode; gold: boolean }) {
  return (
    <div className={`rounded-[1.25rem] p-5 ${gold ? "bg-white/55" : "bg-paper"}`}>
      <dt className="font-display font-extrabold tracking-[-0.02em] text-midnight">{label}</dt>
      <dd className="mt-1 leading-relaxed text-midnight/80">{children}</dd>
    </div>
  );
}

/** One client story. The whole card is the link; a quote card inverts to dark. */
function StoryCard({ story }: { story: HomeStory }) {
  const dark = Boolean(story.quote);
  return (
    <Link
      to={story.href}
      className={`cc-card gc-spot group flex flex-col overflow-hidden rounded-[2rem] border no-underline ${
        dark
          ? "gc-spot-dark border-gold/30 bg-midnight text-cream shadow-[0_40px_90px_-40px_rgba(26,26,36,0.7)]"
          : "border-midnight/10 bg-white hover:border-gold/50"
      }`}
    >
      {story.image ? (
        <div className="gc-curtain overflow-hidden">
          <img
            src={story.image.src}
            alt={story.image.alt}
            width={story.image.width}
            height={story.image.height}
            loading="lazy"
            decoding="async"
            className="gc-img-zoom aspect-[16/10] w-full object-cover"
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-7 md:p-8">
        <p className="flex items-center justify-between gap-4 font-mono text-[12px] uppercase tracking-[0.16em]">
          <span className="text-gold">{story.client}</span>
          <span className={dark ? "text-cream/45" : "text-muted"}>{story.sector}</span>
        </p>
        {story.quote ? (
          <blockquote className="mt-6 font-display text-2xl font-extrabold leading-snug tracking-[-0.03em] text-cream md:text-3xl">
            <span aria-hidden="true" className="text-gold">&ldquo;</span>
            {story.quote}
            <span aria-hidden="true" className="text-gold">&rdquo;</span>
          </blockquote>
        ) : null}
        <h3 className={`mt-6 text-2xl md:text-3xl ${dark ? "text-cream" : "text-midnight"}`}>{story.headline}</h3>
        <p className={`mt-3 flex-1 leading-relaxed ${dark ? "text-cream/70" : "text-ink"}`}>{story.body}</p>
        <span
          className={`mt-6 inline-flex items-center gap-2 font-semibold ${
            dark ? "text-gold" : "text-midnight group-hover:text-gold"
          }`}
        >
          {story.href === "/stories" ? "More client stories" : "Read the story"} <span aria-hidden="true" className="gc-arrow gc-arrow-right">&rarr;</span>
        </span>
      </div>
    </Link>
  );
}

/**
 * Fumba's J. Cole weekend, the way into /ai-for-events. The two posters fan out
 * as it arrives (`.ev-fan-*` in index.css); with motion off they sit fanned.
 */
function EventFeature() {
  return (
    <Link
      to={EVENTS_PATH}
      className="cc-card gc-bento-rise group mt-4 grid overflow-hidden rounded-[2rem] bg-midnight text-cream no-underline lg:grid-cols-12"
    >
      <div className="relative min-h-[21rem] overflow-hidden lg:order-2 lg:col-span-7 lg:min-h-[34rem]">
        <img
          src={EVENT_HERO.photo.src}
          alt={EVENT_HERO.photo.alt}
          width={EVENT_HERO.photo.width}
          height={EVENT_HERO.photo.height}
          loading="lazy"
          decoding="async"
          className="gc-img-zoom absolute inset-0 h-full w-full object-cover"
        />
        <span aria-hidden="true" className="absolute inset-0 bg-midnight/30" />
        <img
          src={POSTERS.limp.small}
          alt={POSTERS.limp.alt}
          width={480}
          height={600}
          loading="lazy"
          decoding="async"
          className="ev-fan-b absolute left-[47%] top-1/2 w-[38%] max-w-[270px] rounded-2xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]"
        />
        <img
          src={POSTERS.jcole.small}
          alt={POSTERS.jcole.alt}
          width={480}
          height={640}
          loading="lazy"
          decoding="async"
          className="ev-fan-a absolute left-[14%] top-1/2 w-[40%] max-w-[290px] rounded-2xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]"
        />
      </div>
      <div className="flex flex-col justify-between p-7 md:p-10 lg:order-1 lg:col-span-5 lg:p-12">
        <div>
          <p className="flex items-center justify-between gap-4 font-mono text-[12px] uppercase tracking-[0.16em]">
            <span className="text-gold">{HOME_EVENT.client}</span>
            <span className="text-cream/55">{HOME_EVENT.sector}</span>
          </p>
          <h3 className="mt-6 text-[length:clamp(2.1rem,4vw,3.5rem)] leading-[1.05] text-cream">{HOME_EVENT.headline}</h3>
          <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-cream/75">{HOME_EVENT.body}</p>
        </div>
        <span className="mt-9 inline-flex items-center gap-2 self-start font-semibold text-gold">
          {HOME_EVENT.cta} <span aria-hidden="true" className="gc-arrow gc-arrow-right">&rarr;</span>
        </span>
      </div>
    </Link>
  );
}

export default function Home() {
  useEffect(() => trackHomeView(), []);

  return (
    <>
      <HomeHeader />
      <div aria-hidden="true" className="gc-scroll-progress" />

      {/* ---------- 1. Hero (src/components/home/BentoHero.tsx) ---------- */}
      <BentoHero />

      {/* ---------- 2. The offer: the whole line, then the three pipelines ---------- */}
      <section id="offer" data-tone="dark" className="relative isolate overflow-hidden bg-midnight py-16 text-cream md:py-24">
        <DarkBackdrop />
        <div className={BWRAP}>
          <h2 className={`${H2} text-cream`}>{OFFER.heading}</h2>
          <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-cream/80 md:text-xl">{OFFER.lead}</p>
          <PipelineChart className="mt-10 md:mt-14" />
        </div>
      </section>

      <section id="pipelines" className="bg-paper py-16 md:py-24">
        <div className={BWRAP}>
          <h2 className={`${H2} max-w-[18ch]`}>{MODULES.heading}</h2>
          <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-ink md:text-xl">{MODULES.lead}</p>
          <Reveal className="mt-10 grid gap-4 lg:grid-cols-3">
            {MODULES.items.map((item, i) => {
              const gold = MODULE_TONES[i] === "gold";
              return (
                <Tile key={item.name} as="article" rise={i} tone={MODULE_TONES[i]} className="flex flex-col">
                  <h3 className="text-3xl text-midnight">{item.name}</h3>
                  <dl className="mt-6 grid flex-1 content-start gap-3">
                    <Split label={MODULES.prepares} gold={gold}>{item.prepares}</Split>
                    <Split label={MODULES.approves} gold={gold}>{item.approves}</Split>
                  </dl>
                  <Link
                    to={item.href}
                    className={`mt-5 inline-flex min-h-11 items-center gap-2 self-start font-semibold text-midnight no-underline ${gold ? "hover:underline" : "hover:text-gold"}`}
                  >
                    How the {item.name} works <span aria-hidden="true">&rarr;</span>
                  </Link>
                </Tile>
              );
            })}
          </Reveal>
          <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <p className="max-w-[60ch] text-lg leading-relaxed text-ink">
              {MODULES.owned}{" "}
              <Link to={MODULES.more.to} className="font-semibold text-midnight underline decoration-gold decoration-2 underline-offset-4 hover:text-gold">
                {MODULES.more.label}
              </Link>
            </p>
            <ApplyButton placement="offer" className="w-full sm:w-auto sm:justify-self-start">{APPLY_LABEL}</ApplyButton>
          </div>
        </div>
      </section>

      {/* ---------- 3. How we work ---------- */}
      <section id="how-we-work" className="bg-paper pb-16 md:pb-24">
        <div className={BWRAP}>
          <h2 className={`${H2} max-w-[18ch]`}>{METHOD.heading}</h2>
          <ol className="mt-10 grid gap-10 md:mt-14 md:grid-cols-3 md:gap-8">
            {METHOD.steps.map((step, i) => (
              <li key={step.t}>
                <HomeScene name={METHOD_SCENES[i]} className="h-28 w-36 text-midnight/85" />
                <h3 className="mt-5 text-2xl text-midnight md:text-3xl">{step.t}</h3>
                <p className="mt-3 max-w-[42ch] text-lg leading-relaxed text-ink">{step.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- 4. Work: only what is already published on /stories ---------- */}
      <section id="work" className="bg-paper pb-16 md:pb-24">
        <div className={BWRAP}>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className={`${H2} max-w-[16ch]`}>{STORIES.heading}</h2>
              <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-ink">{STORIES.sub}</p>
            </div>
            <Link to="/stories" className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-midnight no-underline hover:text-gold">
              {STORIES.all} <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          <Reveal className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {STORIES.items.map((story) => (
              <StoryCard key={story.client} story={story} />
            ))}
          </Reveal>
          <EventFeature />
        </div>
      </section>

      {/* ---------- 5. The founder. The photo is unchanged (Phila's choice). ---------- */}
      <section id="founder" className="overflow-x-clip bg-paper pb-16 md:pb-24">
        <Reveal className={BWRAP}>
          <Bento>
            <div className="gc-curtain relative min-h-[26rem] overflow-hidden rounded-[2rem] lg:col-span-5">
              {/* Phila with a guest at an event: the photo the site has always used. */}
              <picture>
                <source
                  type="image/webp"
                  srcSet="/images/phila-event-640.webp 640w, /images/phila-event-1200.webp 1200w"
                  sizes="(min-width: 1024px) 480px, 92vw"
                />
                <img
                  src="/images/phila-event.jpg"
                  alt="Phila Ngwenya, Founder of GrowthCred"
                  width={1200}
                  height={1600}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </picture>
            </div>
            <Tile tone="white" className="flex flex-col justify-center lg:col-span-7 lg:p-12">
              <h2 className={H2}>{FOUNDER.name}</h2>
              <p className="mt-2 text-lg text-ink">{FOUNDER.title}</p>
              <ul className="mt-8 grid gap-4">
                {FOUNDER.credentials.map((line) => (
                  <li key={line} className="flex items-start gap-4 text-lg text-midnight">
                    <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-gold" />
                    {line}
                  </li>
                ))}
              </ul>
            </Tile>
          </Bento>
        </Reveal>
      </section>

      {/* ---------- 6. The guarantee: the published sentence, and only that ---------- */}
      <section id="guarantee" className="bg-paper pb-16 md:pb-24">
        <div className={BWRAP}>
          <Tile tone="night" className="px-7 py-12 md:px-16 md:py-20">
            <h2 className="text-xl text-gold-soft md:text-2xl">{GUARANTEE.label}</h2>
            <p className="mt-5 max-w-[30ch] font-display text-[length:clamp(1.6rem,3.6vw,2.9rem)] font-extrabold leading-[1.2] tracking-[-0.035em] text-cream">
              {GUARANTEE.body}
            </p>
          </Tile>
        </div>
      </section>

      {/* ---------- 7. FAQ ---------- */}
      <section id="faq" className="bg-paper pb-16 md:pb-24">
        <div className={`${BWRAP} grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16`}>
          <div>
            <h2 className={H2}>Before you apply.</h2>
            <Link to="/faq" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-midnight no-underline hover:text-gold">
              Read every buyer question <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          {/* The list centres itself, so it needs a full-width box to centre in. */}
          <div>
            <Faq items={FAQ} />
          </div>
        </div>
      </section>

      {/* ---------- 8. Close: the bookend to the hero, one gold tile, one button ---------- */}
      <section id="close" className="bg-paper pb-16 md:pb-24">
        <div className={BWRAP}>
          <Tile tone="gold" className="overflow-hidden px-6 py-14 text-center md:px-12 md:py-20">
            <HomeScene name="outOfTheRoom" className="mx-auto mb-6 h-28 w-40 text-midnight" />
            <h2 className={`${H2} mx-auto max-w-[16ch] text-midnight`}>{CLOSE.heading}</h2>
            <p className="mx-auto mt-5 max-w-[44ch] text-lg text-midnight/85">{CLOSE.sub}</p>
            <div className="mt-8 flex justify-center">
              <ApplyButton placement="close" className={`w-full sm:w-auto ${ON_GOLD_BUTTON}`}>
                {CLOSE.cta}
              </ApplyButton>
            </div>
          </Tile>
        </div>
      </section>

      <HomeFooter />
    </>
  );
}
