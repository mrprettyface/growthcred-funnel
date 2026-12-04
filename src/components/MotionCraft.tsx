import { useEffect, useRef, useState } from "react";

const noMotion = () =>
  typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const isFinePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/**
 * Site-wide motion & scroll choreography engine. Mounted once in App.tsx.
 *
 * Fail-open & 120fps:
 * - Zero listeners per card: ONE delegated pointermove handles `.gc-spot` gold
 *   spotlight sheen and `.gc-magnet` magnetic button pull on desktop pointers.
 * - ONE passive scroll listener (coalesced via rAF) drives:
 *   1. `data-scrolled` on `<html>` (for elevated sticky header depth)
 *   2. Cross-browser `.gc-scroll-progress` fallback (for Safari / Firefox where
 *      CSS `animation-timeline: scroll(root)` is not yet enabled)
 *   3. Subtle `[data-parallax]` scroll-linked vertical / rotational depth on
 *      decorative scenes, stickers, and the guarantee seal.
 * - Never hides content, never uses blur, never touches touch devices' hover.
 */
export function MotionField() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = noMotion();
    const fine = isFinePointer();
    const nativeScrollTimeline =
      typeof CSS !== "undefined" && CSS.supports("animation-timeline: scroll(root)");

    let scrollRaf = 0;
    const updateScroll = () => {
      scrollRaf = 0;
      const y = window.scrollY;
      const scrolled = y > 20;
      if (document.documentElement.dataset.scrolled !== (scrolled ? "1" : "0")) {
        document.documentElement.dataset.scrolled = scrolled ? "1" : "0";
      }

      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;

      if (!nativeScrollTimeline && !reduced) {
        const bars = document.querySelectorAll<HTMLElement>(".gc-scroll-progress");
        for (const bar of bars) {
          bar.style.transform = `scaleX(${pct.toFixed(4)})`;
          bar.style.opacity = pct > 0.002 ? "1" : "0";
        }
      }

      if (!reduced) {
        const vh = window.innerHeight;
        const parallaxNodes = document.querySelectorAll<HTMLElement>("[data-parallax]");
        for (const el of parallaxNodes) {
          const rect = el.getBoundingClientRect();
          if (rect.bottom < -120 || rect.top > vh + 120) continue;
          const speed = Number(el.dataset.parallax) || 14;
          const progress = (rect.top + rect.height / 2 - vh / 2) / vh; // roughly -0.6..0.6
          const mode = el.dataset.parallaxMode;
          if (mode === "spin") {
            el.style.transform = `rotate(${(progress * speed).toFixed(2)}deg)`;
          } else {
            el.style.translate = `0 ${(progress * speed).toFixed(2)}px`;
          }
        }
      }
    };

    const onScroll = () => {
      if (!scrollRaf) scrollRaf = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    // Desktop fine-pointer micro-interactions: card gold spotlight + magnetic buttons.
    let activeSpot: HTMLElement | null = null;
    let activeMagnet: HTMLElement | null = null;
    let pointerRaf = 0;
    let lastX = 0;
    let lastY = 0;
    let lastTarget: EventTarget | null = null;

    const applyPointer = () => {
      pointerRaf = 0;
      const el = lastTarget instanceof Element ? lastTarget : null;

      // 1. Gold spotlight sheen on hovered `.gc-spot` card (local CSS vars on the leaf card only).
      const spot = el?.closest<HTMLElement>(".gc-spot") ?? null;
      if (activeSpot && activeSpot !== spot) {
        activeSpot.style.setProperty("--spot-o", "0");
      }
      activeSpot = spot;
      if (spot) {
        const r = spot.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          const x = lastX - r.left;
          const y = lastY - r.top;
          spot.style.setProperty("--spot-x", `${x.toFixed(1)}px`);
          spot.style.setProperty("--spot-y", `${y.toFixed(1)}px`);
          spot.style.setProperty("--spot-o", "1");
        }
      }

      // 2. Subtle magnetic pull (max 5px) on `.gc-magnet` buttons.
      const magnet = el?.closest<HTMLElement>(".gc-magnet") ?? null;
      if (activeMagnet && activeMagnet !== magnet) {
        activeMagnet.style.translate = "0px 0px";
      }
      activeMagnet = magnet;
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = Math.max(-5, Math.min(5, ((lastX - cx) / (r.width / 2)) * 4.5));
        const dy = Math.max(-4, Math.min(4, ((lastY - cy) / (r.height / 2)) * 3.5));
        magnet.style.translate = `${dx.toFixed(2)}px ${dy.toFixed(2)}px`;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      lastX = e.clientX;
      lastY = e.clientY;
      lastTarget = e.target;
      if (!pointerRaf) pointerRaf = window.requestAnimationFrame(applyPointer);
    };

    const resetPointer = () => {
      if (activeSpot) {
        activeSpot.style.setProperty("--spot-o", "0");
        activeSpot = null;
      }
      if (activeMagnet) {
        activeMagnet.style.translate = "0px 0px";
        activeMagnet = null;
      }
    };

    if (fine && !reduced) {
      document.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("pointerleave", resetPointer, { passive: true });
      window.addEventListener("blur", resetPointer);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      if (fine && !reduced) {
        document.removeEventListener("pointermove", onPointerMove);
        document.removeEventListener("pointerleave", resetPointer);
        window.removeEventListener("blur", resetPointer);
        if (pointerRaf) window.cancelAnimationFrame(pointerRaf);
        resetPointer();
      }
    };
  }, []);

  return null;
}

/**
 * Floating "Back to top" pill that appears smoothly once scrolled down long pages.
 * Positioned above the WhatsApp float so the two never collide.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const show = window.scrollY > 700;
      setVisible((prev) => (prev === show ? prev : show));
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: noMotion() ? "auto" : "smooth" })}
      aria-label="Back to top"
      title="Back to top"
      className={`gc-press fixed bottom-24 left-4 z-40 grid h-11 w-11 place-items-center rounded-full border border-midnight/15 bg-white/95 text-midnight shadow-[0_12px_28px_-10px_rgba(26,26,36,0.32)] transition-[opacity,transform,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-gold hover:text-gold md:bottom-6 md:left-6 ${
        visible ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M8 12.5V3.5M4 7.5 8 3.5l4 4" />
      </svg>
    </button>
  );
}

/**
 * Kinetic number roll-up. Renders the exact real value on SSR and reduced motion
 * (zero SEO/flash risk); rolls up smoothly once when entering the viewport.
 */
export function ScrollNumber({
  target,
  prefix = "",
  suffix = "",
  duration = 680,
  className = "",
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(target);
  const ran = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || ran.current || noMotion() || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || ran.current) return;
        ran.current = true;
        observer.disconnect();
        const start = performance.now();
        const from = Math.max(0, Math.round(target * 0.25));
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          // Strong ease-out cubic: instant start, crisp landing.
          const eased = 1 - Math.pow(1 - t, 3);
          setShown(Math.round(from + (target - from) * eased));
          if (t < 1) requestAnimationFrame(step);
          else setShown(target);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.45 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {shown}
      {suffix}
    </span>
  );
}
