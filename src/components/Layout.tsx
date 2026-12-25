import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { PillLink, cn } from "./ui";
import { BackToTop } from "./MotionCraft";
import { AnalyticsChoice } from "./AnalyticsChoice";
import { BrandIcon, type Brand } from "./BrandIcons";
import { trackApplyClick } from "../lib/applyFunnel";
import { APPLY_HREF, APPLY_LABEL } from "../lib/apply";
import { IMESSAGE_NUMBER, LINKEDIN_URL, whatsappUrl } from "../lib/contact";

/** Brand wordmark. Gold "Cred" + gold full stop, matching the current site. */
export function Brand({ dark = true }: { dark?: boolean }) {
  return (
    <Link
      to="/"
      className={cn(
        "font-display text-lg font-extrabold tracking-[-0.05em] no-underline",
        dark ? "text-cream" : "text-midnight",
      )}
    >
      Growth<span className="text-gold">Cred</span>
      <span className="text-gold">.</span>
    </Link>
  );
}

/**
 * The main nav (25 Dec 2026): three places on the homepage, and nothing else.
 * The menus that used to sit here are gone from the bar, not from the site.
 * Every page they listed is in FOOTER below, and /resources collects them.
 * scripts/verify-landing.mjs reads this array, so it must stay named NAV.
 */
const NAV = [
  { id: "offer", label: "Offer" },
  { id: "how-we-work", label: "How we work" },
  { id: "work", label: "Work" },
];

/**
 * The site header. Every page shares the wordmark and the three anchors; the
 * button is the page's one ask: the audit application almost everywhere,
 * "Register" on the workshop funnel.
 *
 * Plain links only, with no state and no menu button, so it works the same
 * with JavaScript off. Phones show the wordmark and the button. Off the
 * homepage the anchors are real page loads (/#offer), because the router does
 * not scroll to hashes.
 */
export function Header({
  cta,
  tone = "dark",
}: {
  cta?: { to: string; label: string };
  /** "light" over the homepage's white hero and light bento pages; dark on dark funnels. */
  tone?: "dark" | "light";
}) {
  const { pathname } = useLocation();
  const light = tone === "light";
  const resolvedCta = cta ?? (light ? { to: APPLY_HREF, label: APPLY_LABEL } : { to: "/checkout", label: "Register" });
  // /call is already the form: an action button there only pulls people away from it.
  const showCta = pathname !== "/call";

  return (
    /* Solid, not backdrop-blur: a blurred sticky bar re-rasterises on every
       scroll frame, which the mobile rules in STATUS.md forbid. */
    <header
      className={cn(
        "gc-header sticky top-0 z-50 border-b",
        light ? "border-midnight/10 bg-paper/95 text-midnight" : "border-cream/10 bg-midnight/95 text-cream",
      )}
    >
      <div className="mx-auto flex h-16 w-[min(1120px,calc(100%-1.5rem))] items-center justify-between gap-2 sm:w-[min(1120px,calc(100%-2.5rem))] sm:gap-5">
        <Brand dark={!light} />
        <nav className="hidden md:block" aria-label="Main">
          <ul className="flex items-center gap-8">
            {NAV.map((item) => (
              <li key={item.id}>
                <a
                  href={pathname === "/" ? `#${item.id}` : `/#${item.id}`}
                  className={cn(
                    "inline-flex min-h-11 items-center whitespace-nowrap text-[15px] font-medium no-underline transition-colors hover:text-gold",
                    light ? "text-midnight/80" : "text-cream/80",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {showCta && (
          <PillLink
            to={resolvedCta.to}
            size="sm"
            onClick={resolvedCta.to === APPLY_HREF ? () => trackApplyClick("header") : undefined}
            className="whitespace-nowrap px-4 text-[13px] max-sm:[&>span]:hidden sm:px-5 sm:text-sm"
          >
            {resolvedCta.label}
          </PillLink>
        )}
      </div>
    </header>
  );
}

/**
 * The footer is the site map a person can read: every service, industry,
 * market and article is one click from every page. Internal links are how
 * search engines learn what each page is about and how they relate.
 */
const FOOTER: { title: string; links: [string, string][] }[] = [
  {
    title: "Services",
    links: [
      ["/", "The Command Core"],
      ["/ai-consulting-south-africa", "AI consulting"],
      ["/ai-automation-south-africa", "AI automation"],
      ["/ai-proposal-automation", "Proposal automation"],
      ["/ai-follow-up-automation", "Follow-up automation"],
      ["/ai-admin-automation", "Admin automation"],
      ["/ai-training-south-africa", "AI training"],
      ["/private-ai", "Private AI"],
      ["/quote-engine", "Quote Engine"],
      ["/company-brain", "Company Brain"],
      ["/new-hire-trainer", "New Hire Trainer"],
      ["/corporate-ai-training", "Corporate AI training"],
      ["/workshop", "The one-day workshop"],
      ["/webinar", "Free online class"],
    ],
  },
  {
    title: "Industries",
    links: [
      ["/ai-for-financial-services", "Financial services"],
      ["/ai-for-law-firms", "Law firms"],
      ["/ai-for-waste-management", "Waste management"],
      ["/ai-for-beauty-and-cosmetics", "Beauty & cosmetics"],
      ["/ai-for-events", "Event companies"],
      ["/ai-training-for-bargaining-councils-statutory-bodies", "Councils and institutes"],
    ],
  },
  {
    title: "Where we work",
    links: [
      ["/ai-automation-johannesburg", "Johannesburg"],
      ["/ai-automation-south-africa", "South Africa"],
      ["/ai-automation-uk", "United Kingdom"],
      ["/ai-automation-united-states", "United States"],
      ["/ai-automation-australia", "Australia"],
      ["/ai-automation-africa", "Africa"],
    ],
  },
  {
    title: "Company",
    links: [
      ["/about", "About Phila"],
      ["/stories", "Client stories"],
      ["/shop", "Shop"],
      ["/guides/how-we-work-first-30-days", "How we work"],
      ["/resources", "AI guides"],
      ["/guides/ai-for-small-business-south-africa", "AI for small business SA"],
      ["/guides/cheaper-ai-without-sending-client-files", "Cheaper private AI"],
      ["/faq", "Buyer FAQ"],
      ["/quoting-uniforms-for-a-security-company", "Security uniform quotes"],
      ["/senior-dispatcher-on-leave", "Senior person on leave"],
      ["/playbook", "Free resources"],
      ["/toolkit", "Free AI toolkit"],
      ["/ai-implementation-guide", "AI implementation guide"],
      ["/guides/free-marketing-tools-before-you-buy", "Free marketing tools"],
      ["/tools/admin-time-calculator", "Admin time calculator"],
      ["/tools/quotation-template-south-africa", "Quotation template (SA)"],
      ["/tools/ai-seat-cost-calculator", "AI seat cost calculator"],
      ["/tools/popia-ai-policy-template", "POPIA AI policy template"],
      ["/brain", "Business Brain builder"],
      ["/data-and-security", "Data & security"],
      ["/contact", "Contact"],
    ],
  },
];

/** Every way to reach us, as logos, in the footer of every page. */
const SOCIAL: { name: Brand; href: string; label: string }[] = [
  { name: "whatsapp", href: whatsappUrl("Hi GrowthCred, I'd like to speak to a specialist."), label: "WhatsApp GrowthCred" },
  { name: "imessage", href: `sms:+${IMESSAGE_NUMBER}`, label: "iMessage or text GrowthCred" },
  { name: "linkedin", href: LINKEDIN_URL, label: "GrowthCred on LinkedIn" },
  { name: "youtube", href: "https://www.youtube.com/@PhilaNgwenyagrowth", label: "GrowthCred on YouTube" },
  { name: "email", href: "mailto:info@growthcred.co.za", label: "Email GrowthCred" },
];

/** Shared floating WhatsApp button so bare pages (like /toolkit) match the rest of the site. */
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl("Hi GrowthCred, I found you through your website and have a question.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message GrowthCred on WhatsApp"
      title="Message GrowthCred on WhatsApp"
      className="gc-press fixed bottom-24 right-4 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#075e54] text-white shadow-[0_8px_28px_rgba(0,0,0,0.28)] transition-transform duration-200 hover:scale-105 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-gold md:bottom-6 md:right-6 md:h-auto md:w-auto md:gap-3 md:rounded-full md:px-5 md:py-3"
    >
      <BrandIcon name="whatsapp" className="h-6 w-6" />
      <span className="sr-only md:not-sr-only">Ask us a question</span>
    </a>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto w-[min(1120px,calc(100%-2.5rem))] py-12">
      <div className="flex flex-wrap items-start justify-between gap-10 border-t border-midnight/10 pt-7">
        <div>
          <Brand dark={false} />
          <p className="mt-2.5 font-mono text-[12px] leading-relaxed text-muted">
            GrowthCred (Pty) Ltd &middot; Reg. 2026/229279/07
            <br />
            Rosebank, Johannesburg &middot; &copy; 2026
          </p>

          {/* Social, carried over from the previous site */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {SOCIAL.map((c) => (
              <a
                key={c.name}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener" : undefined}
                aria-label={c.label}
                title={c.label}
                className="grid h-11 w-11 place-items-center rounded-full border border-midnight/10 bg-white text-midnight transition hover:border-gold"
              >
                <BrandIcon name={c.name} className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
        <nav aria-label="Footer" className="grid w-full max-w-3xl grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
          {FOOTER.map((col) => (
            <div key={col.title}>
              <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted">{col.title}</p>
              <ul className="mt-4 space-y-1">
                {col.links.map(([to, label]) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="inline-flex min-h-9 items-center text-sm text-midnight no-underline hover:text-gold"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-midnight/10 pt-6 font-mono text-[12px] uppercase tracking-[0.14em]">
        <a href="mailto:info@growthcred.co.za" className="inline-flex items-center gap-2 text-midnight no-underline hover:text-gold">
          <BrandIcon name="email" className="h-4 w-4" /> info@growthcred.co.za
        </a>
        <Link to="/terms" className="text-midnight no-underline hover:text-gold">Terms</Link>
        <Link to="/privacy" className="text-midnight no-underline hover:text-gold">Privacy</Link>
        <Link to="/refunds" className="text-midnight no-underline hover:text-gold">Refunds</Link>
      </div>
      <AnalyticsChoice />
      <BackToTop />
      <WhatsAppFloat />
    </footer>
  );
}

export function Layout({
  children,
  bare = false,
  tone = "dark",
  cta,
}: {
  children: ReactNode;
  bare?: boolean;
  tone?: "dark" | "light";
  cta?: { to: string; label: string };
}) {
  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:p-4">Skip to content</a>
      {!bare && <Header tone={tone} cta={cta} />}
      <main id="main-content">{children}</main>
      {!bare && <Footer />}
    </>
  );
}
