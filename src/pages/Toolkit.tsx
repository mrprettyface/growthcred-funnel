import { useEffect, useId, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn, DarkBackdrop, PillLink } from "../components/ui";
import { Footer, Header, WhatsAppFloat } from "../components/Layout";
import { Bento, HeroPhotoTile, ON_GOLD_BUTTON, Tile } from "../components/bento";
import { PrivateAiScene } from "../components/PrivateAiScenes";
import { Reveal } from "../components/Reveal";
import { BrandIcon } from "../components/BrandIcons";
import { captureLead, captureMagnetSignup } from "../lib/supabase";
import { track } from "../lib/analytics";
import { whatsappUrl } from "../lib/contact";
import { PHOTOS } from "../lib/privateAi";
import { trackToolkit, startToolkitHeatmap, setTrackState, setTrackIndustry } from "../lib/toolkitTrack";
import { loadAccess, saveAccess, clearAccess, TOOLKIT_SLUG, type ToolkitAccess } from "../lib/toolkitAccess";
import {
  TOOLKIT,
  GROUPS,
  RESOURCES,
  INDUSTRIES,
  PAINS,
  FIRST_WEEK,
  TOOLKIT_FAQ,
  ZIP_FILE,
  resourceById,
  type Resource,
  type IndustryKey,
  type FileRef,
} from "../lib/toolkit";

/**
 * /toolkit — the 10 Hours Back System, GrowthCred's free AI kit.
 *
 * Two states on one route. Locked: a single short form (first name, email, a
 * ticked yes to one email a day). Unlocked: the whole kit, laid out so nobody
 * has to work out where to begin. The page picks for them: say what is eating
 * your week and what you do, and it hands you one file and a seven-day route.
 *
 * Look and motion (Phila, 9 Dec 2026): the same as /private-ai. Site header and
 * footer, a gold bento hero, dark bands on DarkBackdrop, the stick-figure
 * scenes from /scenes/private-ai.js (they idle, play once in view and again on
 * click; with reduced motion each is one still frame), Reveal groups, cc-card
 * hovers, Punch lines and the Johannesburg photo close. Every effect is the
 * shared fail-open CSS, so nothing on this page waits on an animation.
 *
 * Prerendered in the locked state (the server has no localStorage), and noindex:
 * this is the inside of a funnel, not a search page.
 */

const INDUSTRY_KEY = "gc_toolkit_industry";

const WRAP = "mx-auto w-[min(1120px,calc(100%-2.5rem))]";
const BWRAP = "mx-auto w-[min(1240px,calc(100%-1.5rem))]";
const H2 = "text-[length:clamp(2.25rem,5.5vw,4.25rem)]";

const field =
  "w-full rounded-xl border border-midnight/15 bg-white px-4 py-3.5 text-lg text-midnight placeholder:text-faint outline-none transition focus:border-gold";

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

/** A drawing for each shelf of the kit, from the /private-ai set. */
const GROUP_SCENE = {
  start: "seed",
  engines: "embed",
  kits: "knows",
  safe: "stays",
} as const;

/** The gold pill from /private-ai, for in-page anchors and tracked links. */
const PILL =
  "cc-shine gc-press gc-magnet group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-gold px-8 font-body text-base font-semibold text-midnight no-underline shadow-[0_10px_40px_-10px_rgba(200,160,74,0.7)] hover:bg-gold-soft";

function PillArrow({ children = <>&#8599;</> }: { children?: ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="grid h-7 w-7 place-items-center rounded-full bg-midnight text-sm text-gold transition-transform duration-200 group-hover:scale-110"
    >
      {children}
    </span>
  );
}

function Label({ children, dark = false, onGold = false }: { children: ReactNode; dark?: boolean; onGold?: boolean }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.22em]",
        dark ? "text-cream/55" : onGold ? "text-midnight/70" : "text-muted",
      )}
    >
      <span aria-hidden="true" className={cn("h-px w-8", onGold ? "bg-midnight/40" : "bg-gold")} />
      {children}
    </p>
  );
}

function Punch({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p
      className={cn(
        "mx-auto mt-16 max-w-[30ch] text-center font-display text-[length:clamp(1.75rem,3.6vw,2.75rem)] font-extrabold leading-tight tracking-[-0.04em]",
        dark ? "text-cream" : "text-midnight",
      )}
    >
      {children}
    </p>
  );
}

/** What this is, and a way out for a shared device. */
function PartnerStrip({ onLeave }: { onLeave?: () => void }) {
  return (
    <div data-hm="topbar" className={`${BWRAP} flex items-center justify-between gap-4 pt-5`}>
      <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-muted">
        GrowthCred &middot; {TOOLKIT.name}
      </span>
      {onLeave ? (
        <button
          type="button"
          onClick={onLeave}
          className="min-h-11 font-mono text-[12px] uppercase tracking-[0.16em] text-muted underline-offset-4 hover:text-gold hover:underline"
        >
          Not you?
        </button>
      ) : null}
    </div>
  );
}

/** The kit's own promise line, then the site footer. */
function PageEnd() {
  return (
    <>
      <div data-hm="v-footer" className={`${WRAP} pt-14 font-mono text-[12px] uppercase leading-relaxed tracking-[0.12em] text-muted`}>
        <p>{TOOLKIT.promiseLine}</p>
      </div>
      <Footer />
    </>
  );
}

function FileButtons({ files, compact = false, label, id, dark = false }: { files: FileRef[]; compact?: boolean; label: string; id: string; dark?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2">
      {files.map((f) => (
        <a
          key={f.href}
          href={f.href}
          download
          data-track={`download:${id}:${f.kind}`}
          onClick={() => {
            track("toolkit_download", { file: f.href, kind: f.kind });
            trackToolkit({ event: "download", target: id, detail: f.kind });
          }}
          aria-label={`Download ${label} as ${f.kind.toUpperCase()}`}
          className={cn(
            "gc-press group inline-flex items-center gap-2 rounded-full no-underline transition hover:-translate-y-0.5",
            f.kind === "pdf"
              ? dark
                ? "bg-gold text-midnight hover:bg-gold-soft"
                : "bg-midnight text-cream hover:bg-midnight-soft"
              : "border border-midnight/15 bg-white text-midnight hover:border-gold",
            compact ? "min-h-11 px-4 text-[13px]" : "min-h-11 px-5 text-sm",
            "font-body font-semibold",
          )}
        >
          <span className={cn("font-mono text-[12px] uppercase tracking-[0.12em]", f.kind === "pdf" && dark ? "text-midnight/70" : "text-gold")}>
            {f.kind}
          </span>
          {f.cta}
          <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-y-0.5">&darr;</span>
        </a>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Locked                                                              */
/* ------------------------------------------------------------------ */

function Gate({ onUnlock }: { onUnlock: (a: ToolkitAccess) => void }) {
  const uid = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [touched, setTouched] = useState(false);

  const ready = name.trim().length > 0 && emailOk(email) && consent;

  async function submit(e: FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!ready || state !== "idle") return;
    setState("sending");
    const row = {
      magnet: TOOLKIT_SLUG,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      whatsapp: "",
      company: null,
      consent: true,
      source: "toolkit_jcci",
    };
    /* Both writes, in parallel. Neither failure keeps them out: someone who
       gave us their details and ticked the box gets the kit, every time. The
       `leads` row is the belt to magnet_signups' braces. */
    const [signup] = await Promise.all([
      captureMagnetSignup(row),
      captureLead({ email: row.email, source: "toolkit_jcci" }),
    ]);
    track("toolkit_unlock", { saved: signup.ok });
    trackToolkit({ event: "unlock", target: signup.ok ? "saved" : "not_saved" });
    if (!signup.ok) console.error("[toolkit] signup not saved:", signup.error);
    const access = { name: row.name, email: row.email, at: new Date().toISOString() };
    saveAccess(access);
    setState("done");
    /* A beat to see the door open, then in. Instant under reduced motion. */
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => onUnlock(access), reduce ? 0 : 520);
  }

  const counts = useMemo(
    () => ({ total: RESOURCES.length, files: RESOURCES.reduce((n, r) => n + r.files.length, 0) }),
    [],
  );

  return (
    <>
      <Header cta={{ to: "/call", label: "Book a Scoping Call" }} tone="light" />
      <div aria-hidden="true" className="gc-scroll-progress" />

      {/* ---------- Hero: the offer and the form ---------- */}
      <section id="gate-top" className="relative isolate scroll-mt-20 overflow-hidden bg-paper text-midnight">
        <PartnerStrip />
        <div className={`${BWRAP} pb-12 pt-4 md:pb-16 md:pt-5`}>
          <Bento>
            <Tile tone="gold" className="gc-hero-settle flex flex-col justify-between lg:col-span-7 lg:px-12 lg:py-12">
              <div data-hm="gate-hero">
                <Label onGold>Free AI toolkit for business owners</Label>
                <h1 className="mt-5 max-w-[19ch] text-[length:clamp(2.3rem,4.6vw,4rem)] leading-[1.15] tracking-[-0.045em] text-midnight">
                  {TOOLKIT.headlineLead}{" "}
                  <span className="inline rounded-[0.5rem] bg-white px-[0.18em] py-[0.03em] [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">
                    {TOOLKIT.headlineMark}
                  </span>
                </h1>
                <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-midnight/85 md:text-xl">{TOOLKIT.sub}</p>
                <figure className="mt-7 overflow-hidden rounded-[1.5rem] border border-midnight/15 bg-midnight">
                  <picture>
                    <source
                      type="image/webp"
                      srcSet="/images/the-outcome-640.webp 640w, /images/the-outcome-1200.webp 1200w"
                      sizes="(min-width: 1024px) 52vw, 94vw"
                    />
                    <img
                      src="/images/the-outcome.jpg"
                      alt="A business owner working at a clear desk with a laptop and notebook"
                      width={1200}
                      height={896}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      className="aspect-[16/8] w-full object-cover"
                    />
                  </picture>
                </figure>
              </div>
              <dl data-hm="gate-stats" className="mt-7 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-midnight/15 bg-midnight/15">
                {[
                  [String(counts.total), "playbooks & tools"],
                  [String(counts.files), "PDF, Word & Excel"],
                  ["R0", "to open it today"],
                ].map(([n, l]) => (
                  <div key={l} className="bg-gold-soft px-3 py-4 md:px-5">
                    <dt className="sr-only">{l}</dt>
                    <dd className="font-display text-3xl font-extrabold tracking-[-0.04em] text-midnight md:text-4xl">{n}</dd>
                    <dd className="mt-1 font-mono text-[12px] uppercase tracking-[0.12em] text-midnight/70">{l}</dd>
                  </div>
                ))}
              </dl>
            </Tile>

            <Tile tone="white" className="gc-hero-frame lg:col-span-5">
              <form onSubmit={submit} noValidate data-hm="gate-form" className="text-left">
                <PrivateAiScene name="key" size="card" className="mb-5 w-full" />
                <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-gold">Two fields. Then it&rsquo;s yours.</p>
                <h2 className="mt-2 text-2xl md:text-3xl">Open the toolkit</h2>
                <p className="mt-2 text-muted">Everything opens on the next screen. No waiting for an email.</p>

                <label htmlFor={`${uid}-name`} className="mt-6 block text-sm font-semibold text-midnight">
                  First name
                </label>
                <input
                  id={`${uid}-name`}
                  className={cn(field, "mt-2")}
                  autoComplete="given-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your first name"
                />
                {touched && !name.trim() ? <p className="mt-1.5 text-sm text-red-700">Your first name, so we know who it&rsquo;s for.</p> : null}

                <label htmlFor={`${uid}-email`} className="mt-5 block text-sm font-semibold text-midnight">
                  Email
                </label>
                <input
                  id={`${uid}-email`}
                  className={cn(field, "mt-2")}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@yourbusiness.co.za"
                />
                {touched && !emailOk(email) ? <p className="mt-1.5 text-sm text-red-700">That email doesn&rsquo;t look right yet.</p> : null}

                <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-xl border border-midnight/10 bg-paper p-4 text-[15px] leading-snug text-ink">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-[#c8a04a]"
                  />
                  <span>
                    Yes, send me <strong className="text-midnight">one short email a day</strong> from Phila at GrowthCred: one
                    AI idea I can use in my business that day. I can unsubscribe with one click, any time.
                  </span>
                </label>
                {touched && !consent ? (
                  <p className="mt-1.5 text-sm text-red-700">Tick the box to open the kit. That daily email is the deal.</p>
                ) : null}

                <button type="submit" disabled={state !== "idle"} data-track="unlock-button" className={cn(PILL, "mt-6 w-full disabled:opacity-60")}>
                  {state === "done" ? "Unlocked. Opening your kit…" : state === "sending" ? "Opening…" : "Open my toolkit"}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid h-7 w-7 place-items-center rounded-full bg-midnight text-sm text-gold transition-transform duration-300 group-hover:translate-x-0.5",
                      state === "done" && "rotate-[360deg] scale-110",
                    )}
                  >
                    {state === "done" ? <>&#10003;</> : <>&#8599;</>}
                  </span>
                </button>
                <p className="mt-4 text-center text-[13px] text-muted">
                  We keep your details private. See our <Link to="/privacy" className="text-midnight underline">privacy policy</Link>.
                </p>
                <p className="mt-3 border-t border-midnight/10 pt-3 text-center text-sm text-ink">
                  Want us to build your systems instead?{" "}
                  <Link to="/call" className="font-semibold text-midnight underline decoration-gold underline-offset-4 hover:text-gold">
                    Book a Scoping Call
                  </Link>
                  .
                </p>
              </form>
            </Tile>
          </Bento>
        </div>
      </section>

      {/* ---------- What's behind the door ---------- */}
      <section data-hm="gate-door" data-tone="dark" className="relative isolate bg-midnight py-20 text-cream md:py-32">
        <DarkBackdrop />
        <div className={WRAP}>
          <div className="max-w-[60ch]">
            <Label dark>{TOOLKIT.name}</Label>
            <h2 className={`mt-5 ${H2} text-cream`}>What&rsquo;s behind the door</h2>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-cream/75">{TOOLKIT.doorSub}</p>
          </div>
          <Reveal className="mt-12 grid gap-5 sm:grid-cols-2">
            {GROUPS.map((g, gi) => (
              <article key={g.key} className="cc-card flex flex-col rounded-3xl border border-cream/10 bg-midnight-soft/80 p-7 md:p-8">
                <PrivateAiScene name={GROUP_SCENE[g.key]} size="card" className="mb-5 w-full" />
                <span className="font-mono text-sm text-gold">{String(gi + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-2xl text-cream">{g.title}</h3>
                <p className="mt-3 leading-relaxed text-cream/70">{g.line}</p>
              </article>
            ))}
          </Reveal>
          <Punch dark>{TOOLKIT.doorPunch}</Punch>
          <div className="mt-10 text-center">
            <PillLink to="#gate-top" className="whitespace-nowrap px-5 sm:px-8">
              Open my toolkit
            </PillLink>
          </div>
        </div>
      </section>

      <PageEnd />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Unlocked                                                            */
/* ------------------------------------------------------------------ */

function Chip({ active, onClick, children, track: t }: { active: boolean; onClick: () => void; children: ReactNode; track?: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      data-track={t}
      onClick={onClick}
      className={cn(
        "gc-press min-h-11 rounded-full border px-4 text-left text-[15px] font-semibold transition duration-200",
        active ? "border-gold bg-gold text-midnight" : "border-midnight/15 bg-white text-midnight hover:border-midnight/40",
      )}
    >
      {children}
    </button>
  );
}

const TABS = [
  ["where", "Where it fits"],
  ["how", "How to use it"],
  ["win", "What you get"],
  ["ideas", "Ideas to try"],
  ["industry", "In your business"],
] as const;
type TabKey = (typeof TABS)[number][0];

function ResourceCard({ r, industry, open, onToggle }: { r: Resource; industry: IndustryKey | null; open: boolean; onToggle: () => void }) {
  const [tab, setTab] = useState<TabKey>("how");
  const ind = industry ? INDUSTRIES.find((i) => i.key === industry) : null;
  return (
    <article
      id={`r-${r.id}`}
      className={cn(
        "min-w-0 scroll-mt-28 rounded-3xl border bg-white transition",
        open ? "border-gold shadow-[0_30px_80px_-40px_rgba(26,26,36,0.45)]" : "cc-card border-midnight/10 hover:border-gold/50",
      )}
    >
      <div className="p-6 md:p-8">
        <div className="flex items-start gap-4 md:gap-5">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-midnight font-mono text-sm text-gold">{r.num}</span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[12px] uppercase tracking-[0.14em] text-muted">
              <span>{r.type}</span>
              <span aria-hidden="true">&middot;</span>
              <span>{r.time}</span>
            </div>
            <h3 className="mt-1.5 text-2xl leading-tight text-midnight md:text-[1.75rem]">{r.title}</h3>
            <p className="mt-2 leading-relaxed text-ink">{r.promise}</p>
            {ind ? (
              <p className="mt-3 rounded-xl border-l-2 border-gold bg-gold/[0.07] px-3 py-2 text-[15px] text-midnight">
                <span className="font-semibold">For {ind.label.toLowerCase()}: </span>
                {r.byIndustry[ind.key]}
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <FileButtons files={r.files} compact label={r.title} id={r.id} />
          <button
            type="button"
            onClick={() => {
              if (!open) trackToolkit({ event: "guide_open", target: r.id });
              onToggle();
            }}
            data-track={`guide:${r.id}`}
            aria-expanded={open}
            aria-controls={`r-${r.id}-guide`}
            className={cn(
              "gc-press inline-flex min-h-11 items-center gap-2 rounded-full border px-4 font-body text-sm font-semibold transition",
              open ? "border-midnight/15 text-midnight hover:border-midnight" : "border-gold bg-gold/10 text-midnight hover:bg-gold/20",
            )}
          >
            {open ? "Hide the guide" : "Show me how to use it"}
            <span aria-hidden="true" className={cn("transition-transform", open && "rotate-180")}>&#8964;</span>
          </button>
        </div>
      </div>

      {open ? (
        <div id={`r-${r.id}-guide`} className="gc-step-in rounded-b-3xl border-t border-midnight/10 bg-paper px-6 pb-7 pt-5 md:px-8">
          <div role="tablist" aria-label={`${r.title} guide`} className="-mx-1 flex gap-1 overflow-x-auto pb-1">
            {TABS.map(([k, label]) => (
              <button
                key={k}
                role="tab"
                type="button"
                aria-selected={tab === k}
                data-track={`tab:${r.id}:${k}`}
                onClick={() => {
                  setTab(k);
                  trackToolkit({ event: "tab", target: r.id, detail: k });
                }}
                className={cn(
                  "min-h-11 shrink-0 rounded-full px-4 text-[13px] font-semibold transition",
                  tab === k ? "bg-midnight text-cream" : "text-ink hover:bg-midnight/5",
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <div role="tabpanel" key={tab} className="gc-step-in mt-4 text-[16px] leading-relaxed text-ink">
            {tab === "where" ? (
              <>
                <p>{r.where}</p>
                <p className="mt-3 rounded-xl border-l-2 border-gold bg-white px-4 py-3 text-midnight">
                  <span className="font-semibold">Reach for it when: </span>
                  {r.trigger}
                </p>
              </>
            ) : null}
            {tab === "how" ? (
              <ol className="grid gap-3">
                {r.how.map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-gold/50 font-mono text-[12px] text-midnight">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            ) : null}
            {tab === "win" ? (
              <>
                <p>{r.win}</p>
                {r.inside.length ? (
                  <>
                    <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.16em] text-muted">Inside the file</p>
                    <ul className="mt-2 grid gap-1.5">
                      {r.inside.map((x) => (
                        <li key={x} className="flex gap-2">
                          <span aria-hidden="true" className="text-gold">&#8599;</span>
                          {x}
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
              </>
            ) : null}
            {tab === "ideas" ? (
              <ul className="grid gap-3">
                {r.ideas.map((x) => (
                  <li key={x} className="rounded-xl bg-white px-4 py-3">
                    <span aria-hidden="true" className="mr-2 text-gold">&#9670;</span>
                    {x}
                  </li>
                ))}
              </ul>
            ) : null}
            {tab === "industry" ? (
              ind ? (
                <div className="rounded-xl bg-white px-4 py-4">
                  <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-gold">{ind.label}</p>
                  <p className="mt-2 text-midnight">{r.byIndustry[ind.key]}</p>
                </div>
              ) : (
                <div className="grid gap-2">
                  <p className="text-muted">Pick your industry at the top and this tab speaks to your business. Here&rsquo;s all of them:</p>
                  {INDUSTRIES.map((i) => (
                    <p key={i.key} className="rounded-xl bg-white px-4 py-3">
                      <span className="font-semibold text-midnight">{i.label}: </span>
                      {r.byIndustry[i.key]}
                    </p>
                  ))}
                </div>
              )
            ) : null}
          </div>
        </div>
      ) : null}
    </article>
  );
}

const SECTIONS = [
  ["start", "Start here"],
  ["route", "10-day route"],
  ["kit", "The kit"],
  ["help", "Help"],
] as const;

/** Sticky pills under the site header: where you are, and a jump anywhere in one tap. */
function SectionNav() {
  const [active, setActive] = useState<string>("start");
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const els = SECTIONS.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const start = document.getElementById("start");
    const onScroll = () => setShown(start ? start.getBoundingClientRect().top < 160 : false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return (
    <nav
      aria-label="Toolkit sections"
      data-hm="v-nav"
      className={cn(
        "fixed inset-x-0 top-[4.75rem] z-40 flex justify-center px-3 transition duration-300",
        shown ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-4 opacity-0",
      )}
    >
      <div className="flex max-w-full gap-1 overflow-x-auto rounded-full border border-midnight/10 bg-white p-1 shadow-[0_14px_40px_-20px_rgba(26,26,36,0.45)]">
        {SECTIONS.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            data-track={`nav:${id}`}
            onClick={() => trackToolkit({ event: "nav", target: id })}
            className={cn(
              "gc-press shrink-0 rounded-full px-4 py-2.5 text-[13px] font-semibold no-underline transition-colors duration-200",
              active === id ? "bg-midnight text-cream" : "text-ink hover:bg-midnight/5",
            )}
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}

function Vault({ access, onLeave }: { access: ToolkitAccess; onLeave: () => void }) {
  const first = access.name.split(" ")[0] || "friend";
  const [industry, setIndustry] = useState<IndustryKey | null>(null);
  const [pain, setPain] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(INDUSTRY_KEY) as IndustryKey | null;
      if (saved && INDUSTRIES.some((i) => i.key === saved)) {
        setIndustry(saved);
        setTrackIndustry(saved);
      }
    } catch {
      /* fine */
    }
    track("toolkit_view", {});
  }, []);

  function pickIndustry(k: IndustryKey) {
    const next = industry === k ? null : k;
    setIndustry(next);
    setTrackIndustry(next);
    if (next) trackToolkit({ event: "industry", target: next });
    try {
      if (next) window.localStorage.setItem(INDUSTRY_KEY, next);
      else window.localStorage.removeItem(INDUSTRY_KEY);
    } catch {
      /* fine */
    }
  }

  function jumpTo(id: string, from = "") {
    if (from) trackToolkit({ event: from, target: id });
    setOpenId(id);
    requestAnimationFrame(() => document.getElementById(`r-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  const chosenPain = PAINS.find((p) => p.key === pain) ?? null;
  const pick = chosenPain ? resourceById(chosenPain.start) : null;
  const ind = industry ? INDUSTRIES.find((i) => i.key === industry) : null;

  return (
    <>
      <Header cta={{ to: "/call", label: "Book a Scoping Call" }} tone="light" />
      <div aria-hidden="true" className="gc-scroll-progress" />
      <SectionNav />

      {/* ---------- Welcome ---------- */}
      <section className="relative isolate overflow-hidden bg-paper text-midnight">
        <PartnerStrip onLeave={onLeave} />
        <div className={`${BWRAP} pb-12 pt-4 md:pb-16 md:pt-5`}>
          <Bento>
            <Tile tone="gold" className="gc-hero-settle flex flex-col justify-between lg:col-span-7 lg:px-12 lg:py-12">
              <div data-hm="v-welcome">
                <Label onGold>You&rsquo;re in</Label>
                <h1 className="mt-5 max-w-[16ch] text-[length:clamp(2.3rem,4.8vw,4.25rem)] leading-[1.15] tracking-[-0.045em] text-midnight">
                  Welcome, {first}.{" "}
                  <span className="inline rounded-[0.5rem] bg-white px-[0.18em] py-[0.03em] [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">
                    {TOOLKIT.welcomeTail}
                  </span>
                </h1>
                <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-midnight/85 md:text-xl">{TOOLKIT.welcomeSub}</p>
                <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
                  <a href="#start" data-track="where-to-start" className={cn(PILL, "w-full whitespace-nowrap px-5 sm:w-auto sm:px-8", ON_GOLD_BUTTON)}>
                    Tell me where to start
                    <PillArrow>&darr;</PillArrow>
                  </a>
                  {ZIP_FILE ? (
                    <a
                      href={ZIP_FILE.href}
                      download
                      data-track="download:all:zip"
                      onClick={() => {
                        track("toolkit_download", { file: ZIP_FILE!.href, kind: "zip" });
                        trackToolkit({ event: "download", target: "all", detail: "zip" });
                      }}
                      className="inline-flex min-h-11 items-center gap-2 self-start border-b-2 border-midnight font-semibold text-midnight no-underline hover:border-white sm:self-auto"
                    >
                      Download everything <span className="font-mono text-[12px] text-midnight/70">.zip &middot; {ZIP_FILE.size}</span>
                    </a>
                  ) : null}
                </div>
              </div>
              <p className="mt-8 border-t border-midnight/15 pt-5 font-mono text-[12px] uppercase tracking-[0.16em] text-midnight/70">
                Bookmark this page. It remembers you on this device.
              </p>
            </Tile>

            <HeroPhotoTile
              photo={{
                src: "/images/stories/operators-intensive-session.jpg",
                webp: "/images/stories/operators-intensive-session.webp",
                alt: "Phila Ngwenya facilitating a GrowthCred working session at WeWork Rosebank",
                width: 1200,
                height: 900,
                stickers: ["12 playbooks", "Your kit"],
              }}
            />
          </Bento>
        </div>
      </section>

      {/* ---------- Start here ---------- */}
      <section id="start" data-hm="v-start" className="scroll-mt-28 bg-paper py-20 md:py-32">
        <div className={WRAP}>
          <div className="max-w-[64ch]">
            <Label>Start here &middot; 60 seconds</Label>
            <h2 className={`mt-5 ${H2}`}>Two taps. I&rsquo;ll tell you which file to open first.</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink">
              You don&rsquo;t need all of it today. You need the one that pays you back this week. Answer two questions and the page does the thinking.
            </p>
          </div>

          <Bento className="mt-12">
            <Tile tone="white" className="lg:col-span-6">
              <PrivateAiScene name="messy" size="inline" className="mb-6 w-full max-w-[360px]" />
              <p className="font-display text-xl font-extrabold tracking-[-0.02em] text-midnight">
                <span className="mr-2 font-mono text-sm text-gold">01</span>What&rsquo;s eating your week most?
              </p>
              <div className="mt-5 flex flex-col gap-2">
                {PAINS.map((p) => (
                  <Chip
                    key={p.key}
                    track={`pain:${p.key}`}
                    active={pain === p.key}
                    onClick={() => {
                      if (pain !== p.key) trackToolkit({ event: "pain", target: p.key, detail: p.start });
                      setPain(pain === p.key ? null : p.key);
                    }}
                  >
                    {p.label}
                  </Chip>
                ))}
              </div>
            </Tile>
            <Tile tone="white" className="lg:col-span-6">
              <PrivateAiScene name="owner" size="inline" className="mb-6 w-full max-w-[360px]" />
              <p className="font-display text-xl font-extrabold tracking-[-0.02em] text-midnight">
                <span className="mr-2 font-mono text-sm text-gold">02</span>What kind of business is it?
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {INDUSTRIES.map((i) => (
                  <Chip key={i.key} track={`industry:${i.key}`} active={industry === i.key} onClick={() => pickIndustry(i.key)}>
                    {i.label}
                  </Chip>
                ))}
              </div>
              <p className="mt-5 text-sm text-muted">Every guide below switches to examples from your world once you pick.</p>
            </Tile>
          </Bento>

          <div aria-live="polite" className="mt-4">
            {pick && chosenPain ? (
              <div
                key={`${pick.id}-${industry ?? ""}`}
                data-hm="v-pick"
                className="gc-step-in relative isolate grid gap-8 overflow-hidden rounded-[2rem] bg-midnight p-7 text-cream md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:p-10"
              >
                <div aria-hidden="true" className="cc-glow pointer-events-none absolute -right-40 -top-40 -z-10 h-[30rem] w-[30rem]" />
                <div className="grid gap-6 md:grid-cols-[180px_minmax(0,1fr)] md:items-center">
                  <PrivateAiScene name="bulb" size="inline" className="w-full max-w-[220px]" />
                  <div>
                    <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-gold">Your starting file</p>
                    <h3 className="mt-2 text-2xl text-cream md:text-3xl">
                      {pick.num} &middot; {pick.title}
                    </h3>
                    <p className="mt-3 max-w-2xl leading-relaxed text-cream/75">{chosenPain.why}</p>
                    {ind ? <p className="mt-3 max-w-2xl border-l-2 border-gold pl-3 text-cream/90">{pick.byIndustry[ind.key]}</p> : null}
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <button type="button" onClick={() => jumpTo(pick.id, "pick_open")} className={cn(PILL, "min-h-12 px-6 text-sm")}>
                    Open its guide <PillArrow>&darr;</PillArrow>
                  </button>
                  <FileButtons files={pick.files.filter((f) => f.kind === "pdf").slice(0, 1)} label={pick.title} id={pick.id} dark />
                </div>
              </div>
            ) : (
              <div className="rounded-[2rem] border-2 border-dashed border-midnight/25 px-6 py-10 text-center text-muted">
                Pick what&rsquo;s eating your week and your starting file appears here.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ---------- The route ---------- */}
      <section id="route" data-hm="v-route" data-tone="dark" className="relative isolate scroll-mt-28 bg-midnight py-20 text-cream md:py-32">
        <DarkBackdrop />
        <div className={WRAP}>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-[56ch]">
              <Label dark>The route &middot; from the Quick Start</Label>
              <h2 className={`mt-5 ${H2} text-cream`}>
                Ten days. <span className="cc-gold-text">Thirty minutes a day.</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-cream/75">
                One small job a day, in the order that pays back fastest. Do Day 0 tonight. Then watch Day 4: it’s the day AI starts to sound like you. Tap any day to open the file it uses.
              </p>
            </div>
            <PrivateAiScene name="seed" size="inline" className="w-full max-w-[340px] shrink-0" />
          </div>
          <Reveal className="mt-12">
            <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {FIRST_WEEK.map((d) => {
                const r = resourceById(d.resource);
                return (
                  <li key={d.day} className="cc-card flex flex-col rounded-3xl border border-cream/10 bg-midnight-soft/80 p-6">
                    <span className="font-mono text-[12px] uppercase tracking-[0.16em] text-gold">{d.day}</span>
                    <p className="mt-3 font-display text-xl font-extrabold leading-snug tracking-[-0.02em] text-cream">{d.task}</p>
                    <p className="mt-2 flex-1 text-[15px] leading-relaxed text-cream/70">{d.detail}</p>
                    {r ? (
                      <button
                        type="button"
                        data-track={`route:${d.day}`}
                        onClick={() => {
                          trackToolkit({ event: "route_day", target: d.day, detail: r.id });
                          jumpTo(r.id);
                        }}
                        className="mt-4 min-h-11 self-start text-left font-mono text-[12px] uppercase tracking-[0.14em] text-cream underline decoration-gold decoration-2 underline-offset-4 hover:text-gold"
                      >
                        Uses {r.num} &middot; {r.short} &rarr;
                      </button>
                    ) : null}
                  </li>
                );
              })}
            </ol>
          </Reveal>
          <Punch dark>Day 0 takes ten minutes. Do it tonight.</Punch>
        </div>
      </section>

      {/* ---------- The whole kit ---------- */}
      <section id="kit" className="scroll-mt-28 bg-paper py-20 md:py-32">
        <div className={WRAP}>
          <div className="max-w-[64ch]">
            <Label>The whole kit</Label>
            <h2 className={`mt-5 ${H2}`}>Every file, and exactly how to use it.</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink">
              Each one has a guide under it: where it fits, the steps, what you get, ideas to try
              {ind ? <>, and how a <strong>{ind.label.toLowerCase()}</strong> business uses it</> : <>, and how it plays out in your industry</>}.
              PDFs to read. Word and Excel files to make your own.
            </p>
            <p className="mt-4 border-l-2 border-gold pl-4 text-lg leading-relaxed text-midnight">{TOOLKIT.kitLoop}</p>
          </div>

          {GROUPS.map((g, gi) => {
            const items = RESOURCES.filter((r) => r.group === g.key);
            if (!items.length) return null;
            return (
              <div key={g.key} data-hm={`v-kit-${g.key}`} className="mt-16 md:mt-20">
                <div className="grid items-center gap-6 border-b border-midnight/10 pb-6 md:grid-cols-[minmax(0,1fr)_260px]">
                  <div>
                    <span className="font-mono text-sm text-gold">{String(gi + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2 text-3xl text-midnight md:text-4xl">{g.title}</h3>
                    <p className="mt-2 max-w-2xl leading-relaxed text-ink">{g.line}</p>
                    <span className="mt-3 inline-block font-mono text-[12px] uppercase tracking-[0.16em] text-muted">
                      {items.length} {items.length === 1 ? "file" : "files"}
                    </span>
                  </div>
                  <PrivateAiScene name={GROUP_SCENE[g.key]} size="inline" className="hidden w-full md:block" />
                </div>
                <Reveal className="mt-6 grid grid-cols-1 gap-4">
                  {items.map((r) => (
                    <ResourceCard
                      key={r.id}
                      r={r}
                      industry={industry}
                      open={openId === r.id}
                      onToggle={() => setOpenId(openId === r.id ? null : r.id)}
                    />
                  ))}
                </Reveal>
              </div>
            );
          })}
          <Punch>PDF to read. Word and Excel to make it yours.</Punch>
        </div>
      </section>

      {/* ---------- Questions ---------- */}
      <section data-hm="v-faq" className="bg-white py-20 md:py-28">
        <div className={WRAP}>
          <div className="mx-auto mb-12 max-w-[40ch] text-center">
            <Label>Questions</Label>
            <h2 className="mt-5 text-[length:clamp(2.25rem,5vw,3.75rem)]">Quick answers</h2>
          </div>
          <div className="mx-auto max-w-[760px] divide-y divide-midnight/10 border-y border-midnight/10">
            {TOOLKIT_FAQ.map((f) => (
              <details
                key={f.q}
                className="group py-2"
                onToggle={(e) => {
                  if ((e.currentTarget as HTMLDetailsElement).open) trackToolkit({ event: "faq", target: f.q });
                }}
              >
                <summary className="gc-press flex cursor-pointer list-none items-center justify-between gap-4 py-3 font-display text-lg font-bold tracking-[-0.02em] text-midnight transition-colors hover:text-gold">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-midnight/15 text-gold transition-transform duration-200 group-hover:border-gold group-open:rotate-45 group-open:bg-midnight group-open:text-gold-soft"
                  >
                    +
                  </span>
                </summary>
                <p className="gc-faq-body max-w-[62ch] pb-4 leading-relaxed text-ink">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Help and the next step, over the city ---------- */}
      <section id="help" data-hm="v-help" data-tone="dark" className="relative isolate scroll-mt-28 overflow-hidden bg-midnight py-24 text-cream md:py-36">
        <picture className="absolute inset-0 -z-20">
          <source type="image/webp" srcSet={PHOTOS.joburg.webp} />
          <img
            src={PHOTOS.joburg.src}
            alt={PHOTOS.joburg.alt}
            width={PHOTOS.joburg.width}
            height={PHOTOS.joburg.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </picture>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-midnight/80" />
        <div className={WRAP}>
          <Bento>
            <Tile tone="nightSoft" className="flex flex-col lg:col-span-6">
              <PrivateAiScene name="audit" size="inline" className="mb-6 w-full max-w-[360px]" />
              <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-gold">Stuck on a file?</p>
              <h2 className="mt-3 text-3xl text-cream md:text-4xl">Ask me. On WhatsApp.</h2>
              <p className="mt-4 flex-1 leading-relaxed text-cream/75">
                Tell me which file and where you got stuck. The message opens with that already typed, so all you add is the question.
              </p>
              <a
                href={whatsappUrl(`Hi Phila, I'm ${first}. I'm using the 10 Hours Back System and I'm stuck on: `)}
                target="_blank"
                rel="noreferrer"
                data-track="whatsapp"
                onClick={() => {
                  track("toolkit_whatsapp", {});
                  trackToolkit({ event: "whatsapp" });
                }}
                className="gc-press mt-7 inline-flex min-h-12 items-center gap-3 self-start rounded-full border border-cream/30 px-6 font-body text-sm font-semibold text-cream no-underline hover:border-gold hover:text-gold"
              >
                <BrandIcon name="whatsapp" className="h-5 w-5" /> Message Phila
              </a>
            </Tile>
            <Tile tone="gold" className="flex flex-col lg:col-span-6">
              <PrivateAiScene name="deploy" size="inline" className="mb-6 w-full max-w-[360px]" />
              <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-midnight/70">Rather not do it yourself?</p>
              <h2 className="mt-3 text-3xl text-midnight md:text-4xl">{TOOLKIT.closeTitle}</h2>
              <p className="mt-4 flex-1 leading-relaxed text-midnight/80">{TOOLKIT.closeBody}</p>
              <Link
                to="/call"
                data-track="apply"
                onClick={() => {
                  track("toolkit_apply", {});
                  trackToolkit({ event: "apply" });
                }}
                className={cn(PILL, "mt-7 self-start whitespace-nowrap px-6", ON_GOLD_BUTTON)}
              >
                Apply to work with us <PillArrow />
              </Link>
            </Tile>
          </Bento>
        </div>
      </section>

      <PageEnd />
    </>
  );
}

export default function Toolkit() {
  /* null on the server and on first paint, so the prerendered HTML (locked)
     and the first client render match. The effect then lets a returning
     visitor straight in. */
  const [access, setAccess] = useState<ToolkitAccess | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const a = loadAccess();
    setTrackState(a ? "vault" : "gate");
    setAccess(a);
    setChecked(true);
  }, []);

  /* The heatmap listener restarts with each screen, so scroll depth is
     counted per screen and every click carries the right page state. */
  useEffect(() => {
    if (!checked) return;
    setTrackState(access ? "vault" : "gate");
    trackToolkit({ event: "view", target: access ? "vault" : "gate" });
    return startToolkitHeatmap();
  }, [checked, Boolean(access)]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (checked && !access) track("toolkit_gate_view", {});
  }, [checked, access]);

  if (access) {
    return (
      <>
        <Vault
          access={access}
          onLeave={() => {
            clearAccess();
            setAccess(null);
            window.scrollTo(0, 0);
          }}
        />
        <WhatsAppFloat />
      </>
    );
  }
  return (
    <>
      <Gate
        onUnlock={(a) => {
          setAccess(a);
          window.scrollTo(0, 0);
        }}
      />
      <WhatsAppFloat />
    </>
  );
}
