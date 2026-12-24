import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "./ui";
import {
  BRAIN_QUESTIONS,
  EMPTY_ANSWERS,
  answeredCount,
  buildBrainMarkdown,
  clearDraft,
  isAnswered,
  loadDraft,
  saveDraft,
  sendBrainEmail,
  type BrainAnswers,
} from "../lib/brain";
import { captureLead } from "../lib/supabase";
import { track } from "../lib/analytics";

/**
 * The Business Brain builder: 15 short questions that assemble a paste-ready
 * context document, embedded inside the /brain bento page.
 */

type Phase = "intro" | "questions" | "result";

const emailOk = (v: string) => /.+@.+\..+/.test(v.trim());

export function BrainBuilder() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [answers, setAnswers] = useState<BrainAnswers>(EMPTY_ANSWERS);
  const [step, setStep] = useState(0);
  const [who, setWho] = useState({ name: "", email: "" });
  const [whoError, setWhoError] = useState("");
  const [emailState, setEmailState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [copied, setCopied] = useState(false);
  const [resumed, setResumed] = useState(false);
  const areaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const draft = loadDraft();
    if (draft && draft.step > 0 && draft.step < BRAIN_QUESTIONS.length) {
      const answered = BRAIN_QUESTIONS.filter((x) => draft.answers[x.id].trim()).length;
      if (answered > 0) {
        setAnswers(draft.answers);
        setStep(draft.step);
        setResumed(true);
      }
    }
  }, []);

  useEffect(() => {
    if (phase === "questions") saveDraft(answers, step);
  }, [answers, step, phase]);

  useEffect(() => {
    if (phase === "questions") areaRef.current?.focus();
  }, [step, phase]);

  const q = BRAIN_QUESTIONS[Math.min(step, BRAIN_QUESTIONS.length - 1)];
  const markdown = useMemo(() => buildBrainMarkdown(answers), [answers]);

  function start() {
    if (!who.name.trim() || !emailOk(who.email)) {
      setWhoError("Add your name and a working email so you can also send a copy to yourself.");
      return;
    }
    setWhoError("");
    void captureLead({ email: who.email.trim(), source: "brain_builder" });
    track("brain_start", { resumed });
    setPhase("questions");
  }

  function next() {
    if (!isAnswered(q, answers)) return;
    if (step >= BRAIN_QUESTIONS.length - 1) {
      track("brain_complete", { answered: answeredCount(answers) });
      clearDraft();
      setPhase("result");
      return;
    }
    setStep((s) => s + 1);
  }

  function back() {
    setStep((s) => Math.max(0, s - 1));
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      next();
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      track("brain_copy");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      areaRef.current?.select();
    }
  }

  function download() {
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "my-business-brain.md";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    track("brain_download");
  }

  async function emailMe() {
    if (emailState === "sending" || emailState === "sent") return;
    setEmailState("sending");
    track("brain_email_requested");
    const result = await sendBrainEmail(who.name, who.email, answers);
    setEmailState(result.ok ? "sent" : "error");
  }

  function startOver() {
    clearDraft();
    setAnswers(EMPTY_ANSWERS);
    setStep(0);
    setEmailState("idle");
    setPhase("intro");
  }

  if (phase === "intro") {
    return (
      <div className="rounded-[2rem] border border-midnight/10 bg-midnight p-6 text-cream shadow-[0_30px_80px_-40px_rgba(26,26,36,0.45)] md:p-10">
        <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-gold">
          Interactive worksheet &middot; 15 questions
        </p>
        <h2 className="mt-3 text-2xl text-cream md:text-4xl">
          Start your Business Brain <span className="text-gold">right here.</span>
        </h2>
        <p className="mt-4 max-w-[54ch] text-cream/80">
          Answer 15 short questions about your business. At the end you get one reusable brief that teaches ChatGPT, Claude, Copilot, or Gemini how you sell, price, and write.
        </p>
        <ul className="mt-5 grid gap-2 text-sm text-cream/70">
          <li>&rarr; Progress saves in your browser as you type.</li>
          <li>&rarr; Copy or download your Markdown file on the spot.</li>
          <li>&rarr; Keep client names, passwords, and ID numbers out of your answers.</li>
        </ul>

        <div className="mt-7 grid gap-4 rounded-2xl border border-cream/15 bg-white/[0.04] p-5 md:p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-1.5">
              <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-cream/70">
                Your name
              </span>
              <input
                type="text"
                autoComplete="name"
                className="rounded-xl border border-cream/20 bg-midnight px-4 py-3 text-base text-cream outline-none focus:border-gold"
                value={who.name}
                onChange={(e) => setWho((w) => ({ ...w, name: e.target.value }))}
                placeholder="Thabo"
              />
            </label>
            <label className="grid gap-1.5">
              <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-cream/70">
                Email address
              </span>
              <input
                type="email"
                autoComplete="email"
                className="rounded-xl border border-cream/20 bg-midnight px-4 py-3 text-base text-cream outline-none focus:border-gold"
                value={who.email}
                onChange={(e) => setWho((w) => ({ ...w, email: e.target.value }))}
                placeholder="you@yourbusiness.co.za"
              />
            </label>
          </div>
          {whoError && (
            <p role="alert" className="text-sm text-gold">
              {whoError}
            </p>
          )}
          <Button onClick={start} className="w-full">
            {resumed ? "Continue where I left off" : "Start the 15 questions"}{" "}
            <span aria-hidden="true">&#8594;</span>
          </Button>
          <p className="text-center font-mono text-[12px] text-cream/55">
            About five minutes. Plain answers beat polished ones.
          </p>
        </div>
      </div>
    );
  }

  if (phase === "questions") {
    const progress = ((step + (isAnswered(q, answers) ? 1 : 0)) / BRAIN_QUESTIONS.length) * 100;
    return (
      <div className="rounded-[2rem] border border-midnight/10 bg-midnight p-6 text-cream shadow-[0_30px_80px_-40px_rgba(26,26,36,0.45)] md:p-10">
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-gold">
            {q.part}
          </p>
          <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-cream/60">
            Question {q.num} of {BRAIN_QUESTIONS.length}
          </p>
        </div>
        <div
          role="progressbar"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-3 h-1.5 overflow-hidden rounded-full bg-cream/15"
        >
          <div
            className="h-full rounded-full bg-gold transition-[width] duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <h2 className="mt-8 text-2xl leading-snug text-cream md:text-3xl">{q.title}</h2>
        <p className="mt-3 max-w-[60ch] text-sm text-cream/70">{q.hint}</p>

        <textarea
          ref={areaRef}
          rows={4}
          value={answers[q.id]}
          onChange={(e) => setAnswers((a) => ({ ...a, [q.id]: e.target.value }))}
          onKeyDown={onKeyDown}
          maxLength={1200}
          placeholder={q.placeholder}
          className="mt-6 w-full resize-y rounded-2xl border border-cream/20 bg-white/[0.04] px-5 py-4 text-lg leading-relaxed text-cream outline-none placeholder:text-cream/35 focus:border-gold"
        />
        <p className="mt-2 font-mono text-[12px] text-cream/50">
          Enter to continue &middot; Shift+Enter for a new line
        </p>

        <div className="mt-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={back}
            disabled={step === 0}
            className="min-h-11 rounded-full border border-cream/25 px-5 font-body text-sm font-semibold text-cream/80 transition-colors hover:border-gold hover:text-gold disabled:pointer-events-none disabled:opacity-40"
          >
            &larr; Back
          </button>
          <div className="flex items-center gap-3">
            {q.optional && (
              <button
                type="button"
                onClick={next}
                className="min-h-11 px-3 font-mono text-[12px] uppercase tracking-[0.14em] text-cream/60 transition-colors hover:text-gold"
              >
                Skip
              </button>
            )}
            <Button onClick={next} disabled={!isAnswered(q, answers)}>
              {step >= BRAIN_QUESTIONS.length - 1 ? "Build my brain" : "Next"}{" "}
              <span aria-hidden="true">&#8594;</span>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[2rem] border border-midnight/10 bg-midnight p-6 text-cream shadow-[0_30px_80px_-40px_rgba(26,26,36,0.45)] md:p-10">
      <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-gold">
        Done &middot; {answeredCount(answers)} of {BRAIN_QUESTIONS.length} answered
      </p>
      <h2 className="mt-3 text-2xl leading-tight text-cream md:text-4xl">
        This is your Business Brain.{" "}
        <span className="text-gold">It already sounds like you.</span>
      </h2>
      <p className="mt-4 max-w-[60ch] text-cream/80">
        Copy everything below and paste it into your approved AI tool. From the next prompt on, it knows who you serve, how you price, and what never to guess.
      </p>

      <textarea
        ref={areaRef}
        readOnly
        value={markdown}
        rows={14}
        aria-label="Your Business Brain, ready to copy"
        className="mt-6 w-full resize-y rounded-2xl border border-cream/20 bg-white/[0.04] px-5 py-4 font-mono text-[13px] leading-relaxed text-cream/90 outline-none focus:border-gold"
      />

      <div className="mt-6 grid gap-3 md:grid-cols-3">
        <Button onClick={copy} className="w-full">
          {copied ? "Copied ✓" : "Copy my brain"}
        </Button>
        <Button variant="ghostLight" onClick={download} className="w-full">
          Download as .md <span aria-hidden="true">&#8595;</span>
        </Button>
        <Button
          variant="ghostLight"
          onClick={emailMe}
          className="w-full"
          disabled={emailState === "sending" || emailState === "sent"}
        >
          {emailState === "sending" ? "Sending…" : emailState === "sent" ? "Sent ✓" : "Email it to me"}
        </Button>
      </div>

      {emailState === "sent" && (
        <p role="status" className="mt-3 text-sm text-gold">
          Sent to {who.email} with instructions on where to paste it.
        </p>
      )}
      {emailState === "error" && (
        <p role="alert" className="mt-3 text-sm text-gold">
          Email did not send right now, so use Copy or Download above to save your file immediately.
        </p>
      )}

      <div className="mt-8 rounded-2xl border border-gold/40 bg-white/[0.04] p-5 md:p-6">
        <h3 className="text-lg text-cream md:text-xl">Where to paste it</h3>
        <ul className="mt-3 grid gap-2 text-sm text-cream/80">
          <li>
            <strong className="text-cream">ChatGPT:</strong> Settings &rarr; Personalization &rarr; Custom Instructions, or inside a Project.
          </li>
          <li>
            <strong className="text-cream">Claude:</strong> Project instructions.
          </li>
          <li>
            <strong className="text-cream">Copilot or Gemini:</strong> Saved instructions or workspace brief.
          </li>
        </ul>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-cream/15 pt-6">
        <p className="max-w-[44ch] text-sm text-cream/75">
          Want your whole team querying your files on private AI instead? Book a scoping call with us.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/call"
            className="inline-flex min-h-11 items-center rounded-full bg-gold px-5 text-sm font-semibold text-midnight no-underline hover:bg-gold-soft"
          >
            Book a Scoping Call
          </Link>
          <button
            type="button"
            onClick={startOver}
            className="min-h-11 px-2 font-mono text-[12px] uppercase tracking-[0.14em] text-cream/60 transition-colors hover:text-gold"
          >
            Start over
          </button>
        </div>
      </div>
    </div>
  );
}
