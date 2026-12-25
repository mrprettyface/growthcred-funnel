import { useEffect, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { SEARCH_PAGES, REVIEWED, type SearchPage as Page } from "../content/searchPages";
import { Button, ButtonLink, Eyebrow, Faq, PillLink } from "../components/ui";
import { Bento, HeroPhotoTile, Num, ON_GOLD_BUTTON, Tile, tileClass } from "../components/bento";
import { AuthorBox, Byline } from "../components/AuthorBox";
import { CostCalculator } from "../components/CostCalculator";
import { AiSeatCalculator } from "../components/AiSeatCalculator";
import { PopiaPolicyBuilder } from "../components/PopiaPolicyBuilder";
import { QuotationToolkit } from "../components/QuotationToolkit";
import { PageScene } from "../components/PageScenes";
import { FaqMark } from "../components/FaqMarks";
import { GUIDE_OFFER, requestGuide } from "../lib/guide";
import { linkPhrase, linkPhrases } from "../components/PhraseLink";
import { ArticleLayout, isArticlePage } from "../components/article/ArticleLayout";
import { ArticleFigure } from "../components/article/ArticleFigures";
import { scenesForCaptions } from "../components/article/articleScenes";

const BWRAP = "mx-auto w-[min(1240px,calc(100%-1.5rem))]";

const kindLabel = (page?: Page) =>
  page?.path.includes("quotation")
    ? "Toolkit"
    : page?.path.includes("policy")
      ? "Template"
      : page?.kind === "tool"
        ? "Calculator"
        : page?.kind === "story"
          ? "Client story"
          : page?.kind === "service"
            ? "Service"
            : page?.kind === "situation"
              ? "Situation"
              : "Guide";

const labels: Record<string, string> = {
  "/workshop": "Online AI workshop",
  "/webinar": "Free online AI class",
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
  "/ai-for-events": "Fumba's J. Cole weekend, promoted with AI.",
};

/** Sales and index pages in the main menu. Captions restate lines already on the page. */
const MENU_DRAWINGS: Record<string, string[]> = {
  "/ai-consulting-south-africa": ["Working systems for your firm", "You stay with the work", "Not a deck for you"],
  "/ai-automation-south-africa": ["You pick one workflow", "We test it on your work", "You decide what stays"],
  "/ai-training-south-africa": ["You bring your real work", "You practise one task", "You still check the send"],
  "/quote-engine": ["Quotes from your prices", "You still approve", "Your number goes out"],
  "/company-brain": ["Your team asks your files", "When you are out", "You can see the source"],
  "/new-hire-trainer": ["One role from your notes", "You still sign off", "Your new hire starts here"],
  "/ai-for-law-firms": ["Your fee earner rebuilds it", "You verify the draft", "You still sign off"],
  "/ai-for-financial-services": ["You prepare the work", "Your adviser stays in charge", "You still check it"],
  "/ai-for-waste-management": ["Your trucks and contracts", "You keep the compliance", "You still approve"],
  "/ai-for-beauty-and-cosmetics": ["Your orders and bookings", "You keep the brand", "You still send it"],
  "/stories": ["You read their words", "You see a named story", "You see what they reported"],
  "/resources": ["You pick one guide", "Your next useful step", "You check the result"],
  "/tools/admin-time-calculator": ["Your hours and your rate", "You put your own numbers in", "You choose one task"],
};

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

export function SearchPage({ page }: { page: Page }) {
  if (isArticlePage(page)) return <ArticleLayout page={page} />;

  const isHub = page.kind === "hub";
  const defaultCta =
    page.kind === "story" || page.path === "/stories"
      ? { to: "/call", label: "Apply to work with us" }
      : page.path.includes("automation")
        ? { to: "/call", label: "Discuss your workflow" }
        : { to: "/workshop", label: "Explore the workshop" };

  const sectionIds = [
    ...page.sections.map((_, i) => `section-${i + 1}`),
    ...(page.sources ? ["sources"] : []),
    ...(page.faq ? ["faq"] : []),
  ];
  const activeId = useActiveSection(sectionIds);

  const eyebrow =
    page.kind === "guide"
      ? "The GrowthCred field guide"
      : page.kind === "story"
        ? "Client story"
        : page.path === "/stories"
          ? "Client stories"
          : page.path.includes("quotation")
            ? "Free quotation toolkit"
            : page.path.includes("policy")
              ? "Free POPIA policy builder"
              : page.kind === "tool"
                ? "Work out the cost"
                : "GrowthCred · South Africa";

  const drawings = MENU_DRAWINGS[page.path];
  const drawingNames = drawings ? scenesForCaptions(drawings) : [];

  return (
    <div className="bg-paper">
      <div aria-hidden="true" className="gc-scroll-progress" />

      {/* ---------- Bento Hero: homepage gold tile + side photo or midnight scene tile ---------- */}
      <section className={`${BWRAP} pb-6 pt-5 md:pb-8 md:pt-8`}>
        <Bento>
          <Tile
            tone="gold"
            className={`gc-hero-settle flex flex-col justify-between lg:px-12 lg:py-12 ${
              page.heroPhoto ? "lg:col-span-7" : "lg:col-span-8"
            }`}
          >
            <div>
              <nav
                aria-label="Breadcrumb"
                className="font-mono text-[12px] uppercase tracking-[0.14em] text-midnight/70 [&_a]:text-midnight [&_a]:no-underline [&_a:hover]:underline"
              >
                <Link to="/">Home</Link>
                {page.kind === "story" && (
                  <>
                    {" / "}
                    <Link to="/stories">Stories</Link>
                  </>
                )}
                {" / "}
                <span aria-current="page" className="inline-block max-w-[22rem] truncate align-bottom text-midnight/85">
                  {page.heading}
                </span>
              </nav>

              <p className="mt-6 font-mono text-[12px] uppercase tracking-[0.22em] text-midnight/70">{eyebrow}</p>
              <h1 className="mt-3 max-w-[20ch] text-[length:clamp(2.2rem,4.8vw,3.85rem)] leading-[1.04] tracking-[-0.045em] text-midnight">
                {page.heading}
              </h1>

              {page.answer && (
                <p
                  data-direct-answer
                  className="mt-6 max-w-[60ch] rounded-[1.25rem] border-l-4 border-midnight/25 bg-white/90 px-5 py-4 text-base font-semibold leading-snug text-midnight md:text-[1.0625rem]"
                >
                  {page.answer}
                </p>
              )}

              <p className="mt-5 max-w-[56ch] text-lg font-medium leading-[1.52] text-midnight/85 md:text-[1.2rem]">
                {page.introLink
                  ? linkPhrase(page.intro, page.introLink.phrase, page.introLink.href, "gold")
                  : page.intro}
              </p>

              {page.heroCtas && page.ctas ? (
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  {page.ctas.map((cta, i) =>
                    i === 0 ? (
                      <PillLink key={cta.to} to={cta.to} className={ON_GOLD_BUTTON}>
                        {cta.label}
                      </PillLink>
                    ) : (
                      <ButtonLink
                        key={cta.to}
                        to={cta.to}
                        variant="outline"
                        className="border-midnight/35 text-midnight hover:border-midnight hover:bg-white/50"
                      >
                        {cta.label}
                      </ButtonLink>
                    ),
                  )}
                </div>
              ) : isHub ? (
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <PillLink to={defaultCta.to} className={ON_GOLD_BUTTON}>
                    {defaultCta.label}
                  </PillLink>
                </div>
              ) : null}
            </div>

            {!isHub && (
              <div className="mt-7 border-t border-midnight/15 pt-5">
                <Byline
                  onGold
                  date={page.published ?? REVIEWED}
                  label={page.published ? "Published" : "Reviewed"}
                />
              </div>
            )}
          </Tile>

          {page.heroPhoto ? (
            <HeroPhotoTile photo={page.heroPhoto} />
          ) : (
            <Tile
              tone="night"
              className="gc-hero-frame flex flex-col items-center justify-center lg:col-span-4"
            >
              <div aria-hidden="true" className="gc-scroll-float w-full max-w-[300px]">
                <PageScene path={page.path} className="h-44 w-full text-cream/85 md:h-52" />
              </div>
            </Tile>
          )}
        </Bento>
      </section>

      {/* ---------- Three-drawing visual summary for main-menu pages ---------- */}
      {drawings && (
        <section className={`${BWRAP} pb-4 pt-2`}>
          <div className="grid gap-4 md:grid-cols-3">
            {drawings.map((caption, i) => (
              <ArticleFigure
                key={caption}
                name={drawingNames[i]}
                alt={caption}
                caption={caption}
                idSuffix={`menu-${i}`}
                motion
                className="gc-bento-rise rounded-[1.75rem] border border-midnight/10 bg-white"
              />
            ))}
          </div>
        </section>
      )}

      {/* ---------- Story quote & photos ---------- */}
      {(page.quote || page.images) && (
        <section className={`${BWRAP} py-6`}>
          <div className="grid gap-4 lg:grid-cols-12">
            {page.quote && (
              <Tile
                tone="night"
                rise={0}
                className={page.images?.length === 1 ? "flex flex-col justify-center lg:col-span-7" : "lg:col-span-12"}
              >
                <blockquote className="font-display text-2xl font-extrabold leading-snug tracking-[-0.03em] text-cream md:text-4xl">
                  <span aria-hidden="true" className="text-gold">&ldquo;</span>
                  {page.quote.text}
                  <span aria-hidden="true" className="text-gold">&rdquo;</span>
                </blockquote>
                <p className="mt-5 font-mono text-[12px] uppercase tracking-[0.14em] text-gold">
                  {page.quote.by}
                </p>
              </Tile>
            )}
            {page.images && (
              <div
                className={`grid gap-4 ${
                  page.quote && page.images.length === 1
                    ? "lg:col-span-5"
                    : `lg:col-span-12 ${page.images.length > 1 ? "md:grid-cols-2" : ""}`
                }`}
              >
                {page.images.map((img, i) => (
                  <figure
                    key={img.src}
                    style={{ "--i": i } as CSSProperties}
                    className="gc-curtain gc-bento-rise group overflow-hidden rounded-[2rem] border border-midnight/10 bg-white"
                  >
                    <div className="overflow-hidden">
                      <img
                        src={img.src}
                        alt={img.alt}
                        width={img.width}
                        height={img.height}
                        loading="lazy"
                        decoding="async"
                        className="gc-img-zoom h-auto w-full"
                      />
                    </div>
                    {img.caption && (
                      <figcaption className="px-6 py-4 font-mono text-[12px] uppercase tracking-[0.14em] text-muted">
                        {img.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ---------- Hub pages (/resources, /stories): full-width 3-col bento directory ---------- */}
      {isHub ? (
        <section className={`${BWRAP} pb-16 pt-4 md:pb-24`}>
          {page.sections.length > 0 && (
            <div className="mb-10 grid gap-4 lg:grid-cols-12">
              {page.sections.map((section, i) => (
                <Tile
                  key={section.title}
                  tone={i === 0 ? "white" : "dashed"}
                  rise={i}
                  className={page.sections.length === 1 ? "lg:col-span-12" : "lg:col-span-6"}
                >
                  <h2 className="text-2xl text-midnight md:text-3xl">{section.title}</h2>
                  {section.paragraphs.map((p, j) => {
                    const links = section.links?.filter((l) => l.index === j);
                    return (
                      <p key={p} className="mt-4 max-w-[68ch] leading-relaxed text-ink">
                        {links?.length ? linkPhrases(p, links) : p}
                      </p>
                    );
                  })}
                  {section.items && (
                    <ul className="mt-5 space-y-3 text-ink">
                      {section.items.map((item, k) => {
                        const links = section.itemLinks?.filter((l) => l.index === k);
                        return (
                          <li key={item} className="flex items-start gap-3 leading-relaxed">
                            <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-gold" />
                            <span>{links?.length ? linkPhrases(item, links) : item}</span>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </Tile>
              ))}
            </div>
          )}

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {page.related.map((path, i) => {
              const target = SEARCH_PAGES.find((p) => p.path === path);
              const gold = i === 0;
              return (
                <li key={path}>
                  <Link
                    to={path}
                    style={{ "--i": i % 3 } as CSSProperties}
                    className={tileClass(
                      gold ? "gold" : "white",
                      `cc-card gc-bento-rise gc-press group flex h-full flex-col no-underline md:p-7 ${
                        gold ? "" : "hover:border-gold/60"
                      }`,
                    )}
                  >
                    <div
                      aria-hidden="true"
                      className={`grid place-items-center rounded-[1.4rem] py-3 ${
                        gold ? "bg-white/55" : "bg-paper"
                      }`}
                    >
                      <PageScene path={path} className="h-24 w-full text-midnight" />
                    </div>
                    <span
                      className={`mt-5 self-start rounded-full px-3 py-1 font-mono text-[12px] uppercase tracking-[0.14em] ${
                        gold ? "bg-white/80 text-midnight" : "bg-gold-soft/50 text-midnight"
                      }`}
                    >
                      {kindLabel(target)}
                    </span>
                    <span
                      className={`mt-3 flex-1 font-display text-xl font-extrabold leading-snug tracking-[-0.02em] text-midnight ${
                        gold ? "" : "group-hover:text-gold"
                      }`}
                    >
                      {target?.heading ?? labels[path] ?? path}
                    </span>
                    <span
                      className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold ${
                        gold ? "text-midnight" : "text-midnight group-hover:text-gold"
                      }`}
                    >
                      Read on <span aria-hidden="true" className="gc-arrow gc-arrow-right">&rarr;</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ) : (
        /* ---------- Non-hub service, industry, story & calculator layout ---------- */
        <section className={`${BWRAP} py-8 md:py-12`}>
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12">
            <article className="min-w-0 max-w-[46rem]">
              {page.path === "/tools/quotation-template-south-africa" && (
                <div className="mb-10">
                  <QuotationToolkit />
                </div>
              )}
              {page.path === "/tools/ai-seat-cost-calculator" && (
                <div className="mb-10">
                  <AiSeatCalculator />
                </div>
              )}
              {page.path === "/tools/popia-ai-policy-template" && (
                <div className="mb-10">
                  <PopiaPolicyBuilder />
                </div>
              )}
              {page.path === "/tools/admin-time-calculator" && (
                <div className="mb-10">
                  <CostCalculator linkQuotes />
                </div>
              )}
              {page.sections.map((section, i) => (
                <section
                  id={`section-${i + 1}`}
                  key={section.title}
                  className="scroll-mt-24 py-10 [&:first-child]:pt-2"
                >
                  {i > 0 && (
                    <div aria-hidden="true" className="gc-hairline-draw mb-10 h-px w-full bg-gradient-to-r from-gold/60 via-midnight/10 to-transparent" />
                  )}
                  <div className="flex items-start gap-4">
                    <Num n={i + 1} />
                    <h2 className="flex items-center gap-3 text-[length:clamp(1.65rem,3vw,2.3rem)] leading-[1.12] tracking-[-0.035em] text-midnight">
                      {section.mark && (
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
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

                  {section.paragraphs.map((p, j) => {
                    const links = section.links?.filter((l) => l.index === j);
                    return (
                      <p key={p} className="mt-4 max-w-[62ch] text-[1.0625rem] leading-[1.72] text-ink">
                        {links?.length ? linkPhrases(p, links) : p}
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
                    <div className="gc-bento-rise mt-6 overflow-x-auto rounded-[1.5rem] border border-midnight/10 bg-white">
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
                </section>
              ))}

              {page.close && (
                <section
                  aria-label="Next step"
                  className="gc-zoom-arrive gc-spot gc-spot-dark mt-6 rounded-[2rem] bg-midnight p-7 text-cream md:p-10"
                >
                  <p className="font-display text-2xl font-extrabold leading-snug tracking-[-0.03em] text-cream md:text-3xl">
                    {page.close.line}
                  </p>
                  <p className="mt-5 text-lg text-cream/80">{page.close.ask}</p>
                  <div className="mt-7">
                    <PillLink to={page.close.cta.to}>{page.close.cta.label}</PillLink>
                  </div>
                </section>
              )}

              {page.sources && (
                <section
                  id="sources"
                  className="gc-bento-rise mt-10 scroll-mt-24 rounded-[2rem] border-2 border-dashed border-midnight/20 p-7 md:p-9"
                >
                  <h2 className="text-2xl text-midnight md:text-3xl">Sources behind this page</h2>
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

            {/* Mobile TOC placed after <article> in DOM, visually first */}
            <aside aria-label="On this page" className="order-first lg:hidden">
              <details className="rounded-[1.5rem] border border-midnight/10 bg-white px-5 py-4">
                <summary className="cursor-pointer font-mono text-[12px] uppercase tracking-[0.16em] text-midnight">
                  On this page ({page.sections.length} sections)
                </summary>
                <ul className="gc-faq-body mt-4 space-y-2 text-sm">
                  {page.sections.map((s, i) => (
                    <li key={s.title}>
                      <a href={`#section-${i + 1}`} className="text-midnight no-underline hover:text-gold">
                        {s.title}
                      </a>
                    </li>
                  ))}
                  {page.sources && (
                    <li>
                      <a href="#sources" className="text-midnight no-underline hover:text-gold">Sources</a>
                    </li>
                  )}
                  {page.faq && (
                    <li>
                      <a href="#faq" className="text-midnight no-underline hover:text-gold">Frequently asked questions</a>
                    </li>
                  )}
                </ul>
              </details>
            </aside>

            {/* Desktop sticky TOC + CTA bento sidebar */}
            <aside aria-label="Page navigation" className="hidden lg:sticky lg:top-24 lg:block">
              <div className="space-y-4">
                <div className="rounded-[2rem] border border-midnight/10 bg-white p-6">
                  {(() => {
                    const tocItems = [
                      ...page.sections.map((s, i) => ({ id: `section-${i + 1}`, label: s.title })),
                      ...(page.sources ? [{ id: "sources", label: "Sources" }] : []),
                      ...(page.faq ? [{ id: "faq", label: "Frequently asked questions" }] : []),
                    ];
                    const activeIdx = Math.max(0, tocItems.findIndex((item) => item.id === activeId));
                    const fillRatio = tocItems.length ? (activeIdx + 1) / tocItems.length : 0;
                    return (
                      <>
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted">On this page</p>
                          <span className="font-mono text-[12px] tabular-nums text-gold">
                            {String(activeIdx + 1).padStart(2, "0")}/{String(tocItems.length).padStart(2, "0")}
                          </span>
                        </div>
                        <div className="relative mt-4">
                          <span aria-hidden="true" className="absolute bottom-1 left-0 top-1 w-0.5 rounded-full bg-midnight/10" />
                          <span
                            aria-hidden="true"
                            className="absolute bottom-1 left-0 top-1 w-0.5 origin-top rounded-full bg-gold transition-transform duration-300 ease-out"
                            style={{ transform: `scaleY(${fillRatio.toFixed(3)})` }}
                          />
                          <ul className="space-y-1.5 text-sm">
                            {tocItems.map((item) => {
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
                          </ul>
                        </div>
                      </>
                    );
                  })()}
                </div>

                <Tile tone="gold" className="p-6 md:p-6">
                  <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-midnight/70">Next step</p>
                  {page.ctas ? (
                    <div className="mt-4 grid gap-3">
                      {page.ctas.map((cta, i) =>
                        i === 0 ? (
                          <PillLink key={cta.to} to={cta.to} size="sm" className={`w-full ${ON_GOLD_BUTTON}`}>
                            {cta.label}
                          </PillLink>
                        ) : (
                          <ButtonLink
                            key={cta.to}
                            to={cta.to}
                            variant="outline"
                            className="w-full border-midnight/35 text-midnight hover:border-midnight hover:bg-white/50"
                          >
                            {cta.label}
                          </ButtonLink>
                        ),
                      )}
                    </div>
                  ) : (
                    <PillLink to={defaultCta.to} size="sm" className={`mt-4 w-full ${ON_GOLD_BUTTON}`}>
                      {defaultCta.label}
                    </PillLink>
                  )}
                </Tile>
              </div>
            </aside>
          </div>
        </section>
      )}

      {/* ---------- Keep going: homepage bento tiles ---------- */}
      {!isHub && (
        <section className={`${BWRAP} pb-16 pt-4 md:pb-24`}>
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
      )}
    </div>
  );
}

/** The mid-article guide offer. A button, not a link: the guide is swapped for an email. */
function GuideCallout({ line }: { line: string }) {
  return (
    <aside
      aria-label={GUIDE_OFFER.title}
      className="gc-bento-rise my-8 rounded-[2rem] bg-gold-soft p-7 text-midnight md:p-9"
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

export function NotFound() {
  return (
    <div className="bg-paper">
      <section className={`${BWRAP} py-10 md:py-16`}>
        <Bento>
          <Tile tone="gold" className="gc-hero-settle lg:col-span-8 lg:p-12">
            <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-midnight/70">404 &middot; Page not found</p>
            <h1 className="mt-4 max-w-[16ch] text-4xl leading-[1.08] text-midnight md:text-6xl">
              Let&rsquo;s get you to the right place.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-midnight/85">
              This address doesn&rsquo;t match a page on our site. Explore the Command Core, read a practical guide, or contact us.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <PillLink to="/" className={ON_GOLD_BUTTON}>Back to home</PillLink>
              <ButtonLink to="/resources" variant="outline" className="border-midnight/35 text-midnight hover:border-midnight hover:bg-white/50">
                Practical guides
              </ButtonLink>
              <ButtonLink to="/contact" variant="outline" className="border-midnight/35 text-midnight hover:border-midnight hover:bg-white/50">
                Contact
              </ButtonLink>
            </div>
          </Tile>
          <Tile tone="night" className="gc-hero-frame flex items-center justify-center lg:col-span-4">
            <PageScene path="/resources" className="h-44 w-full text-cream/85" />
          </Tile>
        </Bento>
      </section>
    </div>
  );
}
