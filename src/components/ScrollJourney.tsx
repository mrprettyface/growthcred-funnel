import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import type Lenis from "lenis";

/**
 * How the whole site feels to scroll. Mounted once in App.tsx, loaded after the
 * page, and decoration only: without it every page is complete and scrolls
 * natively.
 *
 * 1. The glide. Lenis smooths the wheel, on a mouse or trackpad only. Phones
 *    keep their own momentum, which is better than anything we could fake.
 * 2. The choreography. `data-journey` on <html> switches on the chapter,
 *    heading and tile rules in index.css. All of those are CSS view timelines.
 * 3. The rail. On a wide screen, long pages show which chapter you are in.
 * 4. The arrival. A new page fades up instead of snapping in.
 *
 * Pages left out on purpose: /workshop runs its own Lenis (two would fight),
 * and nobody should wait for choreography on a page where they are paying or
 * filling something in.
 */

const PLAIN = ["/workshop", "/checkout", "/upsell", "/downsell", "/build", "/thank-you", "/brain"];
const isPlain = (path: string) => PLAIN.includes(path.replace(/\/+$/, "") || "/");

/** The sticky header, plus a little air. */
const HEADER_OFFSET = 72;

type Chapter = { id: string; label: string };

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** Routes are lazy, so the new page can land a moment after the URL does. */
function whenPageReady(run: () => void) {
  let tries = 0;
  let timer = 0;
  const look = () => {
    if (document.querySelector("main h1")) return run();
    if (tries++ < 40) timer = window.setTimeout(look, 100);
  };
  look();
  return () => window.clearTimeout(timer);
}

export function ScrollJourney() {
  const { pathname } = useLocation();
  const plain = isPlain(pathname);

  /* 1. The glide. */
  useEffect(() => {
    if (plain || reduced() || !finePointer()) return;
    const root = document.documentElement;
    let lenis: Lenis | undefined;
    let gone = false;
    const before = root.style.scrollBehavior;

    void import("lenis").then(({ default: LenisClass }) => {
      if (gone) return;
      root.style.scrollBehavior = "auto";
      lenis = new LenisClass({
        autoRaf: true,
        lerp: 0.11,
        /* Menus and dialogs that scroll by themselves still do. */
        allowNestedScroll: true,
        /* A dialog locks the body; leave the wheel to it while it is open. */
        virtualScroll: () => document.body.style.overflow !== "hidden",
      });
    });

    /* Links within the page glide too, and stop clear of the header. */
    const onClick = (e: MouseEvent) => {
      if (!lenis || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="#"]');
      const id = link?.getAttribute("href")?.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target || id === "main-content") return;
      e.preventDefault();
      history.replaceState(history.state, "", `#${id}`);
      /* Lenis already honours a section's own scroll-margin; only top up what is missing. */
      const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      lenis.scrollTo(target, { offset: Math.min(0, margin - HEADER_OFFSET), duration: 1.1 });
    };
    document.addEventListener("click", onClick);

    return () => {
      gone = true;
      document.removeEventListener("click", onClick);
      lenis?.destroy();
      root.style.scrollBehavior = before;
    };
    /* A fresh glide per page: no leftover momentum, and the right page height. */
  }, [pathname, plain]);

  /* 2. The choreography switch. */
  useEffect(() => {
    const root = document.documentElement;
    if (plain) delete root.dataset.journey;
    else {
      /* This file arrives after the first paint. Anything you can already see
         stays put, rather than fading out just so it can fade back in. */
      for (const el of document.querySelectorAll<HTMLElement>("main section h2, main section[data-tone='dark']")) {
        const box = el.getBoundingClientRect();
        if (box.top < window.innerHeight && box.bottom > 0) el.dataset.seen = "";
      }
      root.dataset.journey = "1";
    }
    return () => {
      delete root.dataset.journey;
    };
  }, [plain]);

  /* 4. The arrival, for every page after the first. */
  useEffect(() => {
    if (!navigated(pathname) || reduced()) return;
    return whenPageReady(() => {
      document
        .getElementById("main-content")
        ?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: "cubic-bezier(0.23, 1, 0.32, 1)" });
    });
  }, [pathname]);

  return plain ? null : <ChapterRail key={pathname} />;
}

let lastPath: string | null = null;
/** True when this is a move to another page, not the first load (or a re-run). */
function navigated(path: string) {
  const moved = lastPath !== null && lastPath !== path;
  lastPath = path;
  return moved;
}

/* 3. The rail. */
function ChapterRail() {
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [active, setActive] = useState("");
  const [tone, setTone] = useState("light");
  const [past, setPast] = useState(false);

  useEffect(
    () =>
      whenPageReady(() => {
        const found: Chapter[] = [];
        for (const section of document.querySelectorAll<HTMLElement>("main section[id]")) {
          const label = section.querySelector("h2")?.textContent?.trim();
          if (label) found.push({ id: section.id, label });
        }
        /* A short page does not need a map. */
        if (found.length >= 4) setChapters(found);
      }),
    [],
  );

  useEffect(() => {
    if (!chapters.length) return;
    /* Whatever crosses the middle of the screen is where you are. */
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const section = entry.target as HTMLElement;
          setTone(section.dataset.tone === "dark" ? "dark" : "light");
          const known = chapters.some((c) => c.id === section.id);
          if (known) setActive(section.id);
          if (section.id === "hero") setActive("");
          setPast(section.id !== "hero");
        }
      },
      { rootMargin: "-50% 0px -49.9% 0px" },
    );
    for (const section of document.querySelectorAll("main section")) watcher.observe(section);
    return () => watcher.disconnect();
  }, [chapters]);

  if (!chapters.length) return null;

  return (
    <nav aria-label="Chapters on this page" className="gc-rail" data-on={past ? "1" : "0"} data-tone={tone} inert={!past}>
      {chapters.map((c) => (
        <a key={c.id} href={`#${c.id}`} aria-current={active === c.id ? "true" : undefined}>
          <span aria-hidden="true" className="gc-rail-mark" />
          <span className="gc-rail-label">{c.label}</span>
        </a>
      ))}
    </nav>
  );
}
