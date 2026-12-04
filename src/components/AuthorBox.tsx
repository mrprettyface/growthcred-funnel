import { Link, useLocation } from "react-router-dom";
import { FOUNDER } from "../lib/home";
import { linkPhrase } from "./PhraseLink";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "2026-09-24" -> "24 September 2026", without the locale APIs (server and browser must agree). */
export const longDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

/** Who wrote this page and when. scripts/verify-human-layer.mjs looks for exactly this markup. */
export function Byline({
  date,
  label = "Published",
  dark = false,
  onGold = false,
  className = "",
}: {
  date: string;
  label?: string;
  dark?: boolean;
  onGold?: boolean;
  className?: string;
}) {
  const tone = onGold
    ? "text-midnight/75 [&_a]:font-semibold [&_a]:text-midnight"
    : dark
      ? "text-cream/55 [&_a]:text-cream"
      : "text-muted [&_a]:text-midnight";
  return (
    <p className={`text-sm ${tone} ${className}`}>
      By <Link to="/about">{FOUNDER.name}</Link> · {label} <time dateTime={date}>{longDate(date)}</time>
    </p>
  );
}

/** Experience and authorship, stated plainly, at the end of every article. */
export function AuthorBox({ className = "" }: { className?: string }) {
  const here = useLocation().pathname;
  return (
    <aside aria-label="About the author" className={`gc-bento-rise flex flex-col gap-5 rounded-[2rem] border border-midnight/10 bg-white p-7 md:p-8 sm:flex-row sm:items-center ${className}`}>
      <img src="/images/phila-event-640.webp" width="640" height="853" alt="Phila Ngwenya, founder of GrowthCred" loading="lazy" decoding="async" className="h-28 w-24 shrink-0 rounded-2xl object-cover object-top" />
      <div>
        <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted">About the author</p>
        <p className="mt-1 font-display text-xl font-extrabold tracking-[-0.03em] text-midnight">
          <Link to="/about" className="no-underline hover:text-gold">{FOUNDER.name}</Link>
        </p>
        <p className="mt-1 text-sm text-muted">{FOUNDER.title}</p>
        <p className="mt-3 text-sm leading-relaxed text-ink">
          {FOUNDER.credentials.map((line, i) => (
            <span key={line}>
              {i > 0 ? " " : null}
              {here === "/private-ai" ? line : linkPhrase(line, "private AI", "/private-ai")}
            </span>
          ))}
        </p>
      </div>
    </aside>
  );
}
