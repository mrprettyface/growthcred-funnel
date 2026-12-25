# GrowthCred — Brand & Conversion Guide (BRAND.md)

**Last updated:** 25 Dec 2026 (draft for Phila's review — no deploy without Phila's yes)
**Purpose:** Single source of truth for any AI (Claude Code, Codex, Grok Bot) editing `growthcred.co.za` (`mrprettyface/growthcred-funnel` / `/workspace/gcf-fix`) so every page, hero variant, and section stays on-brand and conversion-first.

---

## 1. Visual Identity (Existing Tokens — Do Not Invent New Ones)
- **Primary dark:** Midnight `#1a1a24`
- **Single accent:** Gold `#c8a04a` (soft gold `#dab963` / `#f2c86e`)
- **Light surfaces:** Cream `#e8e0d0`, Paper `#faf9f6`
- **Typography:** Manrope (headings), DM Sans (body), DM Mono (small labels/tags)
- **Motion:** GSAP, Lenis, Motion (already installed, free). Always provide a complete static `prefers-reduced-motion` path; never gate content or the Apply CTA behind animation or JS.
- **Clarity beats decoration:** High contrast, generous whitespace, scannable above the fold on both desktop and mobile.

---

## 2. Positioning Stance (Updated 25 Dec 2026)
- **What we sell:** Complete, owned AI operating pipelines built around a business's real workflow — where private AI handles the heavy routine execution and **the owner / licensed specialists keep the final sign-off and client relationships**.
- **What we are NOT:** Standalone "AI gadgets" (generic chatbots, toy widgets, rented SaaS wrappers) and **never** a "replace your staff" pitch. In South Africa (CCMA labour law and tight-knit SME teams), frame every outcome as **multiplying capacity without adding headcount**, never firing people.
- **Private / owned AI:** Runs on the client's own rules, documents, and equipment — their intelligence stays in the building, with no per-seat SaaS rent.
- **Africa footprint:** GrowthCred (Pty) Ltd, Rosebank, Johannesburg (Reg. 2026/229279/07), serving South African and African business owners.

---

## 3. Core Offer Ladder (Post-Audit Pipelines)
Front door: **AI Work Audit** (map the real workflow first; we tell you honestly if it's "not yet").
Three modular pipelines installed after the audit — each explicitly naming what AI prepares and where humans sign off:
1. **Company Brain** — Your team queries your own files, SOPs, and rules when you are out and gets your answer. You control what's in the brain.
2. **Quote Engine** — Drafts accurate quotes from your own pricing sheets and rules. You still approve before it goes out.
3. **New Hire Trainer** — New staff learn the job from your real playbooks, not your calendar. You still sign off on readiness.

*(Do not display setup fees, retainers, or unapproved pricing on the landing page.)*

---

## 4. Hero Conversion Formula (Above the Fold, Desktop & Mobile)
1. **Target buyer callout:** Name the exact buyer (South African business owners and specialist firms where quotes, onboarding, and client work still bottleneck on the owner or senior staff).
2. **Outcome headline:** Sell the destination, not features or tools.
3. **Short subtext:** Join story beats with **"but"** and **"therefore"**, never "and then". Speak in the owner's own pain words (wearing every hat, being the bottleneck).
4. **Three "withouts" (no invented numbers):**
   - Built on your own private system
   - Set up for you around your actual workflow
   - Your data stays in the building
5. **One primary CTA:** `Apply for an AI Work Audit` → `/call` (thumb-friendly on mobile; existing form + optional `VITE_SCHEDULER_URL`, no new paid booking app).
6. **Proof right below the fold:** Only stories/proof already published on `/stories`.

---

## 5. Voice & Hard Rules
- Follow `docs/editorial/VOICE.md` and `CLAUDE.md` in the repo.
- Short sentences, plain words, "you" and "I". Sell the destination.
- **NEVER** invent numbers, prices, timelines, conversion lifts, or quotes.
- **NEVER** name K Force, Sandile, or any unapproved client publicly.
- If the published guarantee stays on `/`, use this exact wording only: *"If the Command Core doesn't give you back at least 20% of your week, the engagement is on us."*
- **Split-test rule:** Judge every homepage or hero test by **qualified applications and booked calls**, never by bounce rate or clicks alone.
- **Deploy rule:** Never merge to `main`, push to production, or run cPanel deploy without Phila's explicit approval after reviewing a preview/recording.
