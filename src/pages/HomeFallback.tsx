import { ApplyButton, HomeFooter, HomeHeader } from "../components/home/HomeChrome";
import { HERO, OFFER, MODULES, METHOD, GUARANTEE, CLOSE } from "../lib/home";

/**
 * Crash fallback for `/`. If Home ever throws, the visitor still lands on a
 * complete page that makes the same promise and reaches the same application.
 *
 * Every word comes from src/lib/home.ts, so it cannot drift from Home. It is
 * deliberately plain, with no chart and no animation, because a fallback must
 * not be able to fail the way its page did.
 */
const WRAP = "mx-auto w-[min(1120px,calc(100%-2.5rem))]";

export default function HomeFallback() {
  return (
    <>
      <HomeHeader />

      <section className="bg-paper py-12 text-midnight md:py-20">
        <div className={WRAP}>
          <p className="max-w-[46ch] font-medium">{HERO.buyer}</p>
          <h1 className="mt-4 max-w-[16ch] text-4xl text-midnight md:text-6xl">
            {HERO.headlineLead} <span className="cc-marker">{HERO.headlineMark}</span>
          </h1>
          <p className="mt-6 max-w-[50ch] text-lg text-ink">{HERO.sub}</p>
          <ul className="mt-5 space-y-2 font-semibold">
            {HERO.withouts.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <ApplyButton placement="hero" className="mt-8 w-full sm:w-auto">{HERO.cta}</ApplyButton>
        </div>
      </section>

      <section id="offer" className="bg-paper pb-16 md:pb-24">
        <div className={WRAP}>
          <h2 className="text-3xl md:text-5xl">{OFFER.heading}</h2>
          <p className="mt-5 max-w-[56ch] text-lg">{OFFER.lead}</p>
          <p className="mt-5 max-w-[56ch] text-lg">{MODULES.lead}</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {MODULES.items.map((item) => (
              <div key={item.name} className="rounded-3xl border border-midnight/10 bg-white p-7">
                <h3 className="text-2xl">{item.name}</h3>
                <p className="mt-4 text-ink"><strong>{MODULES.prepares}:</strong> {item.prepares}</p>
                <p className="mt-3 text-ink"><strong>{MODULES.approves}:</strong> {item.approves}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-we-work" className="bg-paper pb-16 md:pb-24">
        <div className={WRAP}>
          <h2 className="text-3xl md:text-5xl">{METHOD.heading}</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {METHOD.steps.map((step) => (
              <li key={step.t}>
                <h3 className="text-2xl">{step.t}</h3>
                <p className="mt-3 text-ink">{step.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-midnight py-16 text-center text-cream md:py-24">
        <div className={WRAP}>
          <p className="mx-auto max-w-[40ch] text-2xl font-semibold text-cream">{GUARANTEE.body}</p>
          <h2 className="mx-auto mt-14 max-w-[18ch] text-3xl text-cream md:text-5xl">{CLOSE.heading}</h2>
          <p className="mx-auto mt-4 max-w-[44ch] text-cream/75">{CLOSE.sub}</p>
          <div className="mt-8 flex justify-center">
            <ApplyButton placement="close" className="w-full sm:w-auto">{CLOSE.cta}</ApplyButton>
          </div>
        </div>
      </section>

      <HomeFooter />
    </>
  );
}
