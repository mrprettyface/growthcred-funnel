import { Bento, ON_GOLD_BUTTON, Tile } from "../components/bento";
import { ButtonLink, PillLink } from "../components/ui";
import { PageScene } from "../components/PageScenes";

const BWRAP = "mx-auto w-[min(1240px,calc(100%-1.5rem))]";

export default function Playbook() {
  return (
    <div className="bg-paper">
      <section className={`${BWRAP} pb-16 pt-5 md:pb-24 md:pt-8`}>
        <Bento>
          <Tile tone="gold" className="gc-hero-settle flex flex-col justify-between lg:col-span-8 lg:px-12 lg:py-14">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-midnight/70">Free starter workflows</p>
              <h1 className="mt-4 max-w-[16ch] text-[length:clamp(2.25rem,5.2vw,4.25rem)] leading-[1.06] text-midnight">
                Free AI starter workflows you can use today.
              </h1>
              <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-midnight/85">
                Our downloadable packs are being prepared. You can use the free Business Brain builder and read our practical guides right now. No registration is needed to read them.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <PillLink to="/guides/business-brain" className={ON_GOLD_BUTTON}>
                  Read the business-context guide
                </PillLink>
                <ButtonLink
                  to="/brain"
                  variant="outline"
                  className="border-midnight/35 text-midnight hover:border-midnight hover:bg-white/50"
                >
                  Build your Business Brain
                </ButtonLink>
              </div>
            </div>
          </Tile>

          <Tile tone="night" className="gc-hero-frame flex items-center justify-center lg:col-span-4">
            <div aria-hidden="true" className="gc-scroll-float w-full max-w-[280px]">
              <PageScene path="/playbook" className="h-44 w-full text-cream/85 md:h-52" />
            </div>
          </Tile>

          <Tile tone="white" rise={0} className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center lg:col-span-12 lg:px-12">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-gold">Live introduction</p>
              <h2 className="mt-2 text-2xl text-midnight md:text-3xl">Prefer a live introduction?</h2>
              <p className="mt-3 max-w-[56ch] text-ink">
                Register for the next free online AI class. Session details are confirmed on registration.
              </p>
            </div>
            <PillLink to="/webinar" className="shrink-0">
              Register for the free class
            </PillLink>
          </Tile>
        </Bento>
      </section>
    </div>
  );
}
