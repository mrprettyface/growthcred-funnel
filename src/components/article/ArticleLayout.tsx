import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SEARCH_PAGES, REVIEWED, type SearchPage as Page } from "../../content/searchPages";
import { AuthorBox, Byline } from "../AuthorBox";
import { Bento, HeroPhotoTile, Num, ON_GOLD_BUTTON, Tile, tileClass } from "../bento";
import { BrandIcon } from "../BrandIcons";
import { FaqMark } from "../FaqMarks";
import { PageScene } from "../PageScenes";
import { Button, Eyebrow, Faq, PillLink } from "../ui";
import { GUIDE_OFFER, requestGuide } from "../../lib/guide";
import { linkPhrase, linkPhrases } from "../PhraseLink";
import { ArticleFigure, type ArtName } from "./ArticleFigures";
import { sceneAfter } from "./articleScenes";
import { articleArt } from "./articleArt";
import { lessonsFor } from "./articleLessons";
import { pickQuickAnswer } from "../../content/geminiOverlay";

const COUNCILS = "/ai-training-for-bargaining-councils-statutory-bodies";
const BWRAP = "mx-auto w-[min(1240px,calc(100%-1.5rem))]";

/** Guide pages, plus the councils page, about and situation pages, which read as articles. */
export function isArticlePage(page: Page) {
  return page.kind === "guide" || page.kind === "about" || page.kind === "situation" || page.path === COUNCILS;
}

const labels: Record<string, string> = {
  "/workshop": "Online AI workshop",
  "/": "The Command Core",
  "/call": "Discuss an implementation project",
  "/brain": "Free AI Business Brain builder",
  "/toolkit": "The 10 Hours Back System: free AI toolkit",
  "/ai-implementation-guide": "The AI Implementation Guide: seven practical steps",
  "/contact": "Contact GrowthCred",
  "/corporate-ai-training": "Corporate AI training for teams",
  "/private-ai": "Private AI, explained",
  "/playbook": "Free AI starter workflows you can use today.",
  "/faq": "Questions business owners ask before buying AI.",
};

/** First one or two sentences already on the page. Nothing new is written here. */
function takeSentences(text: string, count: number) {
  const parts = text.match(/[^.!?]+[.!?]+/g);
  if (!parts?.length) return text.trim();
  return parts.slice(0, count).join(" ").replace(/\s+/g, " ").trim();
}

function stripLearn(item: string) {
  const stripped = item.replace(/^you learn\s+/i, "").trim();
  return stripped ? stripped.charAt(0).toUpperCase() + stripped.slice(1) : item;
}

function quickAnswerText(page: Page) {
  if (page.article?.quickAnswer) return page.article.quickAnswer;
  const picked = pickQuickAnswer(page);
  const stand = `${page.article?.pain ?? ""} ${page.article?.wayOut ?? ""}`;
  if (picked && !stand.toLowerCase().includes(picked.slice(0, 48).toLowerCase())) return picked;
  return takeSentences(page.answer || page.faq?.[0]?.a || picked, 2);
}

function wordsOf(page: Page) {
  const bits = [
    page.heading,
    page.answer ?? "",
    page.intro,
    page.article?.pain ?? "",
    page.article?.wayOut ?? "",
    page.article?.learn ?? "",
    page.article?.get ?? "",
    ...(page.article?.learnItems ?? []),
    page.article?.why ?? "",
    ...(page.article?.mentions?.map((mention) => mention.text) ?? []),
    ...page.sections.flatMap((section) => [
      section.title,
      ...section.paragraphs,
      ...(section.items ?? []),
      ...(section.points ? [...section.points.problem, ...section.points.fix] : []),
      section.line ?? "",
      section.figureCaption ?? "",
    ]),
    ...(page.faq ?? []).flatMap((item) => [item.q, item.a]),
  ];
  return bits.join(" ").split(/\s+/).filter(Boolean).length;
}

function GuideCallout({ line }: { line: string }) {
  return (
    <aside
      aria-label={GUIDE_OFFER.title}
      className="gc-bento-rise my-10 rounded-[2rem] bg-gold-soft p-7 text-midnight md:p-9"
    >
      <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-midnight/70">{GUIDE_OFFER.eyebrow}</p>
      <p className="mt-3 max-w-[60ch] text-lg font-medium leading-relaxed text-midnight">{line}</p>
      <Button
        type="button"
        variant="dark"
        onClick={requestGuide}
        className="mt-6 bg-white text-midnight shadow-[0_14px_34px_-16px_rgba(26,26,36,0.55)] hover:bg-paper"
      >
        {GUIDE_OFFER.cta}
      </Button>
    </aside>
  );
}

function useActiveSection(ids: string[]) {
  const [activeId, setActiveId] = useState(ids[0] ?? "");

  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined" || !ids.length) return;
    const targets = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -65% 0px", threshold: 0 },
    );
    for (const el of targets) observer.observe(el);
    return () => observer.disconnect();
  }, [ids.join("|")]);

  return activeId;
}

function Toc({ page, activeId }: { page: Page; activeId?: string }) {
  const items: { id: string; label: string }[] = [
    ...page.sections.map((section, i) => ({ id: `section-${i + 1}`, label: section.title })),
    ...(page.sources ? [{ id: "sources", label: "Sources" }] : []),
    ...(page.faq ? [{ id: "faq", label: "Frequently asked questions" }] : []),
  ];
  const activeIdx = Math.max(0, items.findIndex((item) => item.id === activeId));
  const fillRatio = items.length ? (activeIdx + 1) / items.length : 0;

  return (
    <nav aria-label="On this page">
      <div className="flex items-center justify-between gap-2">
        <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted">On this page</p>
        {activeId ? (
          <span className="font-mono text-[12px] tabular-nums text-gold">
            {String(activeIdx + 1).padStart(2, "0")}/{String(items.length).padStart(2, "0")}
          </span>
        ) : null}
      </div>
      <div className="relative mt-4">
        <span aria-hidden="true" className="absolute bottom-1 left-0 top-1 w-0.5 rounded-full bg-midnight/10" />
        <span
          aria-hidden="true"
          className="absolute bottom-1 left-0 top-1 w-0.5 origin-top rounded-full bg-gold transition-transform duration-300 ease-out"
          style={{ transform: `scaleY(${fillRatio.toFixed(3)})` }}
        />
        <ol className="space-y-1.5 text-sm">
          {items.map((item) => {
            const active = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active ? "location" : undefined}
                  className={`block py-1 pl-3.5 leading-snug no-underline transition-[color,transform] duration-200 ${
                    active
                      ? "translate-x-0.5 font-semibold text-midnight"
                      : "text-ink hover:translate-x-0.5 hover:text-midnight"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}

/**
 * Shared reading layout for every guide, about and situation article.
 * Uses the homepage bento language (gold hero tile, crisp figure tile, compact
 * 3-tile overview row, clean reading column with live scroll-spy TOC, dark
 * midnight closing tile, and gold+white bento "Keep going" tiles).
 */
function Lead({ text }: { text: string }) {
  const match = text.match(/^(.+?[.!?])\s+([\s\S]+)$/);
  if (!match) return <strong className="gc-article-mark font-semibold text-midnight">{text}</strong>;
  return (
    <>
      <strong className="gc-article-mark font-semibold text-midnight">{match[1]}</strong> {match[2]}
    </>
  );
}

function PointPair({ slot, label, points, step = false }: { slot: string; label: string; points: string[]; step?: boolean }) {
  return (
    <div
      data-slot={slot}
      className={`gc-bento-rise mt-6 rounded-[1.5rem] p-6 md:p-7 ${
        step ? "border border-gold/40 bg-white" : "border border-midnight/10 bg-white/80"
      }`}
    >
      <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-gold">{label}</p>
      <ol className={`mt-4 list-decimal space-y-3 pl-6 text-lg leading-relaxed text-ink ${step ? "gc-article-steps" : ""}`}>
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ol>
    </div>
  );
}

export function ArticleLayout({ page }: { page: Page }) {
  const art = articleArt(page.path);
  const hero = page.article?.hero
    ? { name: page.article.hero.name as ArtName, alt: page.article.hero.alt, caption: page.article.hero.caption }
    : art.hero;

  /* Each section's drawing, chosen once, so no scene repeats the one above it
     (the hero counts as the first unless a side photograph replaces it). */
  let prevScene: ArtName | undefined = page.heroPhoto ? undefined : hero.name;
  const drawings = page.sections.map((section, i) => {
    const fromCopy = section.figure;
    const drawing = fromCopy
      ? { name: fromCopy.name as ArtName, alt: fromCopy.alt, caption: fromCopy.caption, motion: fromCopy.motion }
      : art.inline[i] ?? art.inline[i % art.inline.length];
    if (!drawing) return drawing;
    const caption = section.figureCaption ?? drawing.caption ?? "";
    const name = sceneAfter(prevScene, drawing.name, caption);
    prevScene = name;
    return { ...drawing, name };
  });

  const sectionIds = [
    ...page.sections.map((_, i) => `section-${i + 1}`),
    ...(page.sources ? ["sources"] : []),
    ...(page.faq ? ["faq"] : []),
  ];
  const activeId = useActiveSection(sectionIds);

  const minutes = page.article?.minutes ?? Math.max(1, Math.round(wordsOf(page) / 220));
  const split = page.intro.match(/^(.+?[.!?])\s+([\s\S]+)$/);
  const pain = page.article?.pain ?? (page.answer ? page.intro : (split?.[1] ?? page.intro));
  const wayOut = page.article?.wayOut ?? page.answer ?? split?.[2] ?? "";
  const fallbackLessons = lessonsFor(page.path, [
    `You learn ${page.sections[0]?.title ?? "the problem"}.`,
    `You get ${page.sections[1]?.title ?? "a next step you can use"}.`,
  ]);
  const lessons: [string, string] = page.article?.learn && page.article?.get
    ? [page.article.learn, page.article.get]
    : fallbackLessons;
  const learnItems = page.article?.learnItems;
  const why = page.article?.why ?? "GrowthCred is a Johannesburg company. We implement AI, and we train teams. I teach AI at Melsoft Academy. I helped build an isiZulu and English speech system that was presented at Parliament.";
  const linkIntro = (text: string, tone: "light" | "gold" = "light") =>
    page.introLink && text.includes(page.introLink.phrase)
      ? linkPhrase(text, page.introLink.phrase, page.introLink.href, tone)
      : text;
  const endCta = page.close?.cta ?? {
    to: page.path.includes("automation") ? "/call" : "/workshop",
    label: page.path.includes("automation") ? "Discuss your workflow" : "Explore the workshop",
  };
  const eyebrow =
    page.kind === "guide"
      ? "The GrowthCred field guide"
      : page.kind === "about"
        ? "About GrowthCred"
        : page.kind === "situation"
          ? "Real owner situations"
          : "GrowthCred · South Africa";

  return (
    <div className="bg-paper">
      <div aria-hidden="true" className="gc-scroll-progress" />

      {/* ---------- Bento Hero: homepage gold tile + side photo or crisp hero figure tile ---------- */}
      <section className={`${BWRAP} pb-6 pt-5 md:pb-8 md:pt-8`}>
        <Bento>
          <Tile
            tone="gold"
            className={`gc-hero-settle flex flex-col justify-between lg:px-12 lg:py-12 ${
              page.heroPhoto ? "lg:col-span-7" : "lg:col-span-8"
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <nav
                  aria-label="Breadcrumb"
                  className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[12px] uppercase tracking-[0.14em] text-midnight/70 [&_a]:text-midnight [&_a]:no-underline [&_a:hover]:underline"
                >
                  <Link to="/">Home</Link>
                  {page.kind === "guide" && (
                    <>
                      <span aria-hidden="true">/</span>
                      <Link to="/resources">Resources</Link>
                    </>
                  )}
                  <span aria-hidden="true">/</span>
                  <span aria-current="page" className="max-w-[20rem] truncate text-midnight/85">
                    {page.heading}
                  </span>
                  <span aria-hidden="true" className="mx-1 opacity-40">&middot;</span>
                  <span
                    data-slot="read-time"
                    className="rounded-full bg-white/80 px-2.5 py-0.5 text-midnight"
                  >
                    {minutes} min read
                  </span>
                </nav>
              </div>

              <p className="mt-6 font-mono text-[12px] uppercase tracking-[0.22em] text-midnight/70">{eyebrow}</p>
              <h1 className="mt-3 max-w-[20ch] text-[length:clamp(2.2rem,4.6vw,3.75rem)] leading-[1.04] tracking-[-0.045em] text-midnight">
                {page.heading}
              </h1>
              <p data-slot="pain" className="mt-5 max-w-[54ch] text-lg font-medium leading-[1.5] text-midnight/85 md:text-[1.25rem]">
                {linkIntro(pain, "gold")}
              </p>
              {wayOut ? (
                <p
                  data-slot="way-out"
                  data-direct-answer
                  className="mt-5 max-w-[58ch] rounded-[1.25rem] border-l-4 border-midnight/25 bg-white/90 px-5 py-4 text-base font-semibold leading-snug text-midnight md:text-[1.0625rem]"
                >
                  {page.article?.wayOut || !page.answer ? linkIntro(wayOut, "light") : wayOut}
                </p>
              ) : (
                <span data-direct-answer className="sr-only">{pain}</span>
              )}
            </div>

            <div className="mt-7 border-t border-midnight/15 pt-5">
              <Byline
                onGold
                date={page.published ?? REVIEWED}
                label={page.published ? "Published" : "Reviewed"}
              />
            </div>
          </Tile>

          {page.heroPhoto ? (
            <HeroPhotoTile photo={page.heroPhoto} />
          ) : (
            <div className="gc-hero-frame flex flex-col justify-between overflow-hidden rounded-[2rem] border border-midnight/10 bg-white lg:col-span-4">
              <ArticleFigure
                name={hero.name}
                alt={hero.alt}
                caption={hero.caption}
                idSuffix="hero"
                slot="hero-figure"
                className="flex h-full flex-col justify-between bg-white"
              />
            </div>
          )}

          {/* ---------- Compact 3-tile overview row (replaces tall pre-article wall) ---------- */}
          <Tile tone="white" rise={0} className="lg:col-span-4 md:p-7">
            <div data-slot="quick-answer">
              <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-gold">Quick answer</p>
              <p className="mt-3 text-base leading-relaxed text-midnight">{quickAnswerText(page)}</p>
            </div>
          </Tile>

          <Tile tone="dashed" rise={1} className="lg:col-span-4 md:p-7">
            {learnItems ? (
              <div data-slot="learn">
                <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-gold">You&apos;ll learn</p>
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-midnight md:text-base">
                  {learnItems.map((item) => (
                    <li key={item}>{stripLearn(item)}</li>
                  ))}
                </ol>
              </div>
            ) : (
              <div className="space-y-4">
                <div data-slot="learn">
                  <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-gold">You&apos;ll learn</p>
                  <p className="mt-2 text-sm leading-relaxed text-midnight md:text-base">{stripLearn(lessons[0])}</p>
                </div>
                <div data-slot="get" className="border-t border-midnight/15 pt-4">
                  <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-gold">You&apos;ll get</p>
                  <p className="mt-2 text-sm leading-relaxed text-midnight md:text-base">{stripLearn(lessons[1])}</p>
                </div>
              </div>
            )}
          </Tile>

          <Tile tone="night" rise={2} className="lg:col-span-4 md:p-7">
            <section data-slot="why-listen" aria-label="Why listen to GrowthCred">
              <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-gold">Why listen to GrowthCred</p>
              <p className="mt-3 text-sm leading-relaxed text-cream/85 md:text-base">{why}</p>
            </section>
          </Tile>
        </Bento>
      </section>

      {page.kind === "about" && (
        <section className={`${BWRAP} pb-6 pt-2`}>
          <Tile tone="white" rise={0} className="flex flex-col items-start gap-8 sm:flex-row sm:items-center">
            <img
              src="/images/phila-event-640.webp"
              width="640"
              height="853"
              alt="Phila Ngwenya, founder of GrowthCred"
              className="w-full max-w-[240px] rounded-[1.5rem] object-cover object-top"
            />
            <div>
              <Eyebrow>Where to find Phila</Eyebrow>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="https://www.youtube.com/@PhilaNgwenyagrowth"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gc-press inline-flex min-h-11 items-center gap-2 rounded-full border border-midnight/15 bg-paper px-5 text-sm font-semibold text-midnight no-underline transition-colors hover:border-gold hover:text-gold"
                >
                  <BrandIcon name="youtube" /> Watch Phila on YouTube
                </a>
                <a
                  href="https://www.linkedin.com/in/phila-ngwenya-908b1a179/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gc-press inline-flex min-h-11 items-center gap-2 rounded-full border border-midnight/15 bg-paper px-5 text-sm font-semibold text-midnight no-underline transition-colors hover:border-gold hover:text-gold"
                >
                  <BrandIcon name="linkedin" /> Phila on LinkedIn
                </a>
              </div>
            </div>
          </Tile>
        </section>
      )}

      {/* ---------- Reading Body + Sticky Live Scroll-Spy TOC ---------- */}
      <section className={`${BWRAP} py-8 md:py-12`}>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-12">
          <article className="min-w-0 max-w-[44rem]">
            {page.sections.map((section, i) => {
              const drawing = drawings[i];
              const caption = section.figureCaption ?? drawing?.caption ?? "";
              return (
                <section
                  data-slot="section"
                  id={`section-${i + 1}`}
                  key={section.title}
                  className="scroll-mt-24 py-12 [&:first-child]:pt-2"
                >
                  {i > 0 && (
                    <div aria-hidden="true" className="gc-hairline-draw mb-11 h-px w-full bg-gradient-to-r from-gold/60 via-midnight/10 to-transparent" />
                  )}
                  <div className="flex items-start gap-4">
                    <Num n={i + 1} />
                    <div className="min-w-0 flex-1">
                      <h2 className="flex items-start gap-3 text-[length:clamp(1.65rem,3vw,2.3rem)] leading-[1.12] tracking-[-0.035em] text-midnight">
                        {section.mark && (
                          <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                            <FaqMark name={section.mark} />
                          </span>
                        )}
                        <span>
                          {section.titleLink
                            ? linkPhrase(section.title, section.titleLink.phrase, section.titleLink.href)
                            : section.title}
                        </span>
                      </h2>
                    </div>
                  </div>

                  {drawing && (
                    <ArticleFigure
                      name={drawing.name}
                      alt={drawing.alt}
                      caption={caption}
                      idSuffix={`s${i}`}
                      motion={drawing.motion ?? "pointer"}
                      className="gc-bento-rise my-7 rounded-[1.75rem] border border-midnight/10 bg-white"
                    />
                  )}

                  {section.points && (
                    <>
                      <PointPair slot="problem" label="The problem" points={section.points.problem} />
                      <PointPair slot="fix" label="The way through" points={section.points.fix} step />
                    </>
                  )}

                  {section.line && (
                    <p data-slot="line" className="mt-6 max-w-[60ch] font-display text-lg font-bold leading-snug tracking-[-0.02em] text-midnight md:text-[1.2rem]">
                      <strong className="gc-article-mark font-bold text-midnight">{section.line}</strong>
                    </p>
                  )}

                  {!section.points &&
                    section.paragraphs.map((p, j) => {
                      const links = section.links?.filter((l) => l.index === j);
                      const body = links?.length ? linkPhrases(p, links) : <Lead text={p} />;
                      const callout = i === 1 && j === 0 && p.length < 280;
                      if (callout) {
                        return (
                          <blockquote
                            key={p}
                            className="gc-bento-rise my-7 rounded-[1.5rem] border-l-4 border-gold bg-white px-6 py-5 font-display text-xl font-extrabold leading-snug tracking-[-0.03em] text-midnight md:text-2xl"
                          >
                            {body}
                          </blockquote>
                        );
                      }
                      return (
                        <p key={p} className="mt-4 max-w-[62ch] text-[1.0625rem] leading-[1.72] text-ink">
                          {body}
                        </p>
                      );
                    })}

                  {section.items && (
                    <ul className="gc-bento-rise mt-6 space-y-3 rounded-[1.5rem] border border-midnight/10 bg-white p-6 text-[1.0625rem] text-ink">
                      {section.items.map((item, k) => {
                        const links = section.itemLinks?.filter((l) => l.index === k);
                        return (
                          <li key={item} className="flex items-start gap-3 leading-relaxed">
                            <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-gold" />
                            <span>{links?.length ? linkPhrases(item, links) : item}</span>
                          </li>
                        );
                      })}
                    </ul>
                  )}

                  {section.table && (
                    <div className="gc-bento-rise mt-6 max-w-full overflow-x-auto rounded-[1.5rem] border border-midnight/10 bg-white">
                      <table className="w-full min-w-[40rem] border-collapse text-left text-sm text-ink">
                        <caption className="sr-only">{section.table.caption}</caption>
                        <thead className="bg-midnight text-cream">
                          <tr>
                            {section.table.headers.map((h) => (
                              <th key={h} scope="col" className="px-4 py-3.5 font-mono text-[12px] uppercase tracking-[0.12em]">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row) => (
                            <tr key={row.join("|")} className="odd:bg-paper">
                              {row.map((cell, k) => (
                                <td key={k} className="border-t border-midnight/10 px-4 py-3.5 align-top">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {page.guide?.after === i && <GuideCallout line={page.guide.line} />}

                  {page.close && i === page.sections.length - 2 && (
                    <p className="mt-6">
                      <Link
                        to={endCta.to}
                        className="inline-flex items-center gap-2 font-semibold text-midnight underline decoration-gold underline-offset-4 hover:text-gold"
                      >
                        {endCta.label} <span aria-hidden="true">&rarr;</span>
                      </Link>
                    </p>
                  )}
                </section>
              );
            })}

            {page.article?.mentions && (
              <div data-slot="mentions" className="mt-2 border-t border-midnight/10 py-8">
                {page.article.mentions.map((mention) => (
                  <p key={mention.text} data-slot="mention" className="mt-4 max-w-[68ch] text-lg leading-relaxed text-ink first:mt-0">
                    {mention.phrase && mention.href ? linkPhrase(mention.text, mention.phrase, mention.href) : mention.text}
                  </p>
                ))}
              </div>
            )}

            {/* Consistent midnight bento closing tile on BOTH new and older articles */}
            <section
              data-slot="cta"
              aria-label="Next step"
              className="gc-zoom-arrive gc-spot gc-spot-dark mt-6 rounded-[2rem] bg-midnight px-7 py-9 text-cream md:px-10 md:py-12"
            >
              {page.close ? (
                <>
                  <p className="max-w-[20ch] font-display text-[length:clamp(1.8rem,3.6vw,2.75rem)] font-extrabold leading-tight tracking-[-0.04em] text-cream">
                    {page.close.line}
                  </p>
                  <p className="mt-5 max-w-[44ch] text-lg text-cream/80">{page.close.ask}</p>
                  <div className="mt-7">
                    <PillLink to={page.close.cta.to}>{page.close.cta.label}</PillLink>
                  </div>
                </>
              ) : (
                <>
                  <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-gold">Next step</p>
                  <p className="mt-3 max-w-[24ch] font-display text-[length:clamp(1.65rem,3vw,2.35rem)] font-extrabold leading-tight tracking-[-0.03em] text-cream">
                    Put this into practice on your own work.
                  </p>
                  <div className="mt-6">
                    <PillLink to={endCta.to}>{endCta.label}</PillLink>
                  </div>
                </>
              )}
            </section>

            {page.sources && (
              <section
                id="sources"
                className="gc-bento-rise mt-10 scroll-mt-24 rounded-[2rem] border-2 border-dashed border-midnight/20 p-7 md:p-9"
              >
                <h2 className="text-2xl text-midnight">Sources behind this page</h2>
                <p className="mt-4 max-w-[68ch] leading-relaxed text-ink">
                  Here&apos;s where the public figures on this page come from. They aren&apos;t our client results. They don&apos;t endorse us. And they&apos;re no substitute for your own professional advice.
                </p>
                <ul className="mt-5 space-y-3 text-ink">
                  {page.sources.map((source, idx) => (
                    <li key={source.href} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold-soft font-mono text-[12px] text-midnight">
                        {idx + 1}
                      </span>
                      <a
                        href={source.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-midnight underline decoration-gold/70 underline-offset-2 hover:text-gold"
                      >
                        {source.label} <span aria-hidden="true">&#8599;</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {page.faq && (
              <section
                id="faq"
                className="gc-bento-rise mt-10 scroll-mt-24 rounded-[2rem] border border-midnight/10 bg-white p-7 md:p-10"
              >
                <h2 className="text-2xl text-midnight md:text-3xl">Frequently asked questions</h2>
                <div className="mt-6">
                  <Faq
                    items={page.faq.map((item) => ({
                      ...item,
                      q: item.qLink ? linkPhrase(item.q, item.qLink.phrase, item.qLink.href) : item.q,
                      a: item.aLink ? linkPhrase(item.a, item.aLink.phrase, item.aLink.href) : item.a,
                    }))}
                  />
                </div>
              </section>
            )}

            <AuthorBox className="mt-10" />
          </article>

          {/* Mobile TOC placed AFTER <article> in DOM so prose checks & callout order stay intact, visually first via order-first */}
          <aside aria-label="On this page" className="order-first lg:hidden">
            <details className="rounded-[1.5rem] border border-midnight/10 bg-white px-5 py-4">
              <summary className="cursor-pointer font-mono text-[12px] uppercase tracking-[0.16em] text-midnight">
                On this page ({page.sections.length} sections)
              </summary>
              <div className="gc-faq-body mt-4">
                <Toc page={page} activeId={activeId} />
              </div>
            </details>
          </aside>

          {/* Desktop sticky scroll-spy TOC + quick CTA */}
          <aside aria-label="Article navigation" className="hidden lg:sticky lg:top-24 lg:block">
            <div className="space-y-4">
              <div className="max-h-[calc(100vh-14rem)] overflow-y-auto rounded-[2rem] border border-midnight/10 bg-white p-6">
                <Toc page={page} activeId={activeId} />
              </div>
              <Tile tone="gold" className="p-6 md:p-6">
                <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-midnight/70">Next step</p>
                <p className="mt-2 font-display text-lg font-extrabold leading-snug text-midnight">
                  {endCta.label}
                </p>
                <PillLink to={endCta.to} size="sm" className={`mt-4 w-full ${ON_GOLD_BUTTON}`}>
                  Continue
                </PillLink>
              </Tile>
            </div>
          </aside>
        </div>
      </section>

      {/* ---------- Keep going: homepage bento cards ---------- */}
      <section className={`${BWRAP} pb-16 pt-6 md:pb-24`}>
        <Eyebrow>Keep going</Eyebrow>
        <h2 className="mt-4 text-3xl text-midnight md:text-4xl">Your next useful step.</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {page.related.map((path, i) => {
            const target = SEARCH_PAGES.find((p) => p.path === path);
            const gold = i === 0;
            return (
              <Link
                key={path}
                to={path}
                style={{ "--i": i } as React.CSSProperties}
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
                    {target?.heading ?? labels[path] ?? path}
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
