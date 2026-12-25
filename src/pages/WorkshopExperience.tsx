import { useEffect } from "react";
import { Section, Eyebrow, Faint, Faq, CheckList, ButtonLink, VideoSlot } from "../components/ui";
import { CostCalculator } from "../components/CostCalculator";
import { SevenLevels } from "../components/SevenLevels";
import { SocialSection } from "../components/SocialSection";
import { DayScene, GuaranteeScene } from "../components/DayScenes";
import { SmoothScroll } from "../components/webinar/SmoothScroll";
import { ProgressRail } from "../components/webinar/ProgressRail";
import { HoursScene } from "../components/webinar/HoursScene";
import { ImageBreak } from "../components/webinar/ImageBreak";
import { Beat } from "../components/webinar/Beat";
import { CardStack } from "../components/webinar/CardStack";
import { CtaBand } from "../components/webinar/CtaBand";
import { LiveDemo } from "../components/webinar/LiveDemo";
import ScrollFloat from "../components/reactbits/ScrollFloat";
import ClickSpark from "../components/reactbits/ClickSpark";
import { TiltPhoto } from "../components/webinar/TiltPhoto";
import { WORKSHOP_EVENT, PROOF, seatsLeft } from "../lib/workshopEvent";
import { track } from "../lib/analytics";
import { useReducedMotion, useIsMobile } from "../lib/motion";
import { linkPhrase } from "../components/PhraseLink";
import { OfferFigures } from "../components/article/ArticleFigures";

/**
 * THE MONEY PAGE, as an experience — running at /workshop while the original
 * keeps serving / untouched.
 *
 * Same argument and the same locked headline as the live page. What changes is
 * that it is walked rather than read: your week counted out one line at a time,
 * the cost worked out on your own numbers, the day arriving as a pile of cards.
 *
 * The ask is different from the webinar's. There is no seat to book here — the
 * conversion is the checkout, so every band links to /checkout rather than
 * opening a dialog.
 *
 * The rules from the webinar build carry over unchanged, and the gates enforce
 * them on this file too: no scroll-driven blur, no layout reads in scroll
 * handlers, a plain branch under reduced motion, 44px targets, 12px type.
 */

/**
 * Order matters more than any line here. Pain before objection-handling: the
 * demo answers "why hasn't ChatGPT already fixed this for me?", which nobody
 * asks until they have accepted they have a problem. So the week, then the
 * number, and only then the demo.
 */
const SCENES = [
  { id: "hero", label: "The promise" },
  { id: "week", label: "Your week" },
  { id: "cost", label: "The cost" },
  { id: "demo", label: "The real reason" },
  { id: "levels", label: "The ladder" },
  { id: "who", label: "Is this you?" },
  { id: "day", label: "The day" },
  { id: "walk", label: "What you get" },
  { id: "guarantee", label: "The guarantee" },
  { id: "host", label: "Who runs it" },
  { id: "close", label: "Book it" },
];

const BLOCKS = [
  {
    t: "Find your 10 hours",
    b: "We map where your week actually goes. Not a vague “I’m busy”, but the real list: the tasks you repeat, the questions you answer twice, the work only you can do because it all lives in your head.",
    h: "the guessing. You leave this hour knowing precisely what is getting fixed.",
  },
  {
    t: "Build your business a brain",
    b: "One place that holds everything about your business: how you work, who your clients are, what you sell, how you say it. From now on you never re-explain yourself to a tool again.",
    h: "repeating yourself. The re-typing, the re-briefing, the starting from scratch.",
  },
  {
    t: "Wire the brain to a worker",
    b: "We connect that brain to an AI that can actually do the work. It loads your whole business the moment you open it, so every task starts with full context instead of a blank page.",
    h: "the setup tax you pay every single time you sit down to work.",
  },
  {
    t: "Put it to work in front of you",
    b: "This is where you feel it. You run a real task live: research, a first draft, a follow-up, whatever eats your week. Compare the draft with your usual process, check its accuracy and measure the time it saves.",
    h: "the manual grind. Research, first drafts, the busy work that never needed you.",
  },
  {
    t: "Make it work while you sleep",
    b: "You set up a routine that runs overnight, so you wake to work already moving instead of a to-do list you have to kickstart. Every day it starts further ahead than the last.",
    h: "the blank Monday morning. You stop being the thing that has to start everything.",
  },
  {
    t: "Lock in the rhythm",
    b: "We turn all of it into a simple daily rhythm you can keep. You leave with the systems live, not a folder of notes and good intentions.",
    h: "the risk of going home and never using it.",
  },
];

/** The ask on this page is the checkout, not a dialog. */
function BuyButton({ className }: { className?: string }) {
  return (
    <ButtonLink to="/checkout" className={className}>
      Book the workshop · R990 <span aria-hidden="true">&#8599;</span>
    </ButtonLink>
  );
}

/**
 * A price with no reason attached reads as either low value or bait. R990 is
 * the founding rate held against R1 950 — see the note in lib/offers.ts.
 */
const FOUNDING = "Online workshop · R990 · Details confirmed on registration";
const GUARANTEE_NOTE = "One day · Get the 10 hours back or you don’t pay";
const OUTCOME_NOTE = "One day · Ten hours a week · Built online";

export default function WorkshopExperience() {
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();
  useEffect(() => track("workshop_view", { variant: "experience" }), []);

  return (
    <ClickSpark sparkColor="#c8a04a" sparkSize={9} sparkRadius={18} sparkCount={7} duration={420}>
      <SmoothScroll />
      <ProgressRail scenes={SCENES} />

      {/* ---------- 1. The promise, and the VSL ---------- */}
      {/* ---------- 1. The promise, the two doors, then the VSL ----------

          Ordered so a phone shows the whole argument before the first scroll:
          what you get, what it costs you to find out, and the two ways in. The
          format/price/tools panel is a disclosure, not a pitch — it sits under
          the video, where someone checking the terms will look for it, instead
          of between the promise and the button. */}
      <Section id="hero" dark className="pt-10 md:pt-16">
        <div className="mx-auto max-w-[860px] text-center">
          <Eyebrow dark>One-day online AI workshop · South Africa</Eyebrow>
          <h1 className="mx-auto mt-5 max-w-[14ch] text-4xl text-cream md:text-6xl lg:text-7xl">
            Bring a task you do <span className="text-gold">every week.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[48ch] text-lg text-cream/85 md:text-xl">
            {linkPhrase(
              "Build a repeatable way to draft proposals or follow-ups in one live online day. Bring a laptop and a safe example.",
              "proposals",
              "/ai-proposal-automation",
              "dark",
            )}
          </p>
        </div>

        {/* Both doors in one well, the paid day first and the free class
            underneath it. Someone who is not ready to pay has somewhere to go
            that is not the back button. */}
        <div className="mx-auto mt-8 flex max-w-[420px] flex-col gap-3 rounded-2xl border border-cream/20 p-4">
          <p className="text-sm text-cream">Session details follow registration. <a href="/contact" className="underline">Check dates and tool costs before paying.</a></p>
          <BuyButton className="w-full" />
          <ButtonLink to="/contact" variant="outline" className="w-full border-cream/30 text-cream">
            Ask about the next free class
          </ButtonLink>
        </div>
        <p className="mt-4 text-center font-mono text-[12px] uppercase tracking-[0.14em] text-cream/50">
          {GUARANTEE_NOTE}
        </p>

        <div className="mx-auto mt-10 max-w-[860px]">
          <VideoSlot slot="workshopVsl" label="workshop VSL video" />
        </div>

        <div className="mx-auto mt-7 grid max-w-[860px] gap-3 rounded-2xl border border-cream/20 p-5 text-sm text-cream sm:grid-cols-3" aria-label="Workshop details">
          <p><strong className="block text-gold">Format</strong>One day · Online</p><p><strong className="block text-gold">Price</strong>R990 founding rate</p><p><strong className="block text-gold">Session details</strong>Confirmed on registration</p>
          <p className="sm:col-span-3">Bring a laptop and a safe example of your work. Contact us to confirm required tools, any subscriptions and VAT treatment before paying.</p>
        </div>
      </Section>

      <Section className="py-8 md:py-10">
        <OfferFigures seed="workshop" captions={["One day, online", "Built with you", "Your real work"]} />
      </Section>

      {/* ---------- 2. Quick book ---------- */}
      <CtaBand
        tone="dark"
        line="You can read the rest of this, or you can book the day and read it while you wait."
        note={FOUNDING}
        action={<BuyButton className="shrink-0" />}
      />

      {/* ---------- 3. Your week and the problem, as one beat ----------
          These used to be two sections making the same point: feel the ten
          hours, then be told about the ten hours. The second telling killed the
          momentum the first one built. One section now. */}
      <Section id="week" className="py-8 pb-5 md:py-24 md:pb-10">
        <HoursScene />
        <div className="mx-auto mt-[8vh] max-w-[760px]">
          <Beat lead>
            <p className="max-w-[54ch] text-midnight">
              Every owner starts out doing everything. It works, right up until it doesn&rsquo;t.
            </p>
          </Beat>
          <Beat>
            <p className="max-w-[54ch]">
              You are not short on effort. You are short on hours. And the busy work has first claim
              on every one of them.
            </p>
          </Beat>
          <Beat>
            <p className="max-w-[54ch] border-l-2 border-gold pl-4 text-lg font-semibold text-midnight">
              Your business can only ever grow to the size of your week.
            </p>
          </Beat>
        </div>
      </Section>

      <ImageBreak
        src="/images/the-drain.jpg"
        alt="A business owner buried in admin at their desk"
        eyebrow="Right now"
        line="Every hour here is an hour not spent growing anything."
      />

      {/* ---------- 4. Their own number ---------- */}
      <Section id="cost" className="py-8 pb-5 md:py-24 md:pb-10">
        <div className="mx-auto mb-10 max-w-[46ch] text-center">
          <Eyebrow>The cost of staying stuck</Eyebrow>
          <h2 className="mt-4 text-3xl md:text-5xl">
            Work out what this <Faint>is already costing you.</Faint>
          </h2>
        </div>
        <CostCalculator />
      </Section>

      <CtaBand
        line="Start with one repetitive task. Measure the time before and after."
        note={FOUNDING}
        action={<BuyButton className="shrink-0" />}
      />

      {/* ---------- 5. Only now, the objection ----------
          "Why hasn't ChatGPT already fixed this for me?" is a question people
          ask after they accept the cost, not before. */}
      <Section id="demo" className="py-8 pb-5 md:py-24 md:pb-10">
        <LiveDemo />
      </Section>

      <CtaBand
        line="Closing that gap is the whole day. You build it, we guide it."
        note={GUARANTEE_NOTE}
        action={<BuyButton className="shrink-0" />}
      />

      {/* ---------- 6. The ladder, and where the day lands you ---------- */}
      <Section id="levels" className="py-8 md:py-24">
        <SevenLevels
          note={
            <div className="rounded-2xl border border-midnight/10 border-l-4 border-l-gold bg-white p-6 md:p-8">
              <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted">
                Where this day takes you
              </p>
              <p className="mt-3 max-w-[54ch] font-display text-xl font-extrabold tracking-[-0.03em] text-midnight md:text-2xl">
                From level two to level four, in one day.
              </p>
              <p className="mt-3 max-w-[58ch] text-ink">
                You arrive renting a tool that forgets you every morning. You leave with an asset
                you own &mdash; your business written down once, wired to a worker, running a
                routine overnight without you. That is levels three and four, built and live.
              </p>
              <p className="mt-3 max-w-[58ch] text-ink">
                Five, six and seven are a longer road, and they are not what you are buying here.
                What you are buying is the rung that gives you your week back.
              </p>
            </div>
          }
        />
      </Section>

      {/* ---------- 7. Who this is for, and who it isn't ---------- */}
      <Section id="who" dark className="py-8 pb-5 md:py-24 md:pb-10">
        <div className="mx-auto max-w-[760px]">
          <Eyebrow dark>Be honest with yourself here</Eyebrow>
          <h2 className="mt-5 text-3xl text-cream md:text-5xl">
            This is for you <Faint dark>if&hellip;</Faint>
          </h2>
          <CheckList
            dark
            className="mt-8 text-lg"
            items={[
              { icon: "owner", text: "You own the business, and you’re also still doing the work in it." },
              {
                icon: "bottleneck",
                text: "You have between 3 and 50 people, and you’re the bottleneck for most of them.",
              },
              {
                icon: "generic-ai",
                text: "You’ve tried ChatGPT, got something generic, and quietly went back to doing it yourself.",
              },
              { icon: "no-code", text: "You’re not technical, and you don’t plan to be." },
              {
                icon: "calendar",
                text: "You can give one full day to fixing this, laptop open, real work in hand.",
              },
            ]}
          />
          <Beat lead>
            <p className="max-w-[54ch] text-cream">
              If you can send a WhatsApp voice note, you can do this. The owners in our sessions do not need to be
              developers.
            </p>
          </Beat>
          <Beat>
            <p className="max-w-[56ch] text-cream/85">
              <span className="font-semibold text-cream">It&rsquo;s not for you if</span> you want
              AI to run your whole business while you sit on a beach. That is not real, and I am not
              going to pretend it is on the day.
            </p>
          </Beat>
          <Beat>
            <p className="max-w-[56ch] text-cream/85">
              It is also not for you if you cannot make the full day. Half a day gets you half a
              system, and half a system is the thing you already have.
            </p>
          </Beat>
        </div>
      </Section>

      <CtaBand
        tone="dark"
        line="If that is you, the next step is one day online."
        note={OUTCOME_NOTE}
        action={<BuyButton className="shrink-0" />}
      />

      {/* ---------- 8. The day itself ---------- */}
      <Section id="day" dark className="overflow-x-clip py-8 md:py-24">
        <div className="mx-auto mb-10 max-w-[46ch] text-center">
          <Eyebrow dark>What happens on the day</Eyebrow>
          <h2 className="mt-4 text-3xl text-cream md:text-5xl">
            You build it, <Faint dark>not just hear about it.</Faint>
          </h2>
          <p className="mx-auto mt-5 max-w-[54ch] text-cream/80">
            You walk in an operator. You walk out an owner, with the systems already running.
          </p>
        </div>

        <CardStack className="mx-auto max-w-[760px]" gap={isMobile ? "30vh" : "26vh"}>
          {BLOCKS.map((blk, i) => (
            <div
              key={blk.t}
              className="rounded-2xl border border-cream/15 bg-midnight-soft p-6 shadow-[0_24px_50px_rgba(0,0,0,0.5)] md:p-8"
            >
              <div className="flex items-start justify-between gap-6">
                <div className="min-w-0">
                  <span className="font-mono text-sm text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-2xl text-cream md:text-3xl">{blk.t}</h3>
                </div>
                {/* The drawing does the explaining before the paragraph does. */}
                <DayScene
                  index={i}
                  className="hidden h-24 w-32 shrink-0 text-cream/70 sm:block"
                />
              </div>
              <p className="mt-3 max-w-[52ch] text-cream/75">{blk.b}</p>
              <p className="mt-4 border-l-2 border-gold pl-3 text-sm text-cream">
                <span className="font-semibold">You hand over:</span> {blk.h}
              </p>
            </div>
          ))}
        </CardStack>

        <p className="mx-auto mt-8 max-w-[54ch] text-center text-lg font-medium text-cream">
          Start using your workflow that week and track the time you save. Results depend on your work and how you use the system.
        </p>
      </Section>

      {/* ---------- 9. What you leave with ---------- */}
      <Section id="walk" className="py-8 pb-5 md:py-24 md:pb-10">
        <div className="mx-auto mb-10 max-w-[46ch] text-center">
          <Eyebrow>Everything you walk away with</Eyebrow>
          <h2 className="mt-4 text-3xl md:text-5xl">What you walk away with.</h2>
        </div>
        <CheckList
          className="mx-auto max-w-[720px] text-lg"
          items={[
            {
              icon: "brain",
              text: linkPhrase(
                "Your business brain, built and live, so you never re-explain yourself to a tool again",
                "business brain",
                "/guides/business-brain",
              ),
            },
            {
              icon: "wired",
              text: "An AI worker wired to that brain, starting every task already knowing your business",
            },
            {
              icon: "handover",
              text: "Your first real tasks handed over on the day, with the hours coming off in front of you",
            },
            { icon: "moon", text: "An overnight routine that keeps work moving while you sleep" },
            {
              icon: "rhythm",
              text: "A simple daily rhythm that keeps the systems running long after you leave",
            },
            {
              icon: "book",
              text: "The workbook you build in, so you go home with everything documented, not half-remembered",
            },
            {
              icon: "people",
              text: "A group of other operators making the same shift, and the group that keeps going after the day ends",
            },
          ]}
        />
      </Section>

      {/* ---------- 10. Proof ----------
          Renders only when real operators have given a real figure and a real
          line, with permission. See src/lib/workshopEvent.ts. Nothing stands in
          for a person here. */}
      {PROOF.length > 0 && (
        <Section id="proof" className="py-8 pb-5 md:py-24 md:pb-10">
          <div className="mx-auto mb-10 max-w-[46ch] text-center">
            <Eyebrow>Proof</Eyebrow>
            <h2 className="mt-4 text-3xl md:text-5xl">It works for people like you.</h2>
          </div>
          <div className="mx-auto grid max-w-[900px] gap-4 md:grid-cols-3">
            {PROOF.map((entry) => (
              <div
                key={entry.name}
                className="rounded-2xl border border-midnight/10 bg-white p-6"
              >
                <p className="font-display text-3xl font-extrabold tracking-[-0.04em] text-gold">
                  {entry.figure}
                </p>
                <p className="mt-3 text-ink">&ldquo;{entry.quote}&rdquo;</p>
                <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.14em] text-muted">
                  {entry.name} &middot; {entry.company}
                </p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* ---------- 11. The guarantee ---------- */}
      <Section id="guarantee" dark className="py-8 text-center md:py-24">
        <Eyebrow dark>The guarantee</Eyebrow>
        {reduced ? (
          <h2 className="mx-auto mt-5 max-w-[18ch] text-3xl text-cream md:text-5xl">
            The 10 hours back, or you don&rsquo;t pay.
          </h2>
        ) : (
          <ScrollFloat
            containerClassName="mx-auto mt-5 max-w-[18ch]"
            textClassName="font-display text-3xl md:text-5xl font-extrabold tracking-[-0.04em] text-cream"
            scrollStart="center bottom+=40%"
            scrollEnd="center center"
          >
            The 10 hours back, or you don't pay.
          </ScrollFloat>
        )}
        <GuaranteeScene className="mx-auto mt-8 h-32 w-48 text-cream" />
        <div className="mx-auto mt-6 max-w-[60ch] space-y-4 text-left text-cream/85">
          <p>
            Show up, do the builds with us on the day, and use the systems for 30 days. If by day 30
            you have not clawed back at least 10 hours a week, email{" "}
            <a href="mailto:info@growthcred.co.za" className="text-gold underline">
              info@growthcred.co.za
            </a>{" "}
            and we refund you in full. No hoops, no &ldquo;prove it&rdquo; runaround.
          </p>
          <p>
            The window is 30 days from your workshop date. We refund the full price within 7
            business days.
          </p>
          <p>
            Your results depend on the workflows you choose and use. We help you build and test them
            during the workshop; the refund commitment above remains in place.
          </p>
        </div>
      </Section>

      {/* ---------- 12. Who runs it ---------- */}
      <Section id="host" className="py-8 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="mx-auto w-full max-w-[380px]">
            <TiltPhoto src="/images/phila-event.jpg" alt="Phila Ngwenya, Founder of GrowthCred" />
          </div>
          <div>
            <Eyebrow>Who runs the day</Eyebrow>
            <h2 className="mt-5 text-3xl md:text-4xl">Phila Ngwenya.</h2>
            <span className="mt-4 block font-mono text-xs uppercase tracking-[0.08em] text-gold">
              Founder &amp; CEO, GrowthCred
            </span>
            <Beat lead>
              <p className="max-w-[52ch] text-midnight">
                I help South African business owners remove the repetitive work that eats their week.
              </p>
            </Beat>
            <Beat>
              <p className="max-w-[52ch]">
                I do not just add AI tools. I build systems, in the right order, so your goals get
                met with less of your time and none of the guesswork.
              </p>
            </Beat>
            <p className="mt-4 font-mono text-xs text-midnight">
              Founder-led. Rosebank, Johannesburg. South African owned.
            </p>
          </div>
        </div>
      </Section>

      {/* ---------- 13. The hard details ----------
          Renders only once the date is set. Nobody can commit to "one day" with
          no day; an invented one would be worse. See src/lib/workshopEvent.ts. */}
      {WORKSHOP_EVENT && (
        <Section id="details" dark className="py-8 md:py-24">
          <div className="mx-auto max-w-[760px]">
            <Eyebrow dark>The day itself</Eyebrow>
            <h2 className="mt-5 text-3xl text-cream md:text-5xl">
              Here is exactly <Faint dark>where and when.</Faint>
            </h2>
            <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-cream/15 bg-cream/15 sm:grid-cols-2">
              {[
                ["Date", WORKSHOP_EVENT.date],
                ["Time", WORKSHOP_EVENT.time],
                ["Venue", WORKSHOP_EVENT.venue],
                [
                  "Seats",
                  seatsLeft() === 0
                    ? "Full — next date to be announced"
                    : `${seatsLeft()} of ${WORKSHOP_EVENT.seats} left`,
                ],
              ].map(([label, value]) => (
                <div key={String(label)} className="bg-midnight-soft px-6 py-5">
                  <dt className="font-mono text-[12px] uppercase tracking-[0.16em] text-cream/50">
                    {label}
                  </dt>
                  <dd className="mt-2 font-display text-xl font-extrabold tracking-[-0.03em] text-cream">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 font-mono text-[12px] uppercase tracking-[0.14em] text-cream/50">
              Guided online sessions. Everyone leaves with their systems built.
            </p>
          </div>
        </Section>
      )}

      <ImageBreak
        src="/images/the-outcome.jpg"
        alt="A calmer week, in control"
        eyebrow="The other side"
        line="A business that runs while you run it."
      />

      {/* ---------- 14. FAQ ---------- */}
      <Section className="py-8 md:py-24">
        <div className="mx-auto mb-10 max-w-[46ch] text-center">
          <Eyebrow>Questions</Eyebrow>
          <h2 className="mt-4 text-3xl md:text-5xl">Questions people actually ask.</h2>
        </div>
        <Faq
          items={[
            { mark: "when-where", q: "Where and when is the workshop?", a: "The workshop is online. Your session date, time and joining details are confirmed on registration. You do not need to travel to Johannesburg." },
            { mark: "tools", q: "Which tools and subscriptions do I need?", a: "Bring your laptop and a real task you can safely practise with. Contact us to confirm the tool list and any paid subscriptions before purchasing software. Tool costs are separate unless expressly included." },
            { mark: "done-for-you", q: "How is this different from done-for-you automation?", a: "The workshop teaches you to build and operate your first workflows. Our separate implementation service is scoped around your systems and team. You are not obliged to buy a later programme." },
            {
              mark: "price",
              q: "Why is it only R990?",
              a: "R990 is the current founding rate for the one-day online workshop. Session details are confirmed on registration. It is also the entry rung: the day gets your week back, and the deeper work is a separate, longer programme you are never obliged to take.",
            },
            {
              mark: "not-technical",
              q: "I’m not technical. Will I keep up?",
              a: "Yes. If you can use WhatsApp and a browser, you can do this. We build everything with you online, step by step, on your own laptop. Nobody leaves stuck.",
            },
            {
              mark: "youtube",
              q: "How is this different from watching AI videos on YouTube?",
              a: "YouTube teaches you what is possible. This gets it built. You leave with live systems running your actual work, not a playlist you will never finish.",
            },
            {
              mark: "industry",
              q: "Will this work for my industry?",
              a: "It works because it is built around your business, not a template. Whatever you do, the systems learn your work, your clients, and your voice.",
            },
            {
              mark: "diy",
              q: "Is it done for me, or do I do it myself?",
              a: "You build it, with us guiding every step. That is the point. You leave able to run and change it yourself.",
            },
            {
              mark: "bring",
              q: "What do I need to bring?",
              a: "Your laptop, and the real work you want off your plate. That is it.",
            },
            {
              mark: "after",
              q: "What happens after the day?",
              a: "You go home with the systems live and a simple daily rhythm to keep them running. You also stay in the operator group.",
            },
          ]}
        />
      </Section>

      {/* ---------- 15. Close ---------- */}
      <Section id="close" dark className="py-8 text-center md:py-24">
        <Eyebrow dark>A good first step</Eyebrow>
        <h2 className="mx-auto mt-5 max-w-[20ch] text-3xl text-cream md:text-5xl">
          Your time back <Faint dark>starts with one day.</Faint>
        </h2>
        <p className="mx-auto mt-5 max-w-[44ch] text-cream/80">
          The bill for doing nothing is already running. This is where it stops.
        </p>
        <div className="mt-8 flex justify-center">
          <BuyButton className="w-full sm:w-auto" />
        </div>
        <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.14em] text-cream/50">
          {FOUNDING}
        </p>
      </Section>

      {/* Insights & Content: the YouTube / LinkedIn cards, same as / */}
      <SocialSection />

      {/* Sticky CTA, mobile-first conversion aid */}
      <div className="sticky bottom-0 z-40 border-t border-midnight/10 bg-paper p-3 md:hidden">
        <BuyButton className="w-full" />
      </div>
    </ClickSpark>
  );
}
