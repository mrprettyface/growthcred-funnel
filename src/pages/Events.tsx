import { useEffect } from "react";
import { Footer, Header } from "../components/Layout";
import { Bento, ON_GOLD_BUTTON, Sticker, Tile } from "../components/bento";
import { PillLink } from "../components/ui";
import { EventFilm } from "../components/EventFilm";
import { VideoFacade } from "../components/VideoFacade";
import { track } from "../lib/analytics";
import { APPLY, CHANGE, CLOSE, CONTENT_PHOTO, FUMBA, HERO, NIGHT, POSTER, POSTERS, RECAP, SITE, YOURS } from "../lib/events";

/**
 * /ai-for-events: what we do for event companies, told through Fumba
 * Productions' J. Cole weekend. Every word and its source is in
 * src/lib/events.ts; this file is layout only.
 *
 * The page gets darker as you go, the way the day did: paper, then the film
 * strip where dusk falls while you scroll, then the recap at night, then back
 * into daylight for your event.
 */

const BWRAP = "mx-auto w-[min(1240px,calc(100%-1.5rem))]";
const H2 = "text-[length:clamp(2.5rem,6vw,4.5rem)] leading-[1.04]";

export default function Events() {
  useEffect(() => track("events_view"), []);

  return (
    <>
      <Header cta={{ to: APPLY, label: "Request a call" }} tone="light" />
      <div aria-hidden="true" className="gc-scroll-progress" />

      {/* ---------- Hero ---------- */}
      <section id="hero" data-tone="light" className="relative isolate overflow-hidden bg-paper text-midnight">
        <div className={`${BWRAP} pb-12 pt-5 md:pb-16 md:pt-8`}>
          <Bento>
            <Tile tone="gold" className="gc-hero-settle flex flex-col justify-between lg:col-span-7 lg:px-12 lg:py-12">
              <div>
                <p className="font-display text-lg font-extrabold tracking-[-0.02em] text-midnight">{HERO.lockup}</p>
                <h1 className="mt-5 max-w-[15ch] text-[length:clamp(2.4rem,5.4vw,4.5rem)] leading-[1.06] tracking-[-0.045em] text-midnight">
                  {HERO.heading}
                </h1>
                <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-midnight/85 md:text-xl">{HERO.sub}</p>
              </div>
              <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
                <PillLink to={APPLY} className={`w-full whitespace-nowrap px-5 sm:w-auto sm:px-8 ${ON_GOLD_BUTTON}`}>
                  {HERO.cta}
                </PillLink>
                <a
                  href="#recap"
                  className="inline-flex min-h-11 items-center gap-2 self-start border-b-2 border-midnight font-semibold text-midnight no-underline hover:border-white sm:self-auto"
                >
                  {HERO.secondary} <span aria-hidden="true">&darr;</span>
                </a>
              </div>
            </Tile>

            <div className="gc-hero-frame relative min-h-[26rem] overflow-hidden rounded-[2rem] lg:col-span-5 lg:min-h-[36rem]">
              <img
                src={HERO.photo.src}
                alt={HERO.photo.alt}
                width={HERO.photo.width}
                height={HERO.photo.height}
                fetchPriority="high"
                className="absolute inset-0 h-full w-full object-cover object-[62%_50%]"
              />
              <img
                src={POSTERS.jcole.small}
                alt={POSTERS.jcole.alt}
                width={480}
                height={640}
                className="absolute bottom-5 left-5 w-[42%] max-w-[230px] -rotate-6 rounded-2xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.75)] md:bottom-7 md:left-7"
              />
              <Sticker i={1} tone="white" className="right-4 top-5 rotate-[5deg]" chipClassName="text-base">
                {HERO.stickers.place}
              </Sticker>
              <Sticker i={2} tone="gold" className="right-6 top-[4.75rem] -rotate-[4deg]" chipClassName="text-base">
                {HERO.stickers.date}
              </Sticker>
            </div>
          </Bento>
        </div>
      </section>

      {/* ---------- The poster ---------- */}
      <section id="poster" className="bg-paper py-16 md:py-28">
        <div className={`${BWRAP} grid items-center gap-12 lg:grid-cols-12 lg:gap-16`}>
          <div className="lg:order-2 lg:col-span-6">
            <h2 className={H2}>{POSTER.heading}</h2>
            {POSTER.paras.map((p) => (
              <p key={p} className="mt-6 max-w-[46ch] text-lg leading-relaxed text-ink md:text-xl">
                {p}
              </p>
            ))}
          </div>
          <div className="flex justify-center rounded-[2rem] bg-gold-soft px-6 py-12 lg:order-1 lg:col-span-6 lg:py-16">
            <img
              src={POSTERS.jcole.src}
              srcSet={`${POSTERS.jcole.small} 480w, ${POSTERS.jcole.src} 900w`}
              sizes="(min-width: 1024px) 420px, 75vw"
              alt={POSTERS.jcole.alt}
              width={POSTERS.jcole.width}
              height={POSTERS.jcole.height}
              loading="lazy"
              decoding="async"
              className="ev-poster-in w-full max-w-[420px] rounded-2xl shadow-[0_50px_90px_-40px_rgba(26,26,36,0.8)]"
            />
          </div>
        </div>
      </section>

      {/* ---------- The change ---------- */}
      <section id="change" className="bg-white py-16 md:py-28">
        <div className={`${BWRAP} grid gap-12 lg:grid-cols-12 lg:gap-16`}>
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-28">
              <h2 className={H2}>{CHANGE.heading}</h2>
              <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-ink md:text-xl">{CHANGE.lead}</p>
              <img
                src={POSTERS.limp.small}
                alt={POSTERS.limp.alt}
                width={480}
                height={600}
                loading="lazy"
                decoding="async"
                className="ev-poster-in mt-10 w-[min(300px,78%)] rounded-2xl shadow-[0_50px_90px_-40px_rgba(26,26,36,0.6)]"
              />
            </div>
          </div>
          <div className="lg:col-span-6">
            <ul className="grid gap-4">
              {CHANGE.items.map((item, i) => (
                <Tile key={item.t} as="li" rise={i} tone="paper" className="lg:py-10">
                  <h3 className="text-2xl text-midnight md:text-3xl">{item.t}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-ink">{item.b}</p>
                  {i === 2 ? (
                    <div className="mt-6 max-w-[26rem]">
                      <p className="rounded-2xl rounded-br-md bg-[#d9fdd3] px-5 py-4 leading-relaxed text-midnight">{CHANGE.message}</p>
                      <p className="mt-2 text-sm text-ink">{CHANGE.messageLabel}</p>
                    </div>
                  ) : null}
                </Tile>
              ))}
            </ul>
            <p className="mt-10 max-w-[24ch] font-display text-[length:clamp(1.6rem,3vw,2.25rem)] font-extrabold leading-tight tracking-[-0.035em] text-midnight">
              {CHANGE.close}
            </p>
          </div>
        </div>
      </section>

      {/* ---------- The website ---------- */}
      <section id="website" className="bg-paper py-16 md:py-28">
        <div className={`${BWRAP} grid items-center gap-12 lg:grid-cols-12 lg:gap-16`}>
          <div className="lg:col-span-5">
            <h2 className={H2}>{SITE.heading}</h2>
            {SITE.paras.map((p) => (
              <p key={p} className="mt-6 max-w-[46ch] text-lg leading-relaxed text-ink">
                {p}
              </p>
            ))}
            <a
              href={FUMBA.url}
              target="_blank"
              rel="noopener"
              onClick={() => track("events_fumba_click")}
              className="mt-8 inline-flex min-h-11 items-center gap-2 border-b-2 border-gold text-lg font-semibold text-midnight no-underline hover:text-gold"
            >
              {SITE.link} <span aria-hidden="true">&#8599;</span>
            </a>
          </div>
          <div className="lg:col-span-7">
            <div className="ev-window overflow-hidden rounded-[1.5rem] bg-midnight p-2 shadow-[0_50px_100px_-50px_rgba(26,26,36,0.7)] md:rounded-[2rem] md:p-3">
              <p className="px-4 pb-2.5 pt-1.5 text-center text-sm text-cream/70">{SITE.address}</p>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.1rem] bg-white md:rounded-[1.4rem]">
                <img
                  src={SITE.shot.src}
                  alt={SITE.shot.alt}
                  width={SITE.shot.width}
                  height={SITE.shot.height}
                  loading="lazy"
                  decoding="async"
                  className="ev-window-pan h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- The night ---------- */}
      <EventFilm id="night" heading={NIGHT.heading} sub={NIGHT.sub} moments={NIGHT.moments} />

      {/* ---------- The recap ---------- */}
      <section id="recap" data-tone="dark" data-flat className="relative isolate bg-midnight pb-20 pt-14 text-cream md:pb-32 md:pt-20">
        <div className={BWRAP}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className={`${H2} text-cream lg:col-span-7`}>{RECAP.heading}</h2>
            <p className="max-w-[44ch] text-lg leading-relaxed text-cream/75 lg:col-span-5">{RECAP.body}</p>
          </div>
          <div className="mt-10 md:mt-14">
            <VideoFacade videoId={RECAP.videoId} title={RECAP.title} play={RECAP.play} length={RECAP.length} poster={RECAP.poster} />
          </div>
        </div>
      </section>

      {/* ---------- Your event ---------- */}
      <section id="yours" className="bg-paper py-16 md:py-28">
        <div className={BWRAP}>
          <h2 className={H2}>{YOURS.heading}</h2>
          <p className="mt-5 text-lg leading-relaxed text-ink md:text-xl">{YOURS.sub}</p>
          <Bento className="mt-12">
            <Tile rise={0} tone="gold" className="flex flex-col justify-between overflow-hidden lg:col-span-7">
              <div>
                <h3 className="text-3xl text-midnight md:text-4xl">{YOURS.items[0].t}</h3>
                <p className="mt-3 max-w-[36ch] text-lg leading-relaxed text-midnight/85">{YOURS.items[0].b}</p>
              </div>
              <div className="-mb-24 mt-10 flex justify-center gap-5 md:-mb-32" aria-hidden="true">
                <img src={POSTERS.jcole.small} alt={POSTERS.jcole.alt} width={480} height={640} loading="lazy" decoding="async" className="aspect-[4/5] w-[44%] max-w-[250px] -rotate-3 rounded-2xl object-cover object-top shadow-[0_24px_50px_-20px_rgba(26,26,36,0.7)]" />
                <img src={POSTERS.limp.small} alt={POSTERS.limp.alt} width={480} height={600} loading="lazy" decoding="async" className="aspect-[4/5] w-[44%] max-w-[250px] translate-y-6 rotate-3 rounded-2xl object-cover object-top shadow-[0_24px_50px_-20px_rgba(26,26,36,0.7)]" />
              </div>
            </Tile>
            <Tile rise={1} tone="white" className="flex flex-col justify-between overflow-hidden lg:col-span-5">
              <div>
                <h3 className="text-3xl text-midnight md:text-4xl">{YOURS.items[1].t}</h3>
                <p className="mt-3 max-w-[34ch] text-lg leading-relaxed text-ink">{YOURS.items[1].b}</p>
              </div>
              <div className="-mb-9 -mr-9 mt-10 h-64 overflow-hidden rounded-tl-2xl bg-midnight pl-2 pt-2 md:h-72" aria-hidden="true">
                <img src={SITE.shot.src} alt={SITE.shot.alt} width={SITE.shot.width} height={SITE.shot.height} loading="lazy" decoding="async" className="w-[150%] max-w-none rounded-tl-xl" />
              </div>
            </Tile>
            <Tile rise={0} tone="night" className="flex flex-col justify-between lg:col-span-5">
              <div>
                <h3 className="text-3xl text-cream md:text-4xl">{YOURS.items[2].t}</h3>
                <p className="mt-3 max-w-[34ch] text-lg leading-relaxed text-cream/75">{YOURS.items[2].b}</p>
              </div>
              <p aria-hidden="true" className="mt-10 rounded-2xl rounded-br-md bg-[#d9fdd3] px-5 py-4 leading-relaxed text-midnight">
                {YOURS.sample}
              </p>
            </Tile>
            <div className="gc-bento-rise relative flex min-h-[24rem] flex-col justify-end overflow-hidden rounded-[2rem] bg-midnight lg:col-span-7">
              <img src={CONTENT_PHOTO.src} alt={CONTENT_PHOTO.alt} width={CONTENT_PHOTO.width} height={CONTENT_PHOTO.height} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
              <div className="relative m-4 max-w-[30rem] rounded-[1.5rem] bg-white p-6 md:m-6 md:p-7">
                <h3 className="text-3xl text-midnight md:text-4xl">{YOURS.items[3].t}</h3>
                <p className="mt-3 text-lg leading-relaxed text-ink">{YOURS.items[3].b}</p>
              </div>
            </div>
          </Bento>
          <p className="mx-auto mt-14 max-w-[24ch] text-center font-display text-[length:clamp(1.6rem,3.2vw,2.5rem)] font-extrabold leading-tight tracking-[-0.04em] text-midnight">
            {YOURS.approve}
          </p>
        </div>
      </section>

      {/* ---------- Close ---------- */}
      <section id="close" className="bg-paper pb-16 md:pb-24">
        <div className={BWRAP}>
          <div className="gc-zoom-arrive rounded-[2rem] bg-gold-soft px-7 py-16 text-center text-midnight md:px-12 md:py-24">
            <h2 className="mx-auto max-w-[14ch] text-[length:clamp(2.5rem,6.5vw,5rem)] leading-[1.02] text-midnight">{CLOSE.heading}</h2>
            <p className="mx-auto mt-6 max-w-[38ch] text-lg leading-relaxed text-midnight/85 md:text-xl">{CLOSE.sub}</p>
            <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8">
              <PillLink to={APPLY} className={`whitespace-nowrap px-6 sm:px-8 ${ON_GOLD_BUTTON}`}>
                {CLOSE.cta}
              </PillLink>
              <a
                href={CLOSE.whatsapp.href}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-11 items-center border-b-2 border-midnight font-semibold text-midnight no-underline hover:border-white"
              >
                {CLOSE.whatsapp.label}
              </a>
            </div>
          </div>
          <p className="mx-auto mt-8 max-w-[70ch] text-center text-sm leading-relaxed text-muted">{CLOSE.note}</p>
        </div>
      </section>

      {/* Sticky mobile CTA. */}
      <div className="sticky bottom-0 z-40 border-t border-cream/10 bg-midnight/95 p-3 md:hidden">
        <PillLink to={APPLY} size="sm" className="w-full">
          {HERO.cta}
        </PillLink>
      </div>

      <Footer />
    </>
  );
}
