import { useEffect, type CSSProperties } from "react";
import { Bento, Sticker, Tile, tileClass } from "../components/bento";
import { ContactForm } from "../components/ContactForm";
import { PageScene } from "../components/PageScenes";
import { track } from "../lib/analytics";
import { IMESSAGE_DISPLAY, IMESSAGE_NUMBER, LINKEDIN_URL, WHATSAPP_DISPLAY, whatsappUrl } from "../lib/contact";
import { BrandIcon, type Brand } from "../components/BrandIcons";

const BWRAP = "mx-auto w-[min(1240px,calc(100%-1.5rem))]";

const CHANNELS: {
  brand: Brand;
  kicker: string;
  title: string;
  body: string;
  action: string;
  href: string;
  external?: boolean;
}[] = [
  {
    brand: "whatsapp",
    kicker: "Fastest",
    title: `WhatsApp ${WHATSAPP_DISPLAY}`,
    body: "Good for quick questions and anything urgent. Usually answered the same working day.",
    action: "Open WhatsApp",
    href: whatsappUrl("Hi GrowthCred, I have a question and would like to speak to a specialist."),
    external: true,
  },
  {
    brand: "imessage",
    kicker: "Not on WhatsApp?",
    title: `iMessage ${IMESSAGE_DISPLAY}`,
    body: "iMessage from an iPhone or Mac, or a plain text message from any phone.",
    action: "Send a message",
    href: `sms:+${IMESSAGE_NUMBER}`,
  },
  {
    brand: "linkedin",
    kicker: "On LinkedIn",
    title: "Message us on LinkedIn",
    body: "Open the profile and tap Message. Useful if you would rather keep it professional.",
    action: "Open LinkedIn",
    href: LINKEDIN_URL,
    external: true,
  },
  {
    brand: "email",
    kicker: "Prefer email?",
    title: "info@growthcred.co.za",
    body: "Write to us directly and it lands in the same inbox — you will still get a reply within one business day.",
    action: "Write an email",
    href: "mailto:info@growthcred.co.za",
  },
];

/**
 * /contact — the front door for anything that is not a funnel step. The form
 * auto-responds by email the moment it is submitted (see
 * supabase/functions/contact-autoresponder), and the direct channels stay for
 * people who would rather just talk.
 */
export default function ContactPage() {
  useEffect(() => track("contact_view"), []);

  return (
    <div className="bg-paper">
      <section className={`${BWRAP} pb-16 pt-5 md:pb-24 md:pt-8`}>
        <Bento>
          <Tile tone="gold" className="gc-hero-settle flex flex-col justify-between overflow-visible lg:col-span-7 lg:px-12 lg:py-14">
            <Sticker
              i={0}
              tone="night"
              shape="circle"
              className="-top-5 right-4 hidden rotate-[10deg] sm:block lg:-right-3"
              chipClassName="h-24 w-24 text-sm"
            >
              One business day
            </Sticker>
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-midnight/70">Contact</p>
              <h1 className="mt-4 max-w-[14ch] text-[length:clamp(2.25rem,5.4vw,4.5rem)] leading-[1.2] text-midnight">
                Talk to a real person.{" "}
                <span className="gc-pill-reveal inline-block rounded-[0.5rem] bg-white px-[0.2em] py-[0.04em]">
                  Get a real reply.
                </span>
              </h1>
              <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-midnight/85">
                Questions about the Command Core, corporate training, the workshop, or whether Done For You is a fit — send it here. We&rsquo;ll respond using the contact details you provide.
              </p>
            </div>
            <div aria-hidden="true" className="mt-8 w-44 text-midnight">
              <PageScene path="/contact" className="h-28 w-full text-midnight" />
            </div>
          </Tile>

          <div className="gc-hero-rise min-w-0 lg:col-span-5">
            <ContactForm id="contact-form" className="h-full rounded-[2rem] shadow-none" />
          </div>

          {CHANNELS.map((c, i) => (
            <a
              key={c.title}
              href={c.href}
              target={c.external ? "_blank" : undefined}
              rel={c.external ? "noopener noreferrer" : undefined}
              style={{ "--i": i } as CSSProperties}
              className={tileClass(
                "white",
                "cc-card gc-bento-rise gc-press group flex flex-col justify-between no-underline hover:border-gold/60 lg:col-span-3 md:p-7",
              )}
            >
              <div>
                <BrandIcon name={c.brand} className="h-8 w-8 text-midnight" />
                <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.14em] text-muted">{c.kicker}</p>
                <h2 className="mt-2 text-xl text-midnight group-hover:text-gold">{c.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink">{c.body}</p>
              </div>
              <p className="mt-5 font-body text-sm font-semibold text-gold">
                {c.action} <span aria-hidden="true" className="gc-arrow gc-arrow-ne">&#8599;</span>
              </p>
            </a>
          ))}
        </Bento>
      </section>
    </div>
  );
}
