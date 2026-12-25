import { applyEntry } from "../lib/applyFunnel";
import { useEffect } from "react";
import { CheckList } from "../components/ui";
import { Bento, Tile } from "../components/bento";
import { ApplicationForm } from "../components/ApplicationForm";
import { track } from "../lib/analytics";

export default function CallPage() {
  useEffect(() => track("call_view", { ...applyEntry() }), []);
  const scheduler = import.meta.env.VITE_SCHEDULER_URL;

  return (
    <div className="bg-paper">
      {/* ---- Bento (22 Nov 2026): the same words and the same form, laid out
          like the homepage. The form still sits first on the right, so whoever
          clicked "Apply" can send it without scrolling. ---- */}
      <section className="mx-auto w-[min(1240px,calc(100%-1.5rem))] pb-6 pt-5 md:pt-8">
        <Bento>
          <Tile tone="gold" className="gc-hero-settle max-md:!p-4 flex flex-col justify-center overflow-visible text-center lg:col-span-7 lg:px-12 lg:py-14 lg:text-left">
            <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-midnight/70">GrowthCred</p>
            <h1 className="mx-auto mt-1 md:mt-4 max-w-[14ch] text-[length:clamp(2.25rem,5.4vw,4.5rem)] leading-[1.2] text-midnight lg:mx-0">
              Request{" "}
              <span className="gc-pill-reveal inline-block rounded-[0.5rem] bg-white px-[0.2em] py-[0.04em]">
                a call
              </span>
            </h1>
            <p className="mx-auto mt-2 md:mt-6 max-w-[46ch] text-base leading-snug md:text-lg text-midnight/85 lg:mx-0">
              We’ll call or WhatsApp you to discuss the job, what we can build and how we price it.
            </p>
            <p className="mx-auto mt-4 hidden max-w-[50ch] text-midnight/75 lg:mx-0 lg:block">
              Start with one task that keeps coming back to you. A short description is enough. Please leave out client details.
            </p>
          </Tile>
          <div className="gc-hero-rise min-w-0 lg:col-span-5 [&>div]:rounded-[2rem] [&>form]:h-full [&>form]:rounded-[2rem] [&>form]:shadow-none">
            <ApplicationForm schedulerUrl={scheduler} />
          </div>

          {/* What the engagement includes */}
          <Tile tone="night" rise={0} className="flex flex-col lg:col-span-7 lg:row-span-2 lg:p-12">
            <h2 className="text-3xl text-cream">What happens on the call?</h2>
            <p className="mt-5 leading-relaxed text-cream/90">Think of the last time work stopped because your team needed you. We’ll look at what they could do themselves and what still needs your approval.</p>
            <p className="mt-4 leading-relaxed text-cream/90">If the job suits private AI, we’ll explain what we’d need to build and how we’d measure the time you get back.</p>
          </Tile>
          <Tile tone="white" rise={1} className="lg:col-span-5">
            <h3 className="text-xl text-midnight">Is this the right call for me?</h3>
            <CheckList className="mt-5" items={["You have a team that relies on you for routine decisions.", "You want us to build and maintain the system."]} />
            <p className="mt-5">Prefer to learn it yourself? <a className="underline" href="/workshop">See the workshop</a>.</p>
            <p className="mt-3">Training a department? <a className="underline" href="/corporate-ai-training#enquire">Request a team proposal</a>.</p>
          </Tile>
        </Bento>
      </section>
      <div className="h-12 md:h-20" />
    </div>
  );
}
