import { useEffect, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { AuthorBox, Byline } from "../components/AuthorBox";
import { Bento, Num, ON_GOLD_BUTTON, Tile } from "../components/bento";
import { PageScene } from "../components/PageScenes";
import { ButtonLink, Eyebrow, Faq, PillLink } from "../components/ui";
import { FAQ_HUB_GROUPS, FAQ_HUB_PATH, FAQ_HUB_PUBLISHED } from "../lib/faqHub";
import { track } from "../lib/analytics";

const BWRAP = "mx-auto w-[min(1240px,calc(100%-1.5rem))]";

/**
 * /faq — Buyer Questions Hub. Every answer uses verified, published GrowthCred
 * facts and matches the page's FAQPage structured data verbatim.
 */
export default function FaqPage() {
  useEffect(() => track("faq_view"), []);

  return (
    <div className="bg-paper">
      <div aria-hidden="true" className="gc-scroll-progress" />

      <section className={`${BWRAP} pb-6 pt-5 md:pb-8 md:pt-8`}>
        <Bento>
          <Tile tone="gold" className="gc-hero-settle flex flex-col justify-between lg:col-span-8 lg:px-12 lg:py-12">
            <div>
              <nav
                aria-label="Breadcrumb"
                className="font-mono text-[12px] uppercase tracking-[0.14em] text-midnight/70 [&_a]:text-midnight [&_a]:no-underline [&_a:hover]:underline"
              >
                <Link to="/">Home</Link> / <span aria-current="page">FAQ</span>
              </nav>
              <p className="mt-6 font-mono text-[12px] uppercase tracking-[0.22em] text-midnight/70">
                GrowthCred &middot; Buyer answers
              </p>
              <h1 className="mt-3 max-w-[18ch] text-[length:clamp(2.25rem,4.8vw,3.9rem)] leading-[1.04] tracking-[-0.045em] text-midnight">
                Questions business owners ask before buying AI.
              </h1>
              <p
                data-direct-answer
                className="mt-5 max-w-[58ch] rounded-[1.25rem] border-l-4 border-midnight/25 bg-white/90 px-5 py-4 text-base font-semibold leading-snug text-midnight md:text-[1.0625rem]"
              >
                Plain answers on private AI, POPIA, pricing, timelines, and our guarantee. No hype. Every answer matches how we actually deliver.
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {FAQ_HUB_GROUPS.map((group) => (
                  <a
                    key={group.id}
                    href={`#${group.id}`}
                    className="gc-press rounded-full bg-white/80 px-4 py-2 font-mono text-[12px] uppercase tracking-[0.12em] text-midnight no-underline transition-colors hover:bg-white"
                  >
                    {group.title}
                  </a>
                ))}
              </div>
            </div>
            <div className="mt-7 border-t border-midnight/15 pt-5">
              <Byline onGold date={FAQ_HUB_PUBLISHED} label="Updated" />
            </div>
          </Tile>

          <Tile tone="night" className="gc-hero-frame flex flex-col items-center justify-center lg:col-span-4">
            <div aria-hidden="true" className="gc-scroll-float w-full max-w-[280px]">
              <PageScene path={FAQ_HUB_PATH} className="h-44 w-full text-cream/85 md:h-52" />
            </div>
          </Tile>
        </Bento>
      </section>

      <section className={`${BWRAP} space-y-6 py-8 md:py-12`}>
        {FAQ_HUB_GROUPS.map((group, idx) => (
          <Tile
            key={group.id}
            tone="white"
            rise={idx % 3}
            className="scroll-mt-24 lg:p-12"
            style={{ "--i": idx % 3 } as CSSProperties}
          >
            <div id={group.id} className="scroll-mt-24">
              <div className="flex items-start gap-4">
                <Num n={idx + 1} />
                <div>
                  <h2 className="text-[length:clamp(1.6rem,3vw,2.25rem)] leading-[1.12] text-midnight">
                    {group.title}
                  </h2>
                  <p className="mt-2 max-w-[58ch] text-base leading-relaxed text-ink">{group.lead}</p>
                </div>
              </div>
              <div className="mt-8">
                <Faq
                  items={group.items.map((item) => ({
                    q: item.q,
                    a: (
                      <div>
                        <p className="text-[1.0625rem] leading-[1.7] text-ink">{item.a}</p>
                        {item.link ? (
                          <p className="mt-3">
                            <Link
                              to={item.link.to}
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-midnight underline decoration-gold underline-offset-4 hover:text-gold"
                            >
                              {item.link.label} <span aria-hidden="true">&rarr;</span>
                            </Link>
                          </p>
                        ) : null}
                      </div>
                    ),
                  }))}
                />
              </div>
            </div>
          </Tile>
        ))}

        <Tile tone="night" className="gc-zoom-arrive md:p-12">
          <Eyebrow dark>Still have a specific question?</Eyebrow>
          <h2 className="mt-4 max-w-[20ch] text-3xl text-cream md:text-4xl">
            Tell us what still waits on your desk.
          </h2>
          <p className="mt-4 max-w-[52ch] text-lg text-cream/80">
            Leave your number and we will talk through your firm, your data boundaries, and whether owning private AI makes sense right now.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <PillLink to="/call" className={ON_GOLD_BUTTON}>
              Apply to work with us
            </PillLink>
            <ButtonLink to="/workshop" variant="ghostLight">
              Explore the R990 workshop
            </ButtonLink>
            <ButtonLink to="/contact" variant="ghostLight">
              Send a message
            </ButtonLink>
          </div>
        </Tile>

        <AuthorBox />
      </section>
    </div>
  );
}
