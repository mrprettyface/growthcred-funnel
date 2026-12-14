import { useState } from "react";
import { track } from "../lib/analytics";

/**
 * A video that costs nothing until you press play: our own picture and a real
 * button first, the YouTube player (no-cookie host) only after the press.
 */
export function VideoFacade({
  videoId,
  title,
  play,
  length,
  poster,
}: {
  videoId: string;
  title: string;
  play: string;
  length: string;
  poster: { src: string; alt: string; width: number; height: number };
}) {
  const [on, setOn] = useState(false);

  if (on) {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-[1.5rem] bg-midnight md:rounded-[2rem]">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="h-full w-full border-0"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        setOn(true);
        track("event_recap_play");
      }}
      className="group relative block aspect-video w-full overflow-hidden rounded-[1.5rem] text-left md:rounded-[2rem]"
    >
      <img src={poster.src} alt={poster.alt} width={poster.width} height={poster.height} loading="lazy" decoding="async" className="gc-img-zoom h-full w-full object-cover" />
      <span aria-hidden="true" className="absolute inset-0 bg-midnight/25" />
      <span className="gc-press absolute bottom-4 left-4 flex items-center gap-4 rounded-full bg-white py-2.5 pl-2.5 pr-6 text-midnight md:bottom-8 md:left-8">
        <span aria-hidden="true" className="grid h-12 w-12 place-items-center rounded-full bg-gold md:h-14 md:w-14">
          <svg viewBox="0 0 16 16" className="ml-0.5 h-5 w-5" fill="currentColor">
            <path d="M4 2.5v11l9.5-5.5z" />
          </svg>
        </span>
        <span>
          <span className="block font-display text-lg font-extrabold tracking-[-0.02em]">{play}</span>
          <span className="block text-sm text-ink">{length}</span>
        </span>
      </span>
    </button>
  );
}
