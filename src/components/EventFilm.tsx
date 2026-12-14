import { useEffect, useRef, useState } from "react";

export type Moment = { src: string; alt: string; width: number; height: number; t: string };

/**
 * The night, as one long strip of frames.
 *
 * On a wide screen the strip is pinned and your scroll walks you along it while
 * the sky behind it goes from paper to midnight. All of that is CSS, driven by
 * the browser's own view timeline (`.ev-film` in index.css): transform and
 * opacity only, no scroll handler.
 *
 * Everywhere else (phones, reduced motion, browsers without view timelines) it
 * is a plain strip you swipe. Same frames, same captions, nothing hidden.
 */
export function EventFilm({ id, heading, sub, moments }: { id: string; heading: string; sub: string; moments: Moment[] }) {
  const stage = useRef<HTMLDivElement>(null);
  /** Only a strip that really scrolls sideways should be a stop for the Tab key. */
  const [swipes, setSwipes] = useState(true);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const check = () => setSwipes(getComputedStyle(el).overflowX === "auto");
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  const frame = (i: number, size: string) => {
    const m = moments[i];
    return (
      <li key={m.src} className={`ev-frame ${size}`}>
        <figure className="relative h-full overflow-hidden rounded-[1.5rem] md:rounded-[2rem]">
          <img src={m.src} alt={m.alt} width={m.width} height={m.height} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          <figcaption className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] rounded-2xl bg-white px-4 py-2.5 font-display text-base font-extrabold leading-snug tracking-[-0.02em] text-midnight md:bottom-5 md:left-5 md:text-lg">
            {m.t}
          </figcaption>
        </figure>
      </li>
    );
  };

  return (
    <section id={id} data-tone="dark" data-flat className="ev-film relative text-cream">
      <div
        ref={stage}
        className="ev-stage"
        {...(swipes ? { tabIndex: 0, role: "region", "aria-label": "Photos from the night. Swipe or scroll sideways." } : {})}
      >
        <div aria-hidden="true" className="ev-dusk" />
        <div className="ev-track">
          <div className="ev-title">
            <h2 className="text-[length:clamp(2.5rem,6vw,5rem)] leading-[1.02] text-inherit">{heading}</h2>
            <p className="mt-5 text-lg opacity-80 md:text-xl">{sub}</p>
          </div>
          <ul className="ev-frames">
            {frame(0, "ev-l")}
            {frame(1, "ev-m ev-up")}
            {frame(2, "ev-m ev-down")}
            {frame(3, "ev-s ev-up")}
            {frame(4, "ev-s ev-down")}
            {frame(5, "ev-m ev-up")}
            {frame(6, "ev-l")}
            {frame(7, "ev-xl")}
          </ul>
        </div>
      </div>
    </section>
  );
}
