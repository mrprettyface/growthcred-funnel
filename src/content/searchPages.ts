import type { HeroPhotoSpec } from "../components/bento";
import { SITUATION_PAGES } from "./situationPages";
import { TRAINING_PAGES } from "./trainingGuides";
import { applyGeminiOverlay } from "./geminiOverlay";

/** One existing phrase inside a heading or paragraph, linked without rewriting the sentence. */
export type PhraseAnchor = { phrase: string; href: string };
export type SearchSection = {
  title: string;
  paragraphs: string[];
  items?: string[];
  mark?: "price" | "industry" | "diy";
  /** Link `phrase` inside the heading. The heading words stay the same. */
  titleLink?: PhraseAnchor;
  /** Link `phrase` inside `paragraphs[index]`. Several anchors may share an index. */
  links?: ({ index: number } & PhraseAnchor)[];
  /** Link `phrase` inside `items[index]`. */
  itemLinks?: ({ index: number } & PhraseAnchor)[];
  /** A comparison table. Cells are labels, not sentences. */
  table?: { caption: string; headers: string[]; rows: string[][] };
  /**
   * Caption slot for this section's drawing. Empty until the rewrite lands.
   * The layout uses the existing drawing caption until this is set.
   */
  figureCaption?: string;
  /**
   * Becker 1-2 body slot. When set, the layout shows these four lines
   * instead of `paragraphs`.
   */
  points?: { problem: string[]; fix: string[] };
  /** The one line to bold in the section. */
  line?: string;
  /** Drawing for this section when the rewrite names one. */
  figure?: { name: string; alt: string; caption: string; motion?: "pointer" | "bubble" | "ring" };
};
/** First-screen copy slots. Empty until a page's rewrite lands. The layout falls back to the current intro, answer and lessons. */
export type ArticleSlots = {
  /** Pain hook. Falls back to `intro` (first sentence when there is no answer). */
  pain?: string;
  /** The way out. Falls back to `answer`, then the rest of `intro`. */
  wayOut?: string;
  /** The single "You'll learn" line, paired with `get`. */
  learn?: string;
  /** The single "You'll get" line. */
  get?: string;
  /** Two "You'll learn" lines, when the copy has no separate "You'll get". */
  learnItems?: [string, string];
  /** Replaces the shared why-listen paragraph on this page. */
  why?: string;
  /** Named read time from the copy. Falls back to a count of the words. */
  minutes?: number;
  /** One or two factual sentences that answer the page. Not the standfirst. */
  quickAnswer?: string;
  /** At most two soft mentions. Each one can link a phrase that is already in the sentence. */
  mentions?: { text: string; phrase?: string; href?: string }[];
  /** Hero drawing when the rewrite names one. The first screen does not animate it. */
  hero?: { name: string; alt: string; caption: string };
};
export type StoryImage = { src: string; alt: string; width: number; height: number; caption?: string };
export type SearchPage = {
  path: string; title: string; description: string; heading: string; intro: string;
  /** Link one existing phrase in the intro. The intro words stay the same. */
  introLink?: PhraseAnchor;
  kind: "service" | "guide" | "about" | "hub" | "tool" | "story" | "situation";
  sections: SearchSection[]; related: string[];
  /** Client stories: the words a client actually used, and who said them. */
  quote?: { text: string; by: string };
  /** Real photographs and screenshots supplied by Phila. */
  images?: StoryImage[];
  /** ISO date first published, where it differs from REVIEWED. */
  published?: string;
  /** ISO date of the last material edit. Sitemap lastmod and article:modified_time. */
  updated?: string;
  /** A 40–60 word answer under the heading. Same words a person and a crawler should quote. */
  answer?: string;
  /** A visible FAQ. Also emitted as FAQPage structured data, so it must match.
   *  `qLink` / `aLink` wrap an existing phrase; the strings themselves stay the schema text. */
  faq?: { q: string; a: string; qLink?: PhraseAnchor; aLink?: PhraseAnchor }[];
  /** Primary and secondary next steps for pages that serve more than one offer. */
  ctas?: { to: string; label: string }[];
  /** Also show those next steps under the hero, not only in the sidebar. */
  heroCtas?: boolean;
  /** Public evidence used for market claims on the page. */
  sources?: { label: string; href: string }[];
  /** Kept out of search and the sitemap until the owner confirms it. */
  draft?: boolean;
  /** Reachable, but left out of the index and the sitemap. */
  noindex?: boolean;
  /** Mid-article offer of the AI Implementation Guide (docs/editorial/VOICE.md,
   *  step 6), shown after section index `after`. Opens the opt-in card. */
  guide?: { after: number; line: string };
  /** The last word (VOICE.md, steps 7–8): one line that makes them act, then the ask. */
  close?: { line: string; ask: string; cta: { to: string; label: string } };
  /** Homepage-style photograph displayed on the right side of the hero bento. */
  heroPhoto?: HeroPhotoSpec;
  /** Becker first-screen slots. Leave unset until the rewritten copy arrives. */
  article?: ArticleSlots;
};
export const REVIEWED = "2026-09-20";
/** Client stories were published after the last review of the other pages. */
export const STORIES_PUBLISHED = "2026-09-24";
/** The service, industry, market and bottom-of-funnel pages added for search. */
export const SEO_PUBLISHED = "2026-09-24";
/** Material SEO and answer-engine edits. Does not change the published byline. */
export const SEO_UPDATED = "2026-11-17";
const SEARCH_PAGE_SOURCE: SearchPage[] = [
  ...SITUATION_PAGES,
  {
    path: "/ai-training-south-africa", kind: "service", published: SEO_PUBLISHED, updated: "2026-12-24",
    title: "AI Training for Business in South Africa | GrowthCred",
    description: "Practical AI training for business in South Africa. Owners build real workflows in one online day (R990), or book live corporate team training with us.",
    heading: "Practical AI training for business owners and teams in South Africa.",
    heroPhoto: {
      src: "/images/stories/operators-intensive-session.jpg",
      webp: "/images/stories/operators-intensive-session.webp",
      alt: "Phila Ngwenya facilitating a live GrowthCred working session with business owners at WeWork Rosebank",
      width: 1200,
      height: 900,
      stickers: ["One-day workshop", "Real work"],
    },
    answer: "Practical AI training at GrowthCred runs two ways in South Africa. Business owners join our live one-day online workshop at the R990 founding rate to build real workflows. Organisations book corporate AI training in Johannesburg or online, priced per employee. Neither is an accredited course.",
    intro: "You don't need another generic AI course. You need your week back from proposals, quotes, follow-ups, and repeat admin. I train South African business owners and teams to put AI onto the work they already do, from Rosebank, Johannesburg.",
    heroCtas: true,
    ctas: [
      { to: "/workshop", label: "See the R990 owner workshop" },
      { to: "/corporate-ai-training", label: "Book corporate team training" },
    ],
    sections: [
      { title: "AI training for business owners, corporate teams, or done for you", paragraphs: [
        "There are three ways to work with me. Pick the one that fits your business today.",
        "The one-day online workshop is guided building for owners. You bring your laptop and real work. You build alongside us and leave with a workflow you can run on Monday.",
        "Need your whole staff trained on their reports and SOPs? That is our corporate AI training, run live in Johannesburg or online and quoted per employee.",
        "Want us to take the build off your plate completely? See our AI consulting or done-for-you AI automation engagements. One workshop day never locks you into anything after.",
      ], links: [
        { index: 1, phrase: "one-day online workshop", href: "/workshop" },
        { index: 2, phrase: "corporate AI training", href: "/corporate-ai-training" },
        { index: 3, phrase: "AI consulting", href: "/ai-consulting-south-africa" },
        { index: 3, phrase: "AI automation", href: "/ai-automation-south-africa" },
      ] },
      { title: "What you build in a practical AI business workshop", paragraphs: [
        "You start by listing the jobs that eat your week. Then you write your Business Brain: what you sell, who you serve, your pricing rules, and how you sound.",
        "Next you put that context to work on one real bottleneck. Draft a client proposal, prepare a warm follow-up, or answer a repeat team question.",
        "Then you compare it against how long the job takes today. You build a repeatable way of working, and a person still checks every price and promise before anything goes out.",
      ], links: [
        { index: 0, phrase: "Business Brain", href: "/guides/business-brain" },
        { index: 1, phrase: "client proposal", href: "/ai-proposal-automation" },
        { index: 1, phrase: "warm follow-up", href: "/ai-follow-up-automation" },
      ] },
      { title: "Workshops and talks we have run in Johannesburg", paragraphs: [
        "I've given seven AI talks at WeWork Johannesburg. The first Operator Intensive at WeWork Rosebank sold out all five seats. Every owner in that room ran a business that depended on them, and they left with working systems.",
        "After one working session, Macaela Oor of Demure International wrote: “My Claude has been operating a lot better since the last session.” Same tool. Better context. Read more on our client stories page.",
      ], links: [
        { index: 1, phrase: "client stories page", href: "/stories" },
      ] },
      { title: "Who our South African business AI training fits", mark: "industry", paragraphs: [
        "You run an owner-led business. You are not technical. You have roughly 3 to 50 people, and too much repeat admin still lands on your desk. Check what those hours cost with our admin time calculator.",
        "If you can work in a browser and bring a real task from your week, you are ready.",
        "One straight boundary. This is practical business training. It is not a programming degree or an accredited course, and I claim no accreditation.",
      ], links: [
        { index: 0, phrase: "admin time calculator", href: "/tools/admin-time-calculator" },
      ] },
      { title: "Online owner days, Johannesburg rooms, and POPIA safety", paragraphs: [
        "The owner workshop runs live online over one full day. You receive the session details and joining link when you register. Corporate team sessions run in the room in Johannesburg or online across South Africa.",
        "Bring a laptop and a redacted or made-up work example. Read how we handle POPIA and data security before sharing anything sensitive, or open our free AI toolkit if you want the templates first.",
      ], links: [
        { index: 1, phrase: "POPIA and data security", href: "/data-and-security" },
        { index: 1, phrase: "free AI toolkit", href: "/toolkit" },
      ] },
      { title: "What AI training costs in South Africa", mark: "price", paragraphs: [
        "The one-day online owner workshop is R990 at the founding rate. Confirm the next date, booking terms, VAT, and any software costs with us before you pay.",
        "Corporate team training is quoted per employee after we see your real documents. Compare all formats in our South African AI training cost guide.",
      ], links: [
        { index: 1, phrase: "South African AI training cost guide", href: "/guides/ai-training-cost-south-africa" },
      ] },
    ],
    guide: { after: 1, line: "Want the templates before you pick a session? Get the free AI Implementation Guide." },
    close: {
      line: "Stop watching generic prompt videos. Train on your real work.",
      ask: "Join the R990 one-day owner workshop, or request a call for your team.",
      cta: { to: "/workshop", label: "See the R990 owner workshop" },
    },
    faq: [
      { q: "Do I need to be technical to join your AI training?", a: "No. I built the workshop for non-technical business owners running teams of roughly 3 to 50 people. If you can use a browser and email, you can do the work." },
      { q: "Do you offer corporate AI training for staff as well as owners?", a: "Yes. Owners take the R990 one-day online workshop. Teams book live corporate AI training in Johannesburg or online, priced per employee around the reports and SOPs they produce." },
      { q: "Is the AI training online or in person in Johannesburg?", a: "The one-day owner workshop runs live online. Corporate team workshops run in person in Johannesburg or live online across South Africa." },
      { q: "What does AI training for business cost in South Africa?", a: "The one-day online workshop for business owners is R990 at the founding rate. Corporate team training is quoted per person after a short scoping call. Confirm VAT and any tool costs before you pay." },
      { q: "Is GrowthCred's AI training an accredited course?", a: "No. Both our owner workshop and our corporate team sessions are practical workplace training, not accredited qualifications." },
      { q: "Do you run AI training in Johannesburg, Pretoria, Cape Town or Durban?", a: "We are based in Rosebank, Johannesburg. Corporate team sessions run in the room in Johannesburg. The owner workshop and team sessions can run live online, so teams in Pretoria, Cape Town, Durban and the rest of South Africa can join." },
      { q: "Do you offer AI training courses for business owners?", a: "Yes, as live practical training, not recorded videos. Owners build real workflows in the one-day online workshop. Teams book live corporate AI training." },
    ],
    related: ["/workshop", "/corporate-ai-training", "/guides/ai-training-cost-south-africa", "/ai-consulting-south-africa", "/ai-automation-south-africa", "/tools/admin-time-calculator", "/data-and-security", "/guides/ai-training-vs-automation"],
  },
  {
    path: "/ai-automation-south-africa", kind: "service", published: SEO_PUBLISHED, updated: "2026-12-24",
    title: "AI Automation Agency in South Africa | GrowthCred",
    description: "Done-for-you AI automation for South African owner-led businesses. We automate quotes, proposals, follow-ups, and repeat admin from Rosebank, Johannesburg.",
    heading: "Done-for-you AI automation for South African businesses.",
    heroPhoto: {
      src: "/images/the-outcome.jpg",
      webp: "/images/the-outcome-640.webp 640w, /images/the-outcome-1200.webp 1200w",
      alt: "A business owner working at a clear desk with a laptop and notebook in a bright office",
      width: 1200,
      height: 896,
      stickers: ["Done for you", "Rosebank, Johannesburg"],
    },
    answer: "We build custom AI workflow automation for owner-led South African businesses from Rosebank, Johannesburg. You hand over one repeat bottleneck first: quotes, proposals, follow-ups, or internal admin. We scope it on your real files, test it with your team, and keep a person approving client work.",
    intro: "Every week the same work lands back on your desk. Bulk quotes. Proposals. Lead follow-ups. Staff questions only you know how to answer. We map that work and build AI workflows around your rules so your business stops queueing at your door.",
    heroCtas: true,
    ctas: [
      { to: "/call", label: "Request a call" },
      { to: "/tools/admin-time-calculator", label: "Calculate your admin cost" },
    ],
    sections: [
      { title: "Which business workflows to automate first in South Africa", paragraphs: [
        "Do not try to automate your whole company in week one. Pick the single bottleneck that slows cashflow or eats your evenings.",
        "Start where the rules already exist in your head. Bulk quotes with a Quote Engine. Client proposals from approved scope. Warm lead follow-ups before a deal goes cold. Or repetitive admin that traps senior staff.",
        "Not sure what that bottleneck costs you? Put your weekly hours into our free admin time calculator first. We check your process before we build, because automating a messy workflow only creates faster mistakes.",
      ], links: [
        { index: 1, phrase: "Quote Engine", href: "/quote-engine" },
        { index: 1, phrase: "Client proposals", href: "/ai-proposal-automation" },
        { index: 1, phrase: "Warm lead follow-ups", href: "/ai-follow-up-automation" },
        { index: 1, phrase: "repetitive admin", href: "/ai-admin-automation" },
        { index: 2, phrase: "free admin time calculator", href: "/tools/admin-time-calculator" },
      ] },
      { title: "How our AI automation consultancy delivers", paragraphs: [
        "Every build runs through four plain steps. First is discovery: we map the current job, how often it runs, and where it stalls on you.",
        "Second is scope: we agree what gets built, which systems connect, how exceptions work, and what counts as done before you commit.",
        "Third is testing on real work: your team runs real examples from your business, not a canned vendor demo.",
        "Fourth is handover: you get clear documentation, access control, and an agreed plan for upkeep. Want full private AI ownership across departments? Read our AI consulting page.",
      ], links: [
        { index: 3, phrase: "AI consulting page", href: "/ai-consulting-south-africa" },
      ] },
      { title: "Results South African businesses have reported", paragraphs: [
        "TaiAscend reported that a document process that took three days now takes two hours.",
        "Sandile runs MNE Waste. Trucks, drivers, compliance, municipal contracts. He built his Operator's Brain in one day and is now fully operational. If AI can handle that, it can handle what you do.",
      ], links: [
        { index: 0, phrase: "TaiAscend", href: "/stories" },
        { index: 1, phrase: "Operator's Brain", href: "/guides/business-brain" },
      ] },
      { title: "What AI automation costs in South Africa", mark: "price", paragraphs: [
        "There is no flat catalogue price. Your quote depends on the workflow, how clean your records are, which systems connect, and who supports it afterwards. We quote after reviewing your brief.",
        "The R990 online workshop is owner training, not the price of a custom build. Compare setup fees and ongoing running costs in our South African AI automation cost guide.",
        "Ask every provider to separate once-off build work from monthly usage and subscriptions. That stops a small pilot from turning into a surprise monthly bill.",
      ], links: [
        { index: 1, phrase: "South African AI automation cost guide", href: "/guides/ai-automation-cost-south-africa" },
      ] },
      { title: "Built for South African POPIA and operating realities", paragraphs: [
        "Tell us which software and customer channels you use today, including WhatsApp and email. Whether two platforms connect depends on their APIs, your account permissions, and the workflow. We verify compatibility before we scope, and design fallback queues so patchy signal or provider downtime never sends duplicate messages.",
        "Keep confidential client files out of your first enquiry. During scoping we agree data access, operator terms, section 72 cross-border rules, and human sign-off under POPIA. Read our POPIA and AI data security page, see how we put AI into the tools you already use, or explore private AI when client files must stay inside your building.",
      ], links: [
        { index: 1, phrase: "POPIA and AI data security", href: "/data-and-security" },
        { index: 1, phrase: "how we put AI into the tools you already use", href: "/ai-implementation-guide" },
        { index: 1, phrase: "private AI", href: "/private-ai" },
      ] },
      { title: "Choose between staff training and done-for-you implementation", mark: "diy", paragraphs: [
        "Want to understand the method and build your first workflow yourself? Join the one-day owner workshop, or see what AI training costs in South Africa.",
        "Need your whole team trained on their weekly reports? Book corporate AI training. Need the workflow built, tested, and handed over? Request a call with us.",
      ], links: [
        { index: 0, phrase: "one-day owner workshop", href: "/workshop" },
        { index: 0, phrase: "what AI training costs in South Africa", href: "/guides/ai-training-cost-south-africa" },
        { index: 1, phrase: "corporate AI training", href: "/corporate-ai-training" },
        { index: 1, phrase: "Request a call", href: "/call" },
      ] },
    ],
    guide: { after: 1, line: "Want to see how we map a bottleneck before building? Get the free AI Implementation Guide." },
    close: {
      line: "Stop doing the same repeat admin every week.",
      ask: "Pick one workflow that still waits on you and request a call.",
      cta: { to: "/call", label: "Request a call" },
    },
    faq: [
      { q: "What does AI automation cost in South Africa?", a: "There is no single flat price. Your quote depends on the workflow, your data readiness, the systems involved, exception rules, and support. We quote after scoping your brief. The R990 workshop is owner training, not a custom build." },
      { q: "Are you an AI automation agency or a software vendor?", a: "We are a founder-led AI implementation consultancy in Rosebank, Johannesburg. We do not push one software licence. We map your bottleneck, build around how your business already works, and keep your team in control." },
      { q: "Which business workflows should we automate first?", a: "Start with high-frequency work that follows clear rules and currently waits on the owner: quote preparation, proposal drafts, warm lead follow-ups, or repeat internal questions." },
      { q: "How do you protect confidential data under POPIA?", a: "During scoping we set clear rules for what data enters the workflow, where it runs, how long it stays, and which person approves client outputs. When sensitive files must stay in-house, we deploy private AI on equipment inside your firm." },
      { q: "Will it connect to the tools we already use?", a: "That depends on each platform's APIs, your account permissions, and the exact task. Naming a tool is never a promise of a connector, so we check before quoting." },
    ],
    related: ["/ai-consulting-south-africa", "/corporate-ai-training", "/private-ai", "/ai-proposal-automation", "/ai-follow-up-automation", "/ai-admin-automation", "/tools/admin-time-calculator", "/data-and-security", "/guides/ai-automation-cost-south-africa"],
  },
  {
    path: "/ai-consulting-south-africa", kind: "service", published: "2026-10-26", updated: "2026-12-24",
    title: "AI Consulting South Africa: Working Systems, Not Slide Decks",
    description: "AI consulting for South African owner-led firms. We find where your week goes, build your own private AI around it, and train your team. Rosebank, Joburg.",
    heading: "AI consulting that ends in working systems, not a slide deck.",
    heroPhoto: {
      src: "/images/private-ai/joburg-skyline.jpg",
      webp: "/images/private-ai/joburg-skyline.webp",
      alt: "Johannesburg city skyline at golden hour",
      width: 1200,
      height: 727,
      stickers: ["Working systems", "Rosebank, Johannesburg"],
    },
    answer: "AI consulting here is not a slide deck. I find where your week goes. We build your own private AI around that work. Then we train your team to run it. I work from Rosebank, Johannesburg. This is for an owner-led South African firm. You leave with a system your people use.",
    intro: "You didn't hire an AI consultant in South Africa for a slide deck. You want the work off your desk. I audit where your week goes, deploy your own private AI around your rules, and train your team to run it from Rosebank, Johannesburg.",
    heroCtas: true,
    sections: [
      { title: "Who our AI consulting in South Africa fits", paragraphs: [
        "You still run the firm. Quotes wait on you. Proposals wait on you. Follow-ups and staff questions queue at your door.",
        "This is built for South African owner-led firms doing roughly R5M to over R200M in revenue. When you are the bottleneck, that is the firm I sit down with.",
        "Velocity fits firms from R5M to R50M. It runs in one day and tackles your biggest admin drains first.",
        "Integration fits firms from R50M to R200M. Over 90 days we build the same operating discipline across sales, delivery, and admin.",
        "Above R200M, Transformation is scoped with you. We rebuild how work moves department by department.",
        "Want a strategy deck and a wave goodbye? This is the wrong page. Want a working system your people run next week? Read on.",
      ]},
      { title: "What an AI consultant should leave running in your firm", paragraphs: [
        "Every engagement starts with an audit. We track where your week goes and put a rand value on the hours stuck on your desk. You can test your own baseline now in our admin time calculator.",
        "Next we deploy your own private AI on equipment we choose and maintain for your business. You own the system instead of paying rising monthly seat bills.",
        "Then we take repeat work off your plate with done-for-you AI automation. Proposal drafts pull from commercial rules you already approved, while a person checks the price and the promise.",
        "Follow-ups go out while the buyer is still warm, so deals stop dying in your inbox.",
        "Admin that repeats stops landing back on your desk. Your team queries your Company Brain first, and you handle only true exceptions.",
        "Your staff learn on the exact workflows we built for you. When whole departments need shared document habits, we run corporate AI training alongside the build.",
        "Finally, we stay accountable. Better updates go in when they prove themselves on your tasks, and we track hours returned every month.",
      ], links: [
        { index: 0, phrase: "audit", href: "/guides/how-we-work-first-30-days" },
        { index: 0, phrase: "admin time calculator", href: "/tools/admin-time-calculator" },
        { index: 1, phrase: "private AI", href: "/private-ai" },
        { index: 2, phrase: "AI automation", href: "/ai-automation-south-africa" },
        { index: 2, phrase: "Proposal drafts", href: "/ai-proposal-automation" },
        { index: 3, phrase: "Follow-ups", href: "/ai-follow-up-automation" },
        { index: 4, phrase: "Admin that repeats", href: "/ai-admin-automation" },
        { index: 4, phrase: "Company Brain", href: "/company-brain" },
        { index: 5, phrase: "corporate AI training", href: "/corporate-ai-training" },
      ]},
      { title: "POPIA, AI governance, and owning your system", paragraphs: [
        "Good AI governance is not a binder on a shelf. It is knowing where your client files sit, who can ask them questions, and which human signs off every output.",
        "We build for South African firms working under POPIA. Your sensitive documents stay inside boundaries you control rather than public chat tabs.",
        "Read how we handle data and security before sending any client record. Installing software never makes a firm compliant on its own, and your lawyer still owns legal sign-off.",
        "You own the intelligence instead of renting seats forever. Read the full ownership breakdown on our private AI page.",
        "Here's the guarantee, in the same words as the homepage. If the Command Core doesn't give you back at least 20% of your week, the engagement is on us.",
      ], links: [
        { index: 1, phrase: "POPIA", href: "/guides/private-ai-popia" },
        { index: 2, phrase: "how we handle data and security", href: "/data-and-security" },
        { index: 3, phrase: "private AI page", href: "/private-ai" },
      ]},
      { title: "Results reported from our training and builds", paragraphs: [
        "I only publish a result a named client reported, with permission. These two are from training and builds. The only private AI deployment so far is ours.",
        "TaiAscend reported that a document process that took three days now takes two hours.",
        "Sandile runs MNE Waste. Trucks, drivers, compliance, municipal contracts. He built his Operator's Brain in one day and is now fully operational. If AI can handle that, it can handle what you do.",
      ], links: [
        { index: 1, phrase: "TaiAscend", href: "/stories" },
        { index: 2, phrase: "MNE Waste", href: "/stories/mne-waste" },
        { index: 2, phrase: "Operator's Brain", href: "/guides/business-brain" },
      ]},
      { title: "How an AI consulting engagement starts", paragraphs: [
        "Request a call. You leave your details and tell us what still waits on your desk. The call is a practical working conversation, not a pitch.",
        "On the call we check fit, scope, governance rules, and cost. Engagements are limited, and if a smaller step makes more sense first, we tell you straight.",
        "When we move ahead, the audit comes first and deploy follows. Your first working result is due within 14 days.",
        "Velocity takes one day. Integration runs 90 days. You pick the stage that matches your headcount and complexity.",
        "Prefer to test the method yourself before hiring a consultant? Start with the one-day workshop, walk through our seven-step implementation guide, or compare options in our training cost breakdown.",
        "Want the week-by-week timeline? Read how the first 30 days run.",
      ], links: [
        { index: 4, phrase: "one-day workshop", href: "/workshop" },
        { index: 4, phrase: "seven-step implementation guide", href: "/ai-implementation-guide" },
        { index: 4, phrase: "training cost breakdown", href: "/guides/ai-training-cost-south-africa" },
        { index: 5, phrase: "first 30 days", href: "/guides/how-we-work-first-30-days" },
      ]},
    ],
    faq: [
      { q: "What does AI consulting cost in South Africa?", a: "There is no flat fee. Your quote depends on the stage, your workflows, and your data setup. We quote after the scoping call. The R990 workshop is owner training, not a consulting build." },
      { q: "Who is your South African AI consulting built for?", a: "Owner-led firms turning over roughly R5M to above R200M where key quotes, approvals, and questions still wait on the founder. If you only want a slide deck, we are the wrong fit." },
      { q: "Do you only advise, or do you build and govern the systems too?", a: "We build. We audit where your hours go, set POPIA-aware access and human review rules, deploy private AI around your documents, and train your team to run it." },
      { q: "What if I don't get the time back?", a: "If the Command Core doesn't give you back at least 20% of your week, the engagement is on us." },
      { q: "How do I start?", a: "Request a call. We review your bottleneck, confirm whether our method fits your firm, and agree scope and cost before any work begins." },
    ],
    guide: { after: 0, line: "If this sounds like your week, get the AI Implementation Guide." },
    close: {
      line: "Next week, the same work is waiting on you.",
      ask: "Want us to take it off your desk? Request a call.",
      cta: { to: "/call", label: "Request a call" },
    },
    ctas: [
      { to: "/call", label: "Request a call" },
      { to: "/workshop", label: "Build it in the workshop" },
    ],
    related: ["/ai-automation-south-africa", "/private-ai", "/corporate-ai-training", "/ai-training-south-africa", "/data-and-security", "/tools/admin-time-calculator", "/guides/ai-training-cost-south-africa", "/guides/how-we-work-first-30-days", "/call"],
  },
  {
    path: "/about", kind: "about", updated: SEO_UPDATED,
    title: "About GrowthCred and Founder Phila Ngwenya | Johannesburg",
    description: "Phila Ngwenya runs GrowthCred (Pty) Ltd from Rosebank, Johannesburg. AI training and automation. We are not Growth Credit Ltd.",
    heading: "Practical AI from GrowthCred. Phila Ngwenya is the person behind it.",
    intro: "I'm Phila Ngwenya. I run GrowthCred from Rosebank, Johannesburg. I help South African owners get what's in their heads written down. Then I put AI to work on the repetitive stuff.",
    introLink: { phrase: "Johannesburg", href: "/ai-automation-johannesburg" },
    sections: [
      { title: "Meet Phila Ngwenya", paragraphs: ["I'm GrowthCred's founder and CEO. My job is simple to say. I move owners from briefing their tools over and over to running systems built around how their business works.", "I share demos and system ideas on my YouTube channel and on LinkedIn. Come and watch me build."] },
      { title: "Experience behind the work", paragraphs: ["I didn't read about this method. I built it.", "I've built five companies with AI. I co-developed an AI system presented at Parliament in Cape Town. I've given seven AI talks at WeWork Johannesburg. And I ran the first Operator Intensive at WeWork Rosebank. It sold out all five seats."] },
      { title: "What good training looks like", paragraphs: ["Bring real work. Write down the context. Build one small workflow. Check the result. Keep what works and measure it. That's the whole method.", "A system should move you forward without taking away the judgement that's yours. And I keep demos and client results apart. A worked example in my guides is illustrative, unless I tell you it's a measured, permissioned case study."] },
      { title: "Our business details", paragraphs: ["GrowthCred (Pty) Ltd. Registration 2026/229279/07. Rosebank, Johannesburg, South Africa. Email info@growthcred.co.za, or use the contact page to talk about a workshop or a build.", "If you searched for Growth Credit Ltd, this is not that company. We train teams and build AI systems. We do not lend money.", "Workshops run online. You get the session details when you register. And our Johannesburg base isn't a walk-in office, so message us first."] },
      { title: "Results and evidence", paragraphs: ["I only publish a named client result with permission. MNE Waste, Demure International and TaiAscend agreed to be named. Their stories are on the client stories page, in their words or as the result they reported.", "Worked examples stay labelled as illustrative. A method isn't a promise of a result. I keep the two apart on purpose."] },
    ],
    faq: [
      { q: "Is GrowthCred the same as Growth Credit Ltd?", a: "No. We are GrowthCred (Pty) Ltd, registration 2026/229279/07. Phila Ngwenya is the founder. We train teams and build AI systems from Rosebank, Johannesburg. We do not lend money." },
      { q: "Where is GrowthCred based?", a: "Rosebank, Johannesburg. That is not a walk-in office. Message us first. Workshops run online, and corporate training can run in the room in Johannesburg." },
    ],
    related: ["/stories", "/stories/mne-waste", "/ai-automation-johannesburg", "/ai-consulting-south-africa", "/corporate-ai-training", "/contact"],
  },
  {
    path: "/resources", kind: "hub", updated: "2026-12-25",
    title: "Practical AI Guides for Business Owners | GrowthCred",
    description: "Practical guides to AI training costs, business context, proposals, follow-ups and automation decisions for South African business owners.",
    heading: "Practical AI guides for South African business owners.",
    heroPhoto: {
      src: "/images/phila-team.jpg",
      webp: "/images/phila-team-640.webp 640w, /images/phila-team-900.webp 900w",
      alt: "Phila Ngwenya after an AI talk at WeWork Johannesburg, with the talk's slide on the screen behind",
      width: 900,
      height: 1600,
      position: "top",
      stickers: ["Field guides", "Free tools"],
    },
    intro: "Start with one question. One real task. And a way to check the result. These guides and free browser tools help you decide what to learn, what to build, and where you still need a person checking the work.",
    sections: [{title:"Choose your next step", paragraphs:["Not sure whether you should learn AI yourself or hire us to build it? Compare AI training and implementation first, or read our seven-step AI Implementation Guide. Then write down your business context in the free Business Brain builder, or unlock your 12-file free AI toolkit.", "Use the admin time calculator to see what your weekly hours cost you in rands. Before you pay for another subscription, check our free marketing tools guide so you keep your budget on what pays back.", "Do you learn better live? You can join our free online class. Or you can build your first systems yourself in our one-day workshop. Want to see your own industry? Your page is further down."], links: [{ index: 2, phrase: "free online class", href: "/webinar" }, { index: 2, phrase: "one-day workshop", href: "/workshop" }, { index: 0, phrase: "AI training and implementation", href: "/guides/ai-training-vs-automation" }, { index: 0, phrase: "AI Implementation Guide", href: "/ai-implementation-guide" }, { index: 0, phrase: "free Business Brain builder", href: "/brain" }, { index: 0, phrase: "free AI toolkit", href: "/toolkit" }, { index: 1, phrase: "admin time calculator", href: "/tools/admin-time-calculator" }, { index: 1, phrase: "free marketing tools guide", href: "/guides/free-marketing-tools-before-you-buy" }]}],
    related: ["/ai-implementation-guide", "/toolkit", "/brain", "/tools/quotation-template-south-africa", "/tools/ai-seat-cost-calculator", "/tools/popia-ai-policy-template", "/tools/admin-time-calculator", "/guides/ai-for-small-business-south-africa", "/guides/cheaper-ai-without-sending-client-files", "/quoting-uniforms-for-a-security-company", "/senior-dispatcher-on-leave", "/guides/what-to-expect-corporate-ai-training-south-africa", "/guides/popia-safe-ai-policy-staff-training-checklist", "/guides/live-vs-recorded-ai-training-for-teams", "/guides/ppe-quotes-without-the-owner", "/guides/staff-chatgpt-client-files-popia", "/guides/stop-training-every-new-hire", "/guides/can-staff-paste-client-files-into-chatgpt", "/guides/private-ai-popia", "/guides/law-firm-billing-leakage", "/guides/ai-business-proposals-faster", "/guides/choose-ai-tools-small-business", "/guides/ai-challenges-south-africa", "/guides/ai-training-cost-south-africa", "/guides/business-brain", "/guides/ai-proposals-and-follow-ups", "/guides/ai-training-vs-automation", "/guides/ai-automation-cost-south-africa", "/guides/how-we-work-first-30-days", "/guides/admin-assistant-vs-ai-automation", "/guides/free-marketing-tools-before-you-buy", "/stories", "/playbook", "/workshop", "/webinar", "/faq", "/private-ai", "/ai-for-law-firms", "/ai-for-financial-services", "/ai-for-waste-management", "/ai-for-beauty-and-cosmetics", "/ai-for-events"],
  },
  ...TRAINING_PAGES,
  {
    path: "/guides/ai-training-cost-south-africa", kind: "guide", updated: "2026-12-24",
    title: "AI Training Cost in South Africa: R990 vs Team | GrowthCred",
    description: "What does AI training cost in South Africa? Compare a one-day owner workshop, per-person corporate team training, recorded video courses, tools, and VAT.",
    heading: "What does AI training cost in South Africa?",
    heroPhoto: {
      src: "/images/phila-team.jpg",
      webp: "/images/phila-team-640.webp 640w, /images/phila-team-900.webp 900w",
      alt: "Phila Ngwenya after an AI talk at WeWork Johannesburg, with the talk's slide on the screen behind",
      width: 900,
      height: 1600,
      position: "top",
      stickers: ["Owner workshop", "Corporate training"],
    },
    answer: "There is no single AI training price in South Africa. My one-day online workshop for owners is R990 at the founding rate. Confirm the date, VAT and any tool costs before you pay. Corporate training for a team is quoted per employee after we time your real documents. I do not sell a recorded training video at a published price.",
    intro: "There's no universal price for AI training. So what do you compare? The format. How many people. How much real work you do. And what support you get after. My one-day workshop is R990 at the founding rate. Confirm the next session and the full booking terms before you pay.",
    introLink: { phrase: "one-day workshop", href: "/ai-training-south-africa" },
    article: {
      pain: "There is no single price for AI training in South Africa. A per-person number, or a claim about hours saved, misleads you if the formats are not the same.",
      wayOut: "Know what is included. Know how you will check the real output. That is how you avoid paying twice.",
      learnItems: [
        "You learn how to compare a recorded course, an owner workshop and a team session on the same footing.",
        "You learn which cost questions to ask before you pay, so a subscription or an extra does not surprise you.",
      ],
      why: "GrowthCred is a Johannesburg AI implementation and training company. I teach AI at Melsoft Academy. I helped build an isiZulu and English speech AI system. It was presented at Parliament in Cape Town.",
      minutes: 5,
      mentions: [
        { text: "Want to start small without locking into more work afterwards? Our AI training for business owners runs as a live one-day online workshop at the R990 founding rate. You can also test our templates first in the free AI toolkit.", phrase: "AI training for business owners", href: "/ai-training-south-africa" },
        { text: "Need a team session instead? Our corporate AI training in Johannesburg or online is quoted per employee after a short call and a baseline on your real documents.", phrase: "corporate AI training", href: "/corporate-ai-training" },
      ],
    },
    sections: [
      {
        title: "Different formats buy different things, not the same hour",
        paragraphs: [],
        figureCaption: "Compare what each format delivers before you compare the price.",
        points: {
          problem: [
            "A solo recorded course, a one-day owner workshop and a live team session are not the same purchase for you. If you compare them as if they were, you miss what each one includes.",
            "A per-person rate is not your team total. A standalone illustration is not a market average. If you treat it as one, your comparison lies.",
          ],
          fix: [
            "You compare who attends, how it runs and what you leave with. A recorded video is the provider's fee. Your live one-day online owner workshop is R990 at the founding rate. Your live team training, in Johannesburg or online, is quoted per person after a short call. It is not an accredited course.",
            "You check the unit. Per seat, per team or per session. GrowthCred (Pty) Ltd is not Growth Credit Ltd.",
          ],
        },
        line: "A price per person is not a price per team. A recorded video is not a live working day.",
        table: {
          caption: "Recorded courses, the R990 owner workshop, and corporate team training",
          headers: ["Compared", "Recorded course", "Owner workshop", "Corporate training"],
          rows: [
            ["Best for", "One person, alone", "An owner", "A team"],
            ["Format", "Pre-recorded video", "Live, one day, online", "Live, Johannesburg or online"],
            ["Accredited", "Not ours to claim", "No", "No"],
            ["What you get", "A general lesson", "A live day on your work", "A shared habit and a review"],
            ["Price", "The provider's fee", "R990 founding rate", "Quoted per person"],
          ],
        },
      },
      {
        title: "Ask five cost questions before you pay",
        paragraphs: [],
        figureCaption: "Ask what is included, so the training fee and the tool cost stay separate.",
        points: {
          problem: [
            "Your workshop fee and a paid software subscription are two purchases. VAT, or an extra, can slip past your quick quote.",
            "If cancellation, refunds or support after the session are unclear, you are guessing after you have paid.",
          ],
          fix: [
            "You ask five questions before you pay. Is the rate per seat, per team or per session? Are the date, the place and the length confirmed? Which tools and paid subscriptions are required? What support and materials are included? What are your cancellation and refund terms?",
            "You confirm the date, VAT and any tool costs before you register. You read the refund terms too.",
          ],
        },
        line: "Do not let a software subscription, or a hidden extra, hide inside your training quote.",
        items: [
          "You ask if the rate is per seat, per team or per session.",
          "You ask if the date, location and duration are confirmed.",
          "You ask which tools and subscriptions are required.",
          "You ask what support and materials are included.",
          "You ask what the cancellation and refund terms are.",
        ],
      },
      {
        title: "Judge the Monday output, not hours saved on paper",
        paragraphs: [],
        figureCaption: "Useful training leaves a workflow you can run on Monday, and a way to check it.",
        points: {
          problem: [
            "Hours in a room, or hours saved times a wage, is not cash. It is only money if you use the time for paid work, or it cuts a real cost.",
            "A result with no measurement method does not tell you what changed.",
          ],
          fix: [
            "You pick one task. You look for something you can run on Monday: a context document, a repeatable process and a way to check the output.",
            "You ask how any quoted result was measured. Done-for-you work is scoped separately from your training.",
          ],
        },
        line: "An hour you save is only worth money if it goes into your paid work, or it cuts a real cost.",
      },
      {
        title: "Keep the owner workshop separate from a team session",
        paragraphs: [],
        figureCaption: "Match the scope to the goal, so you pay for the room you actually need.",
        points: {
          problem: [
            "A solo owner session will not give the rest of your team the habit.",
            "A full team session is too much if all you want right now is one day for yourself.",
          ],
          fix: [
            "You use the R990 founding online workshop if you want one live day on writing your business context into a real workflow. Buying it does not commit you to anything after it.",
            "You book live corporate training, in Johannesburg or online, if your team needs the practice and a person checking real work. We quote you per person after a baseline.",
          ],
        },
        line: "You keep the owner workshop and the team training separate. You pay for the scope you need.",
      },
    ],
    faq: [
      { q: "Is there a standard price for AI training in South Africa?", a: "No. There is no single price for you. It depends on the format, the headcount, the live work and the support. Your one-day online owner workshop with us is R990 at the founding rate. Your team session is quoted per person after a call." },
      { q: "What should I check before paying for an AI workshop or course?", a: "You check whether the fee is per seat, per team or per session. You check whether VAT and paid tool subscriptions are extra. You check what support or materials are included. You check the refund and cancellation terms." },
      { q: "How much does a corporate training video cost in South Africa?", a: "I do not sell recorded training videos or quote to produce them. Videos sit unwatched when your week gets busy. Instead, we run live corporate AI training in Johannesburg or online, priced per employee on your real reports." },
      { q: "Does your AI training include an accredited certification?", a: "No. Neither the R990 owner workshop nor our corporate team training is an accredited qualification. You pay for working habits on your own documents, not a certificate." },
    ],
    ctas: [
      { to: "/corporate-ai-training", label: "Get a corporate team quote" },
      { to: "/workshop", label: "See the R990 owner workshop" },
    ],
    close: {
      line: "A vague quote is how you pay twice.",
      ask: "Want to compare the options, or get a clear scope for your team? Request a call.",
      cta: { to: "/call", label: "Request a call" },
    },
    related: ["/corporate-ai-training", "/workshop", "/ai-training-south-africa", "/ai-consulting-south-africa", "/guides/ai-automation-cost-south-africa", "/tools/ai-seat-cost-calculator", "/guides/live-vs-recorded-ai-training-for-teams", "/guides/what-to-expect-corporate-ai-training-south-africa", "/contact"],
  },
  {
    path: "/guides/business-brain", kind: "guide", updated: "2026-12-24",
    title: "Give AI Your Business Context: A Practical Brain Guide",
    description: "Build a clear business context document for AI: services, customers, voice, approved facts and review rules. Includes a practical starting template.",
    heading: "Give AI context about your business.",
    answer: "A Business Brain is a reference document for AI. It explains what you sell, who you serve and how you price your work. Include your tone and what AI must never guess. Write confirmed facts once, keep client secrets out of it, and still have a person check outputs.",
    heroPhoto: {
      src: "/images/stories/operators-intensive-session.jpg",
      webp: "/images/stories/operators-intensive-session.webp",
      alt: "Business owners working through a live GrowthCred session at WeWork Rosebank",
      width: 1200,
      height: 900,
      stickers: ["Business Brain", "Your context"],
    },
    intro: "Why does AI give you generic answers? Because it knows nothing about your business. A business brain fixes that. It's one document that says how your business works, so you brief AI the same way every time. It won't make every tool remember everything. It won't make every answer right. But it's where good answers start.",
    sections: [
      { title: "Write the facts once", paragraphs: ["Start with your services. Your ideal customers. The tasks that repeat. Your tone. The terms you've approved. Keep confirmed facts apart from ideas. Add a review date. And name the person who keeps it current.", "Want a head start? Use my free Business Brain builder. Answer the questions, then copy or download your document. Check it before you use it. The builder puts your answers together. It doesn't check your facts."] },
      { title: "A starting template", paragraphs: ["Copy these headings into a document. Keep the first version short. Short enough to check in five minutes."], items: ["Business: what we do, who we serve and where we operate.", "Services: scope, exclusions and where approved pricing is stored.", "Voice: a short example of writing we would actually send.", "Workflow: inputs, steps, output and the person who approves it.", "Rules: ask when information is missing; do not invent prices or commitments.", "Maintenance: owner, review date and what has changed."] },
      { title: "Try it on something small", paragraphs: ["Picture a made-up maintenance business. It needs a follow-up after a meeting. Give the AI a sample meeting note and your approved service description. Ask it to sum up what the customer needs, draft a short email and list anything it couldn't confirm.", "Now do the same without the context. Compare them. Which is more accurate? Which sounds like you? Which took less fixing? You're after a repeatable improvement. Not just a longer answer."] },
      { title: "Connect it carefully", paragraphs: ["Tools handle documents and instructions differently. Check the tool's current docs and account settings. Uploading a document once doesn't mean every chat, or every connected tool, can see it.", "Keep passwords out of it. And any personal information you don't need. Practise with a made-up or redacted example. Agree who can see what before real client material goes in."] },
      { title: "Keep it useful", paragraphs: ["Update it whenever your prices, services or terms change. Keep one short test task and rerun it after big changes. Does the AI keep getting something wrong? Fix the source and the workflow. Don't pile on instructions that contradict each other.", "The brain is the start. A workflow you can trust also needs good inputs, a person checking and one place where the approved version lives."] },
    ], related: ["/brain", "/company-brain", "/toolkit", "/ai-implementation-guide", "/guides/ai-proposals-and-follow-ups", "/workshop", "/ai-automation-south-africa"],
  },
  {
    path: "/guides/ai-proposals-and-follow-ups", kind: "guide",
    title: "How to Use AI for Proposals and Follow-Ups | GrowthCred",
    description: "A practical proposal and follow-up workflow: prepare context, draft, check facts and approve before sending. Includes an illustrative briefing example.",
    heading: "Use AI for proposals and follow-ups without losing control.",
    intro: "Use AI to draft from information you've approved. Keep prices, promises and the send button with a person. And measure the whole job, corrections included, before you decide automation is helping.",
    sections: [
      { title: "Gather the inputs", paragraphs: ["You need four things. The customer's request. The agreed scope. Your approved pricing. Your usual terms. Is something missing? Then it stays a question. It doesn't become a confident guess. And test with redacted examples.", "Keep client notes apart from your reusable business brief. One customer's confidential details don't belong in a template you use for everyone."] },
      { title: "Try this briefing structure", paragraphs: ["Here's what I'd type. Draft a proposal using only the scope, approved pricing and meeting notes I've given you. Use our house style. Include deliverables, exclusions, timeline and next step. Mark missing facts as questions. Don't invent dates, discounts or payment terms.", "For a follow-up, ask for a short message that sums up the next step you agreed. Then ask for a separate list of anything uncertain. That way a guess can't slip into your email as a promise."] },
      { title: "A fictional worked example", paragraphs: ["Picture a made-up consultant. Their meeting note says the client wants a reporting template. There's no deadline in the note. No price either.", "A good draft describes the template and asks you to confirm timing and cost. A bad draft invents a Friday deadline and a discount. Both sound polished. Only one tells the truth. Which would you rather send? This illustrates a review rule. It's not a client result."] },
      { title: "Review before sending", paragraphs: ["Check the recipient. The scope. The figures, dates and exclusions. The attachments and the tone. Work out totals outside the draft. Make one person responsible for approval. And keep the final version where your team can find it. Then run this list."], items: ["Does every commercial claim have a source we approved?", "Have we included anything from another customer?", "Does the next step match what we actually discussed?", "Are draft notes and unanswered questions resolved?"] },
      { title: "Measure the complete task", paragraphs: ["Time how long your usual process takes. Then time the new one: prep, AI drafting, fixing and review. Use a few examples, including messy ones. Count the mistakes as well as the minutes.", "Only automate the repeatable parts once you trust the workflow. Sending automatically is a separate decision. You'll need controls for exceptions, duplicates and customers whose situation has changed."] },
    ], related: ["/ai-proposal-automation", "/ai-follow-up-automation", "/guides/business-brain", "/tools/admin-time-calculator"],
  },
  {
    path: "/guides/ai-training-vs-automation", kind: "guide", updated: "2026-12-24",
    title: "AI Training vs Automation in South Africa | GrowthCred",
    description: "Should your South African business book AI training or hire done-for-you automation? Compare scope, team effort, ownership, and ongoing upkeep.",
    heading: "Should you choose AI training or done-for-you automation?",
    answer: "Choose AI training when one person wants to learn the method and run one bounded task, such as proposal drafting. Choose done-for-you AI automation when information moves across systems, several people approve the work, or exceptions need testing and ongoing upkeep.",
    heroPhoto: {
      src: "/images/stories/operators-intensive-session.jpg",
      webp: "/images/stories/operators-intensive-session.webp",
      alt: "Business owners working through a live GrowthCred session at WeWork Rosebank",
      width: 1200,
      height: 900,
      stickers: ["Workshop", "Implementation"],
    },
    intro: "Want to learn it and run it yourself? Take training. Does the work cross systems, need delivery support or need looking after? Talk to us about implementation. Either way, the business decisions stay yours.",
    sections: [
      { title: "When a workshop fits", paragraphs: ["A workshop suits you if you've got time to practise and you want to understand how it works. Bring one bounded task. Say, drafting a proposal from approved information. You'll learn how to brief it, check it and repeat it.", "But you'll still need to keep your business information current. And you'll need to actually use the workflow afterwards. No time for that? Expecting a fully managed service? Then training isn't your answer."], links: [{ index: 0, phrase: "drafting a proposal", href: "/ai-proposal-automation" }] },
      { title: "When implementation fits", paragraphs: ["Implementation fits when information moves between tools, several people approve the work or exceptions need testing. Ask whoever you hire to show it working on your examples. Not just a polished demo.", "And agree what happens after handover. Tools change. Permissions change. Messy input breaks things. A delivered project and a managed service are different jobs. Know which one you're buying."] },
      { title: "Compare the responsibilities", paragraphs: ["With training, you invest time learning and practising. With implementation, you invest time briefing, checking and signing off. Either way, someone in your business has to own it. Ask these five questions of either option."], items: ["Time: who learns, supplies inputs and approves output?", "Scope: one task, a connected process or ongoing operation?", "Cost: training fee or project quote, plus tools and support?", "Ownership: who controls accounts, documents and workflow configuration?", "Support: what is included, for how long, and how are changes quoted?"] },
      { title: "Use one task to decide", paragraphs: ["Write down one task you do every week. Its inputs. What a good output looks like. How long it takes now. Can you practise it safely in a browser? Then the workshop might be your first step. Does it need several integrations and operational checks? Ask us for a scope assessment.", "The workshop and done-for-you work are separate offers. You can talk to us about fit without signing up for anything later. Ask us to confirm availability, scope and every cost before you choose."] },
    ],     related: ["/ai-training-south-africa", "/corporate-ai-training", "/ai-implementation-guide", "/guides/ai-training-cost-south-africa", "/ai-automation-south-africa", "/ai-consulting-south-africa", "/tools/admin-time-calculator", "/guides/ai-automation-cost-south-africa", "/contact"],
  },
  {
    path: "/guides/ai-automation-cost-south-africa", kind: "guide", updated: "2026-12-24",
    title: "AI Automation Costs South Africa: Scope Your Project",
    description: "Understand AI automation setup costs, subscriptions, testing and maintenance. Use a scoping checklist before requesting a South African business quote.",
    heading: "What drives the cost of AI automation?",
    answer: "There is no single flat price for AI automation in South Africa. Your quote depends on process steps, data readiness, system integrations, volume, exception checks, and post-handover support. Always separate once-off setup work from monthly tool subscriptions and usage costs.",
    heroPhoto: {
      src: "/images/private-ai/team-laptop.jpg",
      webp: "/images/private-ai/team-laptop.webp",
      alt: "Two colleagues reviewing a workflow together on a laptop in a bright office",
      width: 1200,
      height: 800,
      stickers: ["Setup vs running", "Scoped quote"],
    },
    intro: "What will AI automation cost you? It depends on the workflow and everything around it. A drafting assistant and a connected operational system are different projects. I quote after scoping. So I'm not going to invent a standard price here.",
    sections: [
      { title: "Separate setup from running costs", paragraphs: ["Setup might cover process mapping, configuration, integrations and testing. Running costs might cover subscriptions, usage charges and support. Ask for them separately. Otherwise a cheap first quote can hide an expensive monthly bill from you.", "Third-party prices change. Check the current price of every tool in your scope. Not an old screenshot. Not a generic monthly figure."] },
      { title: "The main scope drivers", paragraphs: ["A good quote needs enough detail to understand the work. The number of tools is only part of it. Exceptions, review and maintenance often cost you just as much. Answer these before you ask anyone for a price."], items: ["Process: how many steps, roles and approval points?", "Data: is it complete, consistent and accessible?", "Integrations: are supported APIs and permissions available?", "Volume: how often will it run and how much information is processed?", "Quality: what must be checked and what happens on failure?", "Support: who monitors, updates and resolves problems?"] },
      { title: "Prepare a useful brief", paragraphs: ["Describe the task. How often it happens. The systems you use. The result you expect. Bring one redacted input and one good final output. List what must stay with a person, and the exceptions you hit most.", "An internal report once a week is a different job from answering your customers all day across channels. So don't use one project's price to guess the other's."] },
      { title: "Work out the return, carefully", paragraphs: ["Estimate the time saved after review and corrections. Then compare it with setup and running costs. Keep what you expect apart from what you've measured. And remember, time isn't automatically revenue.", "Here's the maths. Four hours saved a week, across 48 working weeks, is 192 hours a year. Is that worth it? It depends what your team does with those hours. My calculator shows its assumptions, so you can test your own numbers."] },
      { title: "Agree acceptance before building", paragraphs: ["Before anything's built, agree the example tasks it must handle. What a good output looks like. What happens when it fails. Who signs off. Write down what's excluded and how changes work. Now you can compare quotes. And you can judge the delivery.", "Send me a short description of your workflow. We'll talk about whether a build or training is the better start. Keep confidential records out of that first message."] },
    ], related: ["/ai-automation-south-africa", "/ai-consulting-south-africa", "/tools/admin-time-calculator", "/guides/ai-training-cost-south-africa", "/guides/ai-training-vs-automation", "/data-and-security", "/call"],
  },
  {
    path: "/guides/ai-business-proposals-faster", kind: "guide", published: "2026-09-25",
    title: "How to Write Business Proposals Faster With AI | GrowthCred",
    description: "A practical AI proposal workflow built from your business brief, discovery notes and approved commercial rules—not a generic write-my-proposal prompt.",
    heading: "Your proposal problem is not writing. It is rebuilding the brief every time.",
    intro: "A blank page makes every proposal feel custom. But most of the work repeats. You hunt for the service description. You rebuild the discovery call from memory. You check the pricing rules. You recreate the same structure. Again. AI helps when it puts approved pieces together. It hurts when you ask it to invent the missing ones.",
    sections: [
      { title: "The contrarian view: stop trying to write faster", paragraphs: ["Most proposal advice starts with a better prompt. That's too late. Your scope lives in meeting notes. Your prices live in a spreadsheet. Your tone lives in your head. So the draft still waits for someone to assemble the truth.", "So forget faster typing. What you want is a proposal system. It gives whoever drafts, a person or AI, the same approved inputs every time. And it shows you what's uncertain before anything reaches a prospect."] },
      { title: "Build the four proposal assets once", paragraphs: ["Keep what's reusable apart from what's client-specific. It's easier to maintain. And one customer's confidential detail can't leak into someone else's proposal. You need four things.", "First, a business brief. Your positioning, your services, your tone, the proof you're allowed to use and who owns each fact.", "Second, a discovery record. The prospect's problem, the outcome they want, their constraints, who's involved and the exact next step.", "Third, your commercial rules. Where approved pricing lives. Who can give a discount. Standard exclusions, payment terms and how long a quote stays valid.", "Fourth, a proposal structure. Headings, required sections, a review checklist and examples of approved final work. Build these once. Use them every time."] },
      { title: "Use a source-bound briefing", paragraphs: ["Tell the tool to use only the business brief, discovery record and commercial rules you give it. Tell it to mark every missing fact as a question. And to keep assumptions apart from confirmed scope. Say which sections you need and who'll review it.", "Here's an instruction I'd use. Prepare a first draft from these sources. Don't invent prices, dates, client facts, proof or commitments. List missing information before the draft. Put the source next to every commercial figure so the reviewer can check it."] },
      { title: "Review the proposal where it can actually hurt", paragraphs: ["Pretty wording isn't the risk. The risk is a polished mistake that changes the deal. The recipient. The scope. Exclusions, quantities, maths and dates. Dependencies, IP and payment terms. The next step.", "Work out totals outside the draft. Check every testimonial or result has permission. Strip out internal notes and open questions. Make one person responsible for approval. Then keep that approved version as your next example. Before you send, run this list."], items: [
        "Can every price and commercial term be traced to an approved source?",
        "Does the scope match what the prospect actually asked for?",
        "Are exclusions and client responsibilities explicit?",
        "Has information from another customer been removed?",
        "Does the proposed next step match the conversation?",
      ] },
      { title: "Measure turnaround without fooling yourself", paragraphs: ["Record the full baseline first. Finding inputs. Drafting. Fixing. Review. Sending. Then test the new workflow on a few similar proposals, including one with messy notes. A draft that shows up fast but needs a forensic review hasn't fixed anything.", "Track the elapsed time, your hands-on time, the fixing time and how many missing-input questions came up. Keep expected gains apart from measured ones. Faster proposals make you more responsive. They don't guarantee the prospect buys.", "What does a measured result look like? TaiAscend reported that a document process that took three days now takes two hours. That's their process, measured by them. Yours will land somewhere else. That's exactly why you measure."] },
      { title: "Build it yourself or have it implemented", mark: "diy", paragraphs: ["Want to build it yourself? Take the one-day workshop. You'll create your business brief, map your proposal inputs and practise the first source-bound draft. Bring a made-up or properly redacted example and your approved commercial rules.", "Would you rather we build it? Request a call. That fits when proposals pass through several people or tools, pricing needs controlled sources, or you need intake, document generation and approval steps. We scope it, test it and hand it over. Every proposal you send is still yours."] },
    ],
    faq: [
      { q: "Can AI write the whole proposal for me?", a: "It can prepare a first draft from approved inputs. But a person still confirms the client facts, scope, figures, terms, exclusions and commitments before you send it." },
      { q: "What should go into the business brief?", a: "Your positioning, services, tone, approved proof and who owns each fact. Keep client-specific notes and anything confidential in a separate discovery record." },
      { q: "How do I know whether the workflow is faster?", a: "Measure the whole task before and after: finding inputs, drafting, fixing, review and sending. Test a few similar proposals. Count the missing-input cases as well as the minutes." },
      { q: "Should I attend the workshop or request a call?", a: "Take the workshop to build and understand your first proposal workflow yourself. Request a call if the process crosses people or systems and needs controlled inputs, approvals, testing and handover." },
    ],
    ctas: [{ to: "/call", label: "Request a call" }, { to: "/workshop", label: "Build it in the workshop" }],
    related: ["/ai-proposal-automation", "/guides/business-brain", "/guides/ai-proposals-and-follow-ups", "/guides/choose-ai-tools-small-business", "/workshop", "/call"],
  },
  {
    path: "/guides/choose-ai-tools-small-business", kind: "guide", published: "2026-09-25",
    title: "How to Choose AI Tools for Small Business | GrowthCred",
    description: "Skip the best-AI-tools list. Score your bottleneck, choose the smallest tool category that fits and prove it on ten real examples before expanding.",
    heading: "The best AI tool list is already out of date. Use a buying test instead.",
    intro: "Tools change their names, prices and features faster than you can implement them. So don't start with a list. Start with one bottleneck you've measured. Then pick the smallest kind of tool that fixes it, without piling on more review, security risk or maintenance.",
    sections: [
      { title: "The contrarian view: don't start with the tool", paragraphs: ["A demo shows you what a tool does on its best day. It doesn't show you whether your inputs are usable. Or whether your process has settled. Or who handles the exceptions. Buy before you know that, and you've got another unfinished project.", "Start with the task instead. What triggers it? What goes in? What are the steps? What comes out? Who checks it? What breaks? If the process changes every week, settle it before you automate it.", "I've seen this first-hand. Macaela Oor runs Demure International. After one session with us, she wrote: “My Claude has been operating a lot better since the last session.” She didn't buy a new tool. She changed what her tool knew. That's the whole argument of this guide."] },
      { title: "Score the bottleneck before shopping", paragraphs: ["Track a normal week. List the tasks that repeat. For each one, note how often it happens and your hands-on minutes. Note the delay it causes, how often it needs fixing and what happens when it's late or wrong.", "Then ask yourself one more question. Can someone on your team judge the result consistently? If not, you're not ready for a tool.", "And don't just pick your longest task. A short task that blocks every sale might matter more to you."] },
      { title: "Choose the smallest tool category", paragraphs: ["Use an AI assistant when you supply the context and check each draft. Think proposals, summaries, research prep and first drafts.", "Use workflow automation when your task moves predictable information between systems. Think routing forms, creating tasks, reminders and handoffs.", "Use a system of record when your real problem is that nobody knows which customer, task or document is current. You need one reliable place for status.", "Most businesses need that last one fixed before they need more AI. Automate scattered, contradictory information and you get faster confusion. Not progress."], links: [{ index: 0, phrase: "proposals", href: "/ai-proposal-automation" }] },
      { title: "Use this six-question buying test", paragraphs: ["Plenty of products fit more than one category. And their terms change. So check the current documentation and contract for the exact plan you'd buy. Not an old comparison article. Then ask these six questions."], items: [
        "Fit: can it handle representative examples from our actual workflow?",
        "Context: can it use our approved information without mixing customers or versions?",
        "Control: can one of us approve consequential output before an external action?",
        "Visibility: can we see failures, usage, history and who changed what?",
        "Data: where is our information processed, retained and shared, and what contract applies?",
        "Exit: can we export our data and continue operating if the price, product or integration changes?",
      ] },
      { title: "Run a ten-example pilot", paragraphs: ["Pick ten real examples from your own work. Ordinary ones, messy ones and at least one awkward exception. Record how you handle them now. Then set up the smallest workflow that could work. Measure your setup, running, fixing and review time.", "It passes only if your total effort or delay goes down without losing quality or control. Fast output that creates rework, hides failures or depends on one enthusiast isn't a win. Be honest with yourself here.", "And before you start, do five things. Name the owner and the reviewer. Define a good output and what the tool must never do. Log every exception and what the system did with it. Write down how to pause it and go back to the manual way. Then decide on the evidence. Keep it, change it or remove it."] },
      { title: "Build it yourself or have it implemented", mark: "diy", paragraphs: ["Want to map your bottleneck and build the first controlled workflow yourself? Take the workshop. You'll learn how to judge the output too. And please don't subscribe to a stack of tools before you know what the task needs.", "Request a call when the workflow crosses accounts, permissions or systems. Or when monitoring and exception handling need proper design. We check compatibility before we promise an integration. Third-party costs get scoped separately."] },
    ],
    faq: [
      { q: "Which AI tool is best for a small business?", a: "There's no universal best tool. The right one is the smallest kind of tool that improves your most valuable repeated task, and passes a pilot on your real workflow." },
      { q: "Should I buy several tools at once?", a: "Usually not. Prove one workflow first. Every extra subscription adds setup, permissions, data movement and maintenance before you know the first process works." },
      { q: "How many examples should I test?", a: "Ten is a practical start. Include your ordinary cases, messy inputs and awkward exceptions. It's a pilot design, not a statistical guarantee." },
      { q: "When do I need implementation help?", a: "When your workflow crosses systems, needs permissions, sends external messages or needs monitoring and exception handling. A simple drafting task you review yourself may suit the workshop." },
    ],
    ctas: [{ to: "/call", label: "Request a call" }, { to: "/workshop", label: "Build it in the workshop" }],
    sources: [
      { label: "n8n documentation: workflows, integrations and deployment choices", href: "https://docs.n8n.io/" },
      { label: "n8n documentation: security audit and configuration risks", href: "https://docs.n8n.io/hosting/securing/security-audit/" },
    ],
    related: ["/guides/ai-for-small-business-south-africa", "/tools/admin-time-calculator", "/guides/ai-training-vs-automation", "/ai-admin-automation", "/guides/ai-business-proposals-faster", "/workshop", "/call"],
  },
  {
    path: "/guides/ai-challenges-south-africa", kind: "guide", published: "2026-09-25",
    title: "AI Challenges for South African Businesses | GrowthCred",
    description: "A South African AI implementation guide covering POPIA, mobile-first workflows, resilience, skills and professional review without imported assumptions.",
    heading: "South Africa does not have an AI problem. It has an imported-workflow problem.",
    intro: "Buy the same tool as a company in San Francisco. Do you get the same operating system? No. Your business has South African data duties, South African customer channels, South African infrastructure and your own team. The fix isn't a bigger tool stack. It's adapting the work.",
    sections: [
      { title: "The contrarian view: local context is the implementation", paragraphs: ["Most AI strategies fail before the model does. You put the wrong information into the tool. You push customers into a channel they don't use. Nobody owns the exceptions. And you mistake a foreign template for a local process.", "So stop asking whether South Africa is ahead or behind. Ask whether one workflow fits your customers, your information, your people and your controls. A small system that survives a normal Tuesday beats an impressive demo that needs perfect inputs.", "Here's what local looks like. Sandile runs MNE Waste, a South African waste company working on municipal contracts and compliance. His Operator's Brain wasn't a foreign template. He built it from how his own operation runs, in one day, at my first Operator Intensive in Rosebank. He's now fully operational."], links: [{ index: 2, phrase: "Operator's Brain", href: "/guides/business-brain" }] },
      { title: "POPIA: paid is not the same as compliant", titleLink: { phrase: "POPIA", href: "/guides/private-ai-popia" }, paragraphs: ["Free AI versus paid AI isn't the question. Before personal information goes into any service, you still need a lawful purpose. You need to keep it to the minimum, with safeguards. And you need to be clear on operators, contracts, retention and anything that leaves the country. A subscription badge answers none of that.", "So map the information before you pick the tool. Which fields do you need? Whose data is it? Why does the task need it? Where does it travel? Who can see it? How long does it stay? How does someone correct or delete it?", "Use made-up or properly redacted examples until your organisation approves the real workflow."] },
      { title: "Mobile-first doesn't mean message everyone", paragraphs: ["Statistics South Africa reported that 85.6% of households had some form of internet access in 2025. That doesn't mean your customers want another portal. Or have fibre at home. So design your customer step around the channel they actually use. Then give them another way in.", "Using WhatsApp or any messaging channel? Use an approved business route. Get the permissions your use case needs. Keep sensitive detail out of messages. Give people a way to reach a human. And watch for failed deliveries. Automating an unwanted message just makes the irritation arrive faster."] },
      { title: "Resilience: stop designing around an outdated headline", paragraphs: ["By 4 September 2026, Eskom reported 476 consecutive days without loadshedding. So national loadshedding isn't the defining barrier to business AI right now. But you'll still hit local outages, patchy signal, provider downtime and broken integrations. Resilience is still your operating requirement. It's just not a slogan.", "So decide what your workflow does when a service goes down. Queue or pause the action. Show the failure to an owner. Stop duplicates. Keep a manual route. Reconcile when you're back up. And don't believe a cloud model works offline unless the provider's current docs say that function does."] },
      { title: "Skills: map the process before hiring the specialist", paragraphs: ["You don't need an AI engineer for every drafting or routing problem. You do need someone who knows the current work, can define a good output and owns the review. Start there. Then choose the level of delivery the workflow really needs.", "A workshop suits a bounded, browser-based task your team wants to run. A specialist build fits when data crosses systems, access matters, failures are costly or it needs ongoing monitoring. No-code means less coding. It doesn't mean no architecture, security or maintenance."] },
      { title: "Keep AI around the expert work", paragraphs: ["Finance and law show the rule clearly. AI can collect the facts you supply, prepare summaries, organise documents and draft communications. The authorised professional still checks the figures, sources, legal propositions, advice, deadlines and decisions that affect customers.", "The SARB and FSCA see real operational opportunity in financial services. They also flag privacy, bias, explainability, governance and skills. So you don't avoid AI. And you don't hand it the decision. You design a workflow where AI prepares and one of your people reviews."] },
      { title: "A South African readiness check", paragraphs: ["Before you subscribe to anything or connect a customer channel, answer these six questions for one workflow.", "Then measure your task as it runs today. Elapsed time, your hands-on effort, fixing time, failures and customer delay. Use the same measures in your pilot. That way a polished demo can't hide a worse process from you."], items: [
        "Work: which repeated task and measurable delay are we addressing?",
        "Information: what do we need, where may it go and what must we redact?",
        "Channel: where do our customers or staff already complete this step?",
        "Control: who reviews the output, and what must the system never do?",
        "Resilience: how do we detect failure, pause safely and recover without duplicates?",
        "Ownership: who maintains our sources, permissions, vendor terms and test cases?",
      ] },
      { title: "Build it yourself or have it implemented", mark: "diy", paragraphs: ["Take the workshop if you want to map one local workflow, practise on safe examples and leave with a method your team understands. The workshop doesn't certify legal or POPIA compliance. Nothing I sell does.", "Request a call when the workflow crosses tools or customer channels, uses approved business data, or needs permissions, monitoring and a tested fallback. Bring your legal, regulatory and internal requirements to scoping. I don't replace your professional advisers."] },
    ],
    faq: [
      { q: "Does a paid AI plan make a workflow POPIA compliant?", a: "No. Review the purpose, necessity, safeguards, operators, contracts, retention, access and cross-border processing for the actual workflow. And get proper professional advice on your obligations." },
      { q: "Should every South African business automate WhatsApp?", a: "No. Use the channel your customers actually use, through an approved business route. Get the permissions you need, keep messages lean, give people a way to reach a human and keep another route open." },
      { q: "Is loadshedding still the main AI challenge?", a: "Eskom reported 476 consecutive days without loadshedding by 4 September 2026. You still need resilience for local outages, signal, provider downtime and broken integrations. But national loadshedding isn't your defining barrier right now." },
      { q: "Do we need an AI engineer?", a: "Not for every task. Start with your process owner and one bounded workflow. Bring in implementation help when your data crosses systems, permissions matter, failures are costly or it needs ongoing monitoring." },
    ],
    ctas: [{ to: "/call", label: "Request a call" }, { to: "/workshop", label: "Build it in the workshop" }],
    sources: [
      { label: "Information Regulator: POPIA security safeguards and operator responsibilities", href: "https://inforegulator.org.za/wp-content/uploads/2025/05/POPIA-document-gazz.pdf" },
      { label: "Statistics South Africa: General Household Survey 2025", href: "https://www.statssa.gov.za/publications/P0318/MEDIA%20RELEASE%20-%20%20GHS%202025%20.pdf" },
      { label: "Eskom: 2026 winter demand and system reliability update", href: "https://www.eskom.co.za/eskom-fully-meets-2026-winter-demand-eaf-remains-at-its-highest-level-since-2020-67-79-and-diesel-expenditure-declines-by-r4-84-billion-or-81-64-to-deliver-energy-security/" },
      { label: "SARB & FSCA: Artificial Intelligence in the South African Financial Sector", href: "https://www.resbank.co.za/en/home/publications/publication-detail-pages/prudential-authority/pa-public-awareness/Communication/2025/AI-in-the-South-African-Financial-Sector" },
    ],
    related: ["/data-and-security", "/ai-for-financial-services", "/ai-for-law-firms", "/guides/choose-ai-tools-small-business", "/workshop", "/call"],
  },
  {
    path: "/stories", kind: "hub", published: STORIES_PUBLISHED,
    title: "Client Stories: AI Systems for SA Businesses | GrowthCred",
    description: "How South African owner-led businesses, from waste management to beauty and cosmetics, built AI systems from their own knowledge with GrowthCred.",
    heading: "This isn't theory. These are the businesses that built it.",
    intro: "A waste management company. A beauty and cosmetics brand. A room of owners at WeWork Rosebank whose businesses depended entirely on them. Different industries. One method. I build your system from your knowledge, not a template.",
    sections: [
      { title: "Results owners have reported", paragraphs: ["Every story here comes from a real client. In their words, or the result they reported to us. If you see a figure, it's the one they gave."], items: [
        "TaiAscend: a document process that took three days now takes two hours.",
        "MNE Waste: Sandile built his Operator's Brain in one day at the first Operator Intensive, and is now fully operational.",
        "Demure International (Enigma Essentials): “My Claude has been operating a lot better since the last session.”",
        "The first Operator Intensive sold out all five seats at WeWork Rosebank.",
        "Fumba Productions: we made the AI posters and the website for their J. Cole weekend at FNB Stadium.",
      ], itemLinks: [{ index: 1, phrase: "Operator's Brain", href: "/guides/business-brain" }, { index: 4, phrase: "J. Cole weekend", href: "/ai-for-events" }] },
      { title: "Why it works across industries", paragraphs: ["Why does generic AI give you generic answers? Because it knows nothing about your business. So every system I build starts by writing down how your business actually runs. Your services. Your clients. Your rules. Your way of working. The AI gets all of that before it does any work.", "That's why the same method works for a company running trucks, drivers and municipal contracts. And for a brand managing orders, inventory and bookings. Your knowledge changes. The method doesn't."] },
    ],
    related: ["/ai-for-events", "/stories/mne-waste", "/stories/demure-international", "/stories/operators-intensive-wework-rosebank"],
  },
  {
    path: "/stories/mne-waste", kind: "story", published: STORIES_PUBLISHED, updated: SEO_UPDATED,
    title: "MNE Waste Case Study by GrowthCred | AI in One Day",
    description: "A GrowthCred case study, not the MNE Waste website. Sandile built his Operator's Brain in one day at our Rosebank intensive. He is now fully operational.",
    heading: "MNE Waste built its Operator's Brain in one day.",
    answer: "This page is a GrowthCred case study. It is not the MNE Waste company website. Sandile runs MNE Waste in South Africa. He came to my first Operator Intensive in Rosebank and built his Operator's Brain in one day. He is now fully operational. If you want MNE Waste itself, you will not find their site here.",
    intro: "Sandile runs MNE Waste. Trucks, drivers, compliance and municipal contracts. He came to my first Operator Intensive. He built his Operator's Brain in one day. And he's now fully operational.",
    images: [
      { src: "/images/stories/operators-intensive-session.jpg", alt: "Owners working through the first Operator Intensive at WeWork Rosebank", width: 1200, height: 900, caption: "The first Operator Intensive, WeWork Rosebank." },
      { src: "/images/stories/mne-waste-website.jpg", alt: "MNE Waste website: simplifying medical waste disposal for every facility", width: 344, height: 256, caption: "MNE Waste handles medical waste collection and disposal." },
    ],
    sections: [
      { title: "The business", paragraphs: ["MNE Waste collects and disposes of waste, including medical waste for healthcare facilities. Think trucks, drivers, compliance and municipal contracts. Is your business built on moving parts like that?", "You know the kind of operation. The owner ends up holding every detail. Every question comes back to him. Sound like your week?"] },
      { title: "What he built", paragraphs: ["I ran the Operator Intensive where Sandile built his Operator's Brain. It's one place that holds how MNE Waste actually runs. So his AI starts every task already knowing the business. Yours could too. No more blank page.", "He built it from his own knowledge of his own operation. Not from a template. That's the part generic AI tools skip. It's why the answers you get from them could be about anyone."] },
      { title: "The result", paragraphs: ["He built it in one day. In the room with me. On his own business. He's now fully operational. What would you build in a day?"] },
      { title: "What it means for your business", mark: "industry", paragraphs: ["If AI can handle trucks, drivers, compliance and municipal contracts, it can handle whatever you do. Your system gets built from your knowledge. Not a template."] },
    ],
    faq: [
      { q: "Is this the MNE Waste website?", a: "No. This is a GrowthCred case study. If you need the company itself, you will not find their site on this page." },
      { q: "What did MNE Waste build with GrowthCred?", a: "Sandile built his Operator's Brain in one day at my first Operator Intensive in Rosebank. He is now fully operational." },
      { q: "Who is GrowthCred?", a: "GrowthCred is my company. I am Phila Ngwenya. We train owners and teams, and we build AI systems, from Rosebank, Johannesburg." },
    ],
    related: ["/ai-for-waste-management", "/stories/operators-intensive-wework-rosebank", "/guides/business-brain", "/stories"],
  },
  {
    path: "/stories/demure-international", kind: "story", published: STORIES_PUBLISHED,
    title: "Demure International: Better AI in One Session | GrowthCred",
    description: "Macaela Oor runs Demure International (Enigma Essentials), a beauty and cosmetics business. After one GrowthCred session, her AI started working better.",
    heading: "A beauty brand whose AI got better after one session.",
    intro: "Macaela Oor runs Demure International, the company behind Enigma Essentials. It's a beauty and cosmetics brand. Orders, inventory, client bookings and brand content. After a working session with us, she noticed the difference in the AI she uses every day.",
    quote: { text: "My Claude has been operating a lot better since the last session.", by: "Macaela Oor, Demure International (Enigma Essentials)" },
    images: [
      { src: "/images/stories/macaela-message.jpg", alt: "WhatsApp message from Macaela Oor: my Claude has been operating a lot better since the last session", width: 992, height: 242, caption: "Macaela's message after the session, 18 July." },
    ],
    sections: [
      { title: "The business", paragraphs: ["Running a beauty brand means taking orders, keeping inventory straight, managing client bookings and producing a steady stream of content. Much of it repeats. Most of it lands on you, the owner. Sound familiar?"] },
      { title: "What changed", paragraphs: ["The AI she already used didn't change. What changed was what it knew. We build the AI around the owner's own knowledge. The products. The clients. The way the brand speaks. Not a template.", "You see the difference in the answers. A tool that knows your business stops giving you advice that could be for anyone."] },
      { title: "What it means for your business", mark: "industry", paragraphs: ["If AI can handle orders, inventory, client bookings and brand content, it can handle whatever you do. Your system gets built from your knowledge. Not a template."] },
    ],
    related: ["/ai-for-beauty-and-cosmetics", "/guides/business-brain", "/stories/mne-waste", "/stories"],
  },
  {
    path: "/stories/operators-intensive-wework-rosebank", kind: "story", published: STORIES_PUBLISHED,
    title: "Operator Intensive Sold Out at WeWork Rosebank | GrowthCred",
    description: "GrowthCred's first Operator Intensive sold out all five seats at WeWork Rosebank. Owners whose businesses depended on them left with working AI systems.",
    heading: "The first Operator Intensive sold out five seats at WeWork Rosebank.",
    intro: "They all walked in with the same problem. Their businesses depended entirely on them. Sound like you? By the end of the day, they'd built working systems.",
    images: [
      { src: "/images/stories/operators-intensive-room.jpg", alt: "The Operator Intensive room at WeWork Rosebank, set up with workbooks, and owners at work", width: 399, height: 306, caption: "The room, set for five." },
      { src: "/images/stories/operators-intensive-sold-out.jpg", alt: "GrowthCred announcement: Your week is sold out", width: 390, height: 330, caption: "All five seats went." },
    ],
    sections: [
      { title: "The problem they brought", paragraphs: ["Every owner in that room had the same bottleneck. It was them. Proposals waited for them. Follow-ups waited for them. The decisions only they could make sat behind work anyone could do. Is that you too?", "Is that your week too?"], links: [{ index: 0, phrase: "Proposals", href: "/ai-proposal-automation" }] },
      { title: "What happened on the day", paragraphs: ["We spent the day on each owner's own business. Not theory. Your business is the curriculum. I had them write down how their business runs, who it serves and how it speaks. Then they turned that knowledge into systems they could use. You'd do the same.", "By the end of the day, they'd built working systems. What would you build with a day like that?"] },
      { title: "One of the five", paragraphs: ["Sandile, who runs MNE Waste, was in that room with me. He built his Operator's Brain in one day and is now fully operational. If this works for waste management, it works for whatever you do. So what's stopping you?"], links: [{ index: 0, phrase: "Operator's Brain", href: "/guides/business-brain" }] },
    ],
    related: ["/stories/mne-waste", "/ai-automation-johannesburg", "/workshop", "/stories"],
  },
  {
    path: "/ai-proposal-automation", kind: "service", published: SEO_PUBLISHED, updated: "2026-12-24",
    title: "AI Proposal Automation for Business | GrowthCred SA",
    description: "Cut proposal turnaround with AI drafted from your own scope, pricing and voice, with every figure checked by a person. Founder-led from Johannesburg.",
    heading: "AI proposal automation that sounds like you and checks its facts.",
    answer: "AI proposal automation drafts proposals from your approved scope, pricing rules, and past work so every quote stops queueing behind the founder. Missing details come back as questions rather than guesses, and a named person checks every price and commitment before sending.",
    heroPhoto: {
      src: "/images/private-ai/team-laptop.jpg",
      webp: "/images/private-ai/team-laptop.webp",
      alt: "Two colleagues reviewing a draft together on a laptop in a bright office",
      width: 1200,
      height: 800,
      stickers: ["Approved pricing", "Human check"],
    },
    intro: "Proposals are where you lose days. Why? Because you're the only one who knows the scope, the pricing logic and how the business talks. So I build a proposal system from that knowledge. First drafts arrive in your voice. Your team just checks them.",
    sections: [
      { title: "Why proposals wait for the owner", paragraphs: ["A proposal pulls together things that usually live in one head. What you agreed in the meeting. What you can deliver. How you price. What you've promised before. If none of that is written down, every proposal queues behind your calendar.", "A generic AI tool won't fix that on its own. It's never seen your scope, your prices or your past proposals. So it writes something that could be for anyone. And someone still has to rewrite it."] },
      { title: "What we build", paragraphs: ["We start by writing down how you actually quote. Your services. Your pricing rules. Your standard terms. The structure you use. The proposals that won. That becomes the context the AI works from.", "Then we build the drafting workflow. It turns your meeting notes into a first draft. Anything missing comes back as a question, not a guess.", "Then the review step. A named person checks prices, dates and commitments before anything goes out.", "And we measure the whole task, corrections included, against how long it takes you today. So you'll know it worked."] },
      { title: "What clients have reported", paragraphs: ["TaiAscend reported that a document process that took three days now takes two hours.", "Will you get the same? That depends on your process, and on how consistently your team uses the system. That's why we agree what to measure before we build."] },
      { title: "What stays human", paragraphs: ["The AI drafts. You decide. Prices, discounts, deadlines and anything contractual come from approved sources. They get checked before sending. Missing information stays a question in the draft. Never a confident guess."] },
    ],
    faq: [
      { q: "Will the proposals sound generic?", a: "No. We build the system from your own services, pricing rules, terms and past proposals, so drafts start in your voice. That's the difference from asking a general AI tool cold." },
      { q: "Does AI set the prices?", a: "No. Prices and commercial terms come from rules you approve. A named person checks every figure before a proposal goes out." },
      { q: "How fast can proposals get?", a: "TaiAscend reported a document process going from three days to two hours. For your process, we agree what to measure before we build. I won't promise you a number up front." },
      { q: "Do I need special software?", a: "Tell us which tools you use today. We look at the workflow and your tools before we promise any integration, and tool costs are agreed separately." },
    ],
    related: ["/ai-for-accountants", "/ai-automation-south-africa", "/ai-consulting-south-africa", "/tools/admin-time-calculator", "/guides/ai-business-proposals-faster", "/guides/ai-proposals-and-follow-ups", "/ai-follow-up-automation", "/data-and-security", "/stories", "/call"],
  },
  {
    path: "/ai-follow-up-automation", kind: "service", published: SEO_PUBLISHED, updated: "2026-12-24",
    title: "AI Lead Follow-Up Automation for SMEs | GrowthCred SA",
    description: "Stop losing deals to slow replies. We build AI follow-up drafting from your own knowledge, with a person approving what goes out. Founder-led in Johannesburg.",
    heading: "Follow up while the lead is still warm.",
    answer: "AI lead follow-up automation drafts your next reply from your call notes, offers, and house tone while the buyer is still warm. Uncertain details are flagged separately instead of guessed, and a person on your team approves every message before it goes out.",
    heroPhoto: {
      src: "/images/the-outcome.jpg",
      webp: "/images/the-outcome-640.webp 640w, /images/the-outcome-1200.webp 1200w",
      alt: "A business owner working calmly at a clear office desk with a laptop",
      width: 1200,
      height: 896,
      stickers: ["Warm follow-ups", "Human approves"],
    },
    intro: "When every follow-up waits for you, leads go cold while you're busy. So I build a follow-up system from your knowledge. What you sell. How you talk. What you promised in the last conversation. The next message gets drafted in minutes. A person approves it.",
    sections: [
      { title: "Where follow-ups break down", paragraphs: ["Follow-ups rarely fail because nobody cares. They fail because a good one needs context. Who's the lead? What did you discuss? What's the next step? What can you honestly offer? When that sits with one person, the message waits for them.", "Slow replies are a quiet cost. You won't see them in a report. You'll see them in deals that went to whoever answered first."] },
      { title: "What we build", paragraphs: ["First, we write your business context down once. Your offers. Your tone. Your standard next steps.", "Then the AI drafts each follow-up from your meeting or call notes. Not from memory. Anything uncertain gets listed separately, so it can't slip into the email as a promise.", "And a person approves every message before it reaches a customer."] },
      { title: "Start with one kind of follow-up", paragraphs: ["Your fastest win is one message you send over and over. The day-after-meeting summary. The quote reminder. The check-in after delivery.", "We build one as part of our South African AI automation work. We measure it against how you do it today. Then you decide what to add."], links: [{ index: 1, phrase: "South African AI automation", href: "/ai-automation-south-africa" }] },
    ],
    faq: [
      { q: "Will messages go out without anyone checking?", a: "Not unless you decide that for one specific, low-risk message. By default a person approves every customer-facing message. Uncertain facts get flagged, never guessed." },
      { q: "Does it work with WhatsApp and email?", a: "Tell us which channels and tools you use. We look at the workflow and the tools before we promise any connection. Naming a tool isn't a promise of an existing connector." },
      { q: "How is this different from a CRM sequence?", a: "A sequence sends the same template to everyone. This drafts each follow-up from what you actually discussed and from your business context. Then a person approves it." },
    ],
    related: ["/ai-automation-south-africa", "/ai-consulting-south-africa", "/tools/admin-time-calculator", "/guides/ai-proposals-and-follow-ups", "/ai-proposal-automation", "/ai-admin-automation", "/data-and-security", "/call"],
  },
  {
    path: "/ai-admin-automation", kind: "service", published: SEO_PUBLISHED, updated: "2026-12-24",
    title: "Hire Someone to Automate Admin with AI | GrowthCred",
    description: "Hire GrowthCred to automate repetitive admin in South Africa. Built from your knowledge. A person still reviews. First result within 14 days.",
    heading: "Admin that no longer waits for the owner.",
    heroPhoto: {
      src: "/images/the-drain.jpg",
      webp: "/images/the-drain-640.webp 640w, /images/the-drain-1200.webp 1200w",
      alt: "An office desk piled with admin folders, spreadsheets and urgent sticky notes",
      width: 1200,
      height: 896,
      stickers: ["14-day target", "Human reviews"],
    },
    answer: "You can hire us to automate the admin that waits on you. We write down how your business works, then build systems that draft the repeat work. A person still reviews it. The first result is targeted within 14 days. There is no single price. We quote after we have seen the workflow.",
    intro: "Drowning in admin? Your first thought is probably to outsource it. There's another option. Build systems that do the repetitive part from your own knowledge, and keep people for the judgement. I design and install those systems with your team.",
    sections: [
      { title: "The admin that traps the founder", paragraphs: ["Reports. Quotes. Recurring emails. Internal questions. Status updates. Research. None of it is hard. But most of it needs someone who knows how the business works. In an owner-led firm, that's you.", "The cost isn't just the hours. It's you doing low-value work when your decisions are worth far more. Put your weekly hours into the admin time calculator to see the annual figure."], links: [{ index: 1, phrase: "admin time calculator", href: "/tools/admin-time-calculator" }] },
      { title: "What I saw in the room", paragraphs: ["Every owner at my first Operator Intensive walked in with the same problem. Their business depended entirely on them. By the end of the day, they'd built working systems. One of them, Sandile of MNE Waste, is now fully operational."] },
      { title: "Automation or outsourcing?", paragraphs: ["Outsourcing moves the work to another person. And that person still needs your knowledge to do it well. Automation writes that knowledge down once and uses it every time.", "Most businesses end up with both. Systems do the repetitive drafting. People review, decide and handle exceptions. My comparison guide walks through the trade-offs honestly. Including where a person is still the better answer."], links: [{ index: 1, phrase: "comparison guide", href: "/guides/admin-assistant-vs-ai-automation" }] },
      { title: "How we approach it", paragraphs: ["Every engagement runs the same three steps as our AI consulting work. First, the audit. We map your admin, how often it happens and who it waits for. Then we put a rand value on those hours.", "Second, deploy. We build the first system on the task worth the most. The first result is targeted within 14 days.", "Third, embed. We review monthly and add capabilities as your business changes."], links: [{ index: 0, phrase: "AI consulting", href: "/ai-consulting-south-africa" }] },
    ],
    faq: [
      { q: "Can I hire you to automate my admin?", a: "Yes. Apply and tell us the admin that waits on you. We quote after we see the workflow. A person still reviews the output. The first result is targeted within 14 days." },
      { q: "Is this cheaper than hiring an admin assistant?", a: "It depends on the work. Use the admin time calculator to put a value on your hours, then read the comparison guide. Repetitive drafting suits automation. Judgement and relationships often suit a person." },
      { q: "Which admin tasks are good candidates?", a: "Repeated, rules-based work with clear inputs. Proposal drafts, follow-ups, reports, recurring internal questions and research. If a task depends on incomplete records, it may need a process fix first.", aLink: { phrase: "Proposal drafts", href: "/ai-proposal-automation" } },
      { q: "Will my team lose their jobs?", a: "The aim is to take repetitive drafting off whoever is stuck doing it. Including you. People stay responsible for review, decisions and exceptions." },
    ],
    related: ["/tools/admin-time-calculator", "/ai-automation-south-africa", "/ai-consulting-south-africa", "/corporate-ai-training", "/data-and-security", "/guides/admin-assistant-vs-ai-automation", "/guides/choose-ai-tools-small-business", "/call"],
  },
  {
    path: "/ai-for-waste-management", kind: "service", published: SEO_PUBLISHED,
    title: "AI for Waste Management Companies in SA | GrowthCred",
    description: "How waste management companies use AI built from their own knowledge for compliance paperwork, contracts and admin. See how MNE Waste built its system.",
    heading: "AI for waste management companies.",
    intro: "Waste management runs on trucks, drivers, compliance and municipal contracts. And most of that knowledge lives with you, the owner. MNE Waste's founder built his Operator's Brain in one day with us. If AI can handle that, it can handle whatever you do.",
    introLink: { phrase: "Operator's Brain", href: "/guides/business-brain" },
    images: [
      { src: "/images/stories/mne-waste-website.jpg", alt: "MNE Waste website: simplifying medical waste disposal for every facility", width: 344, height: 256, caption: "MNE Waste, a GrowthCred client." },
    ],
    sections: [
      { title: "Where the owner gets stuck", paragraphs: ["You carry a heavy load of paperwork and coordination. Compliance documents. Contracts and tenders. Client reports. Driver messages. Scheduling questions. Most of it follows rules you know by heart. But you've never written them down.", "That's exactly what an AI system needs. Without it, generic tools give you generic answers."] },
      { title: "Where AI helps first", paragraphs: ["Start with documents that repeat, follow clear rules and have a person who can check them.", "Client reports and service summaries, drafted from the job records you already keep. First drafts of tender and contract responses from your standard information. Answers to the procedure questions your drivers and staff keep asking, so they're not waiting on you. And follow-ups and quotes for new facilities, in your voice."], links: [{ index: 1, phrase: "quotes for new facilities", href: "/ai-proposal-automation" }] },
      { title: "Compliance stays with people", paragraphs: ["Compliance documents carry legal weight. So AI drafts and organises them from your approved information. A responsible person checks and signs off. We agree those review points before we build anything."] },
      { title: "The MNE Waste story", paragraphs: ["Sandile runs MNE Waste. They collect and dispose of waste, including medical waste. He came to my first Operator Intensive. He built his Operator's Brain in one day. He's now fully operational. Read the full story."], links: [{ index: 0, phrase: "Operator's Brain", href: "/guides/business-brain" }] },
    ],
    faq: [
      { q: "Can AI handle waste management compliance?", a: "AI can draft and organise your compliance paperwork from approved information. That saves you time. A responsible person still checks and signs off, because the documents carry legal weight." },
      { q: "Do you have waste management clients?", a: "Yes. MNE Waste built its Operator's Brain with us at the first Operator Intensive and is now fully operational." },
      { q: "Where do we start?", a: "With one repeated document or question that currently waits for you. We measure it before and after. Then we decide what to build next." },
    ],
    related: ["/stories/mne-waste", "/ai-admin-automation", "/stories/operators-intensive-wework-rosebank", "/call"],
  },
  {
    path: "/ai-for-beauty-and-cosmetics", kind: "service", published: SEO_PUBLISHED,
    title: "AI for Beauty and Cosmetics Brands | GrowthCred SA",
    description: "Beauty and cosmetics brands use AI built from their own products and voice for content, bookings and customer questions. See Demure International's story.",
    heading: "AI for beauty and cosmetics brands.",
    intro: "Your brand runs on orders, inventory, client bookings and a constant stream of content. All in a voice your customers recognise. Macaela Oor of Demure International (Enigma Essentials) put it simply after one session. Her AI has been operating a lot better.",
    quote: { text: "My Claude has been operating a lot better since the last session.", by: "Macaela Oor, Demure International (Enigma Essentials)" },
    sections: [
      { title: "Why generic AI sounds off-brand", paragraphs: ["Your brand lives or dies on its voice. A general AI tool has never read your product range, your ingredient notes or the way you talk to clients. So its captions and replies sound like everyone else's.", "The fix is context. Your products, your customers, your tone and your rules. Written down once. Given to the AI before it writes a word."] },
      { title: "Where AI helps first", paragraphs: ["Start with work that repeats every week and has a clear standard.", "Product descriptions and social captions in your brand voice. Booking confirmations, reminders and reschedules. Answers to the product and order questions you get every day. And a weekly summary of orders and stock from the records you already keep."] },
      { title: "Claims stay checked", paragraphs: ["Anything about ingredients, results or which skin types a product suits gets checked. A person checks it against your approved product information before it's published. The AI drafts. You decide what your brand promises."] },
    ],
    faq: [
      { q: "Will AI content sound like my brand?", a: "Only if it's built from your brand. We write down your products, customers, tone and rules first. So drafts start in your voice, not a generic one." },
      { q: "Can AI answer customer questions about my products?", a: "It can draft answers from your approved product information. Anything about ingredients, results or suitability gets checked by a person before it goes out." },
      { q: "Do you work with beauty brands?", a: "Yes. Demure International, the company behind Enigma Essentials, worked with us. Macaela's words about the result are on this page." },
    ],
    related: ["/stories/demure-international", "/ai-follow-up-automation", "/guides/business-brain", "/call"],
  },
  {
    path: "/ai-for-financial-services", kind: "service", published: "2026-09-25", updated: "2026-12-24",
    title: "Finance Automation in South Africa | GrowthCred",
    description: "AI workflows for South African finance teams and FSPs. Draft packs and updates from approved figures. A professional still signs off. Not financial advice.",
    heading: "AI for finance work that still needs a professional at the controls.",
    heroPhoto: {
      src: "/images/private-ai/stacks-of-files.jpg",
      webp: "/images/private-ai/stacks-of-files.webp",
      alt: "Tall stacks of paper files and folders on an office desk",
      width: 1200,
      height: 800,
      stickers: ["Approved figures", "Professional signs off"],
    },
    answer: "Finance automation at GrowthCred prepares the work around the decision. We draft management packs, meeting notes and client updates from figures you have approved. A professional on your team still checks the numbers and signs off. We do not give financial advice. I have not published a finance case study, so I will not invent one.",
    intro: "You don't need another tool that gives you a fast answer nobody can defend. You need a controlled way to prepare recurring work from approved information. One that shows you what's missing. And hands every decision that matters to the right person.",
    sections: [
      { title: "The real problem is the work around the decision", mark: "industry", paragraphs: ["Month-end commentary. Management packs. Review prep. Meeting notes. Document requests. The same client questions, again. They all eat your senior people's time. The maths may already be in the system. But the explanation, the checking and the follow-up still wait for the same finance lead, partner or adviser.", "A general AI tool won't fix that by itself. If every person uses different prompts and different sources, you get inconsistent drafts, unclear data handling and more time checking what the tool invented.", "Sound familiar? Your monthly packs get rebuilt by hand for every audience. Client questions interrupt your senior people, because the approved answer is scattered across files and email. Onboarding and review packs stall on missing documents, and nobody can safely guess what's absent.", "And your team measures how fast the draft appears. Not the prep, correction and review time around it."] },
      { title: "A better way to look at it", paragraphs: ["Don't ask whether AI can do finance. Ask which part of one of your repeated workflows can be prepared safely before professional judgement starts. The useful unit isn't a prompt. It's a controlled handoff. Approved inputs. A defined output. A named reviewer. A route for exceptions.", "That keeps the judgement with your accountants, finance leaders and licensed advisers. The system does the preparation and the consistency. The professional checks the figures, the interpretation, the suitability and the message."] },
      { title: "Start with one controlled workflow", paragraphs: ["Pick a task that happens often, has clear source material and already ends with a person reviewing it. Record how long the whole task takes today, corrections included. Pilot it on representative redacted examples. Then compare elapsed time, review time, missing-input cases and errors before you expand.", "Where would I start with you? Management-pack commentary drafted from your approved figures, with every variance linked back to its source. Accounting-firm proposal preparation and engagement letters drafted from your approved fee schedule. Or meeting notes turned into a summary and action register for a professional to approve.", "Onboarding or review checklists that flag missing information instead of filling the gap. And your recurring client or management updates, drafted from approved facts, with a person approving what gets sent."], links: [{ index: 1, phrase: "proposal preparation", href: "/ai-proposal-automation" }] },
      { title: "Where the boundary belongs", paragraphs: ["GrowthCred does not replace an accountant, a finance officer, a compliance function or a licensed financial adviser. We don't position a general AI model as the maker of credit decisions, investment recommendations, financial statements, filings or anything that affects a customer.", "Before we build, your firm decides which information may be used. Who may see it. What must be kept. What the system must never do. Who signs off. And installing a tool doesn't make a workflow compliant with POPIA or financial-sector rules. Nobody can sell you that."], links: [{ index: 1, phrase: "POPIA", href: "/guides/private-ai-popia" }] },
      { title: "Workshop or implementation?", mark: "diy", paragraphs: ["Take the one-day workshop if your team needs a shared method and wants to build the first controlled workflow themselves. Bring a made-up or redacted example. You leave with a mapped task, an approved context pack, a review checklist and a way to measure the pilot. Not just a list of prompts.", "Request a call when the workflow crosses tools, needs permissions or repeatable input handling, or has to be handed over across a team. We scope one workflow. We define the acceptance tests. We build and test it with your reviewers. Then we agree ownership and support before wider use."] },
      { title: "Who has the strongest fit", paragraphs: ["The clearest fit? An accounting, bookkeeping, outsourced-finance, fractional-CFO, advisory or brokerage team of roughly 3 to 50 people. Recurring document work. A professional reviewer you can name. Internal finance teams in owner-led businesses fit for the same reason.", "A bargaining council or a professional institute often has the same pressure. The report has to be accurate. The personal information has to stay put.", "Large banks and insurers are investing heavily in AI. But their model-risk, procurement, security and integration requirements need a different kind of engagement. I'll only take on work that matches our capacity and your governance."], links: [{ index: 1, phrase: "bargaining council", href: "/ai-training-for-bargaining-councils-statutory-bodies" }] },
      { title: "Who's telling you this", paragraphs: ["I'll be straight with you. I haven't published a finance case study yet, so I won't show you one. What I have done: I co-developed an AI system presented at Parliament. I've given seven AI talks at WeWork Johannesburg. And I build every workflow the same controlled way, with the professional at the controls."] },
    ],
    faq: [
      { q: "Do you do finance automation in South Africa?", a: "We prepare recurring finance work with AI. Packs, notes and updates come from figures you approved. A professional still signs off. We do not give financial advice, and we have not published a finance case study." },
      { q: "Can AI give financial advice or approve credit?", a: "That's not the offer. We focus on controlled preparation, drafting and internal workflows. Licensed advice, credit decisions, financial statements, filings and other consequential decisions stay with properly authorised people and your compliance process." },
      { q: "What finance workflow should we start with?", a: "Pick a task you do often, with approved source material and a person who already reviews it. Management-pack commentary, meeting summaries, missing-document checklists or recurring client-update drafts all work well." },
      { q: "Should we choose the workshop or implementation?", a: "Take the workshop if your team wants to learn the method and build a first controlled workflow. Request a call if the process crosses systems, needs permissions or must be mapped, built, tested and handed over for you." },
      { q: "Can we use real client financial data in the workshop?", a: "Bring a made-up or properly redacted example, unless your organisation has explicitly approved something else. Data access, retention and tool permissions go into the implementation scope before real information is used." },
    ],
    ctas: [{ to: "/call", label: "Request a call" }, { to: "/workshop", label: "Explore the workshop" }],
    sources: [
      { label: "SARB & FSCA: Artificial Intelligence in the South African Financial Sector (2025)", href: "https://www.resbank.co.za/en/home/publications/publication-detail-pages/prudential-authority/pa-public-awareness/Communication/2025/AI-in-the-South-African-Financial-Sector" },
      { label: "FSCA & Prudential Authority: report release and key findings (2025)", href: "https://www.fsca.co.za/News%20Documents/Press%20Release%20-%20Artificial%20Intelligence%20in%20the%20South%20African%20Financial%20Sector%20Final_24%20November%202025.pdf" },
    ],
    related: ["/ai-for-accountants", "/ai-consulting-south-africa", "/ai-automation-south-africa", "/corporate-ai-training", "/data-and-security", "/tools/admin-time-calculator", "/guides/ai-challenges-south-africa", "/guides/how-we-work-first-30-days", "/workshop", "/call"],
  },
  {
    path: "/ai-for-law-firms", kind: "service", published: "2026-09-25", updated: "2026-12-24",
    title: "AI for Law Firms and Lawyers in South Africa | GrowthCred",
    description: "AI for law firms and lawyers in South Africa: controlled intake, matter summaries, chronologies and client updates. Your practitioner still checks each draft.",
    heading: "AI for law firms, without outsourcing professional judgement.",
    answer: "We build controlled AI workflows for South African law firms around matter intake, chronologies, precedent-based first drafts, and client updates. We do not offer autonomous legal research or legal advice. A practitioner on your team verifies every authority, deadline, and client commitment.",
    heroPhoto: {
      src: "/images/private-ai/stacks-of-files.jpg",
      webp: "/images/private-ai/stacks-of-files.webp",
      alt: "Tall stacks of paper files and folders on an office desk",
      width: 1200,
      height: 800,
      stickers: ["Verified sources", "Practitioner signs off"],
    },
    intro: "You don't need faster plausible text. You need a repeatable way to collect the facts, organise the matter and prepare first drafts. While a legal practitioner stays responsible for every authority, proposition, deadline and client commitment.",
    sections: [
      { title: "Where legal work quietly loses time", mark: "industry", paragraphs: ["New enquiries come in by phone, email and WhatsApp. But the facts, the conflict-check information and the documents are incomplete. So your fee earner spends the first paid hour rebuilding what intake should have captured.", "Chronologies and matter summaries get rebuilt from scattered notes and attachments. Client updates wait, even when the work is moving. And partners review drafts that follow a different structure every time. Why? Because your preferred questions, precedents and escalation rules live in people's heads.", "Throw a general AI tool at that without controls, and you just move the problem. The draft appears fast. Then a practitioner spends the saved time checking unsupported propositions, invented authorities and missing facts."] },
      { title: "A better way to look at it", paragraphs: ["Separate legal judgement from workflow labour. A controlled system can collect the facts you supply and spot missing documents. It can organise a chronology, compare a clause with an approved precedent or prepare a client update. The practitioner verifies it and makes every legal decision.", "The aim isn't for you to trust AI more. It's to make your verification visible. Approved sources. Source references. A review checklist. A named matter owner. And an exception path when the information is incomplete."] },
      { title: "Fix one matter workflow first", paragraphs: ["Pick one repeated stage of one practice area. Map the inputs, your approved precedent or playbook, the output, what the system must never do and who signs off. Test it with made-up, redacted or properly authorised matters. Then measure the whole task, review and correction time included.", "Where would I start? An intake pack that collects the matter facts and flags missing conflict-check information for a person to decide. Or a chronology or matter summary built only from supplied documents, with references back to them.", "Or a first-draft structure from one of your approved precedents, with unconfirmed facts marked as questions. Or a client-update draft from your approved matter notes, checked and sent by the responsible practitioner."] },
      { title: "What must stay with the practitioner", paragraphs: ["Every authority, legal proposition, deadline, material fact and quotation you rely on gets checked against the authoritative source before it reaches advice, pleadings or court. GrowthCred does not offer autonomous legal research. Or legal advice, conflict decisions, automatic filing or trust-account actions.", "Your firm defines the confidentiality, privilege, supervision, access and retention rules. Read our POPIA and data security page for how we scope safe boundaries. The Legal Practice Council's ethics material deals with the consequences of false AI-generated authorities. A fast draft never removes your duties. You still verify every authority."], links: [{ index: 1, phrase: "POPIA and data security", href: "/data-and-security" }] },
      { title: "Workshop or implementation?", mark: "diy", paragraphs: ["Take the one-day workshop when your partners and staff need one safe-use method and want to build the first workflow themselves. You'll work on a made-up or redacted matter. You leave with a mapped workflow, a source-and-verification checklist, escalation rules and a pilot scorecard.", "Request a call through our AI consulting team when a practice group wants us to map, build, test and hand over a repeatable workflow. Intake, chronology, first draft or client update. Your nominated practitioner defines what counts as acceptable. And stays responsible for the professional output."], links: [{ index: 1, phrase: "AI consulting", href: "/ai-consulting-south-africa" }] },
      { title: "Who has the strongest fit", paragraphs: ["Boutique and small-to-mid-sized teams fit best. Commercial, property, employment, family, conveyancing and litigation. Especially when you handle repeated matter patterns and partner review is the bottleneck. Start with something operational and bounded. Not your hardest point of law.", "National firms may have the appetite. But their information-security, conflicts, procurement and integration requirements are heavy. We only scope work that fits our capacity and your governance."] },
      { title: "Where the money leaks", paragraphs: ["Want the numbers? Clio's 2025 benchmarks say the average lawyer records 3.0 billable hours in an eight-hour day. And collects 2.4. I've written up where the rest goes in the law-firm billing guide."] },
      { title: "Who's telling you this", paragraphs: ["I haven't published a law-firm case study yet, so I won't pretend. What I have done: I co-developed an AI system presented at Parliament. I've given seven AI talks at WeWork Johannesburg. And I build every workflow the same way, with the practitioner at the controls.", "If you train a council or an institute, you still sign the work. Start on the councils page. Team training itself is corporate AI training."], links: [{ index: 1, phrase: "councils page", href: "/ai-training-for-bargaining-councils-statutory-bodies" }, { index: 1, phrase: "corporate AI training", href: "/corporate-ai-training" }] },
    ],
    faq: [
      { q: "Can the system do legal research for us?", a: "We don't offer unsupervised legal research or autonomous legal advice. Any research aid must point back to authoritative sources. And a legal practitioner verifies every authority and proposition before professional use." },
      { q: "What law-firm workflow should we start with?", a: "Start with a stage you repeat every week. Intake, a chronology from supplied documents, a precedent-based first-draft structure or a client-update draft. Don't begin with your firm's hardest legal judgement." },
      { q: "How do we protect confidential information?", a: "Use made-up or redacted material in the workshop. For implementation, your firm approves the tools, permissions, data access, retention and supervision rules before real matter information is used." },
      { q: "Should we choose the workshop or implementation?", a: "Take the workshop to teach your team one shared method and build a first workflow. Request a call when you want the workflow mapped, built, tested and handed over, with a practitioner-defined acceptance test." },
    ],
    ctas: [{ to: "/call", label: "Request a call" }, { to: "/workshop", label: "Explore the workshop" }],
    sources: [
      { label: "Legal Practice Council: Guide for Professional Legal Ethics (2026)", href: "https://lpc.org.za/wp-content/uploads/2026/03/b-LPC-Guide-for-Professional-Legal-Ethics-ito-Regulation-610b.pdf" },
      { label: "Thomson Reuters: 2025 GenAI report for legal professionals", href: "https://legal.thomsonreuters.com/blog/genai-report-executive-summary-for-legal-professionals-tri/" },
      { label: "Clio: 2025 Legal Trends Report", href: "https://www.clio.com/resources/legal-trends/read-online/" },
      { label: "Clio: law firm KPIs and benchmarks, 2025", href: "https://www.clio.com/resources/legal-trends/benchmarks/" },
    ],
    related: ["/ai-consulting-south-africa", "/corporate-ai-training", "/data-and-security", "/tools/admin-time-calculator", "/guides/law-firm-billing-leakage", "/guides/ai-challenges-south-africa", "/workshop", "/call"],
  },
  {
    path: "/ai-for-accountants", kind: "service", published: "2027-01-01", updated: "2027-01-01",
    title: "AI for Accountants and Accounting Firms in SA | GrowthCred",
    description: "AI for accountants and accounting firms in South Africa. Draft client letters, proposals and document lists from files you approve. Your accountant signs off.",
    heading: "AI for accountants and accounting firms in South Africa.",
    heroPhoto: {
      src: "/images/private-ai/stacks-of-files.jpg",
      webp: "/images/private-ai/stacks-of-files.webp",
      alt: "Tall stacks of paper files and folders on an office desk",
      width: 1200,
      height: 800,
      stickers: ["Drafts from your files", "Accountant signs off"],
    },
    answer: "AI for accountants at GrowthCred means we set up AI that prepares the repeat work in your firm. It can draft client letters, proposals, engagement letters and lists of missing documents. It works from files you approve. An accountant on your team still checks the work and signs it off. We do not replace your accountant. We have not published an accounting case study yet, so we will not show you one.",
    intro: "Your team drafts the client letter. Your accountant checks it and signs it off.",
    heroCtas: true,
    ctas: [{ to: "/call", label: "Request a call" }, { to: "/workshop", label: "Explore the workshop" }],
    sections: [
      { title: "Where accounting firms lose time", mark: "industry", paragraphs: [
        "Client files come in by email and WhatsApp. But papers are often missing. So your team chases the same client again and again.",
        "Month-end packs, client letters and proposals get built by hand. Each one waits for a senior person to check it.",
        "The same client questions come back every month. Your team answers them from memory. Or they come to you.",
        "You did not start your firm to chase papers and fix drafts. But when every check lands on you, you cannot let go.",
      ] },
      { title: "A better way to look at it", paragraphs: [
        "Split the prep from the judgement. AI can collect the papers you list. It can draft a letter from facts you approved. It can flag what is missing.",
        "Your accountant still checks the numbers. Your accountant still gives the advice and signs off.",
        "The aim is not to trust AI more. The aim is to see where each draft came from, and who checked it.",
      ] },
      { title: "Start with one task you repeat", paragraphs: [
        "Pick one task that comes back every week. It should have clear source files. And a person should already check it.",
        "Write down how long it takes today. Count the fixes too. Try it on made-up or redacted examples. Then compare.",
        "Where would I start with you?",
        "A list of missing client documents, drafted from your own checklist. A client letter or update, drafted from facts you approved.",
        "A proposal or engagement letter, drafted from your approved fee list. Answers to repeat client questions, drafted from your own notes. Your team checks each one before it goes out.",
      ], links: [{ index: 4, phrase: "proposal", href: "/ai-proposal-automation" }] },
      { title: "What stays with your accountant", paragraphs: [
        "Tax work, financial statements, audits and advice stay with your qualified people. GrowthCred does not replace an accountant, a bookkeeper or an auditor.",
        "AI can get facts wrong. So a person checks every draft against the source before it goes to a client.",
        "Your firm decides which files AI may use. Your firm decides who may see them. And your firm decides what AI must never do.",
      ] },
      { title: "Client files and POPIA", paragraphs: [
        "Your clients trust you with tax and money records. So where those files go matters.",
        "In a workshop, your team uses made-up or redacted examples. For a build, your firm approves the tools, access and storage before real client files are used.",
        "Private AI runs on equipment we choose, set up and look after for you. The aim is that client files are not pasted into a public chat.",
        "This is not legal advice. Your firm and your advisers decide what POPIA asks of you. Read how we handle data and security.",
      ], links: [{ index: 2, phrase: "Private AI", href: "/private-ai" }, { index: 3, phrase: "data and security", href: "/data-and-security" }] },
      { title: "Workshop or implementation?", mark: "diy", paragraphs: [
        "Take the one-day online workshop if your team wants to learn the method and build a first workflow itself. Bring a made-up or redacted example.",
        "Request a call if you want us to map, build, test and hand over the workflow for you. We scope one task first. Your reviewer sets what counts as a good draft.",
      ], links: [{ index: 0, phrase: "one-day online workshop", href: "/workshop" }] },
      { title: "Who has the strongest fit", paragraphs: [
        "Small and mid-sized accounting, bookkeeping and tax practices fit best. So do firms where client papers, letters and proposals still wait for the owner or a partner.",
        "If you run a finance team inside a business, see our finance automation page.",
        "I have not published an accounting case study yet, so I will not pretend. What I have done: I co-developed an AI system presented at Parliament. I have given seven AI talks at WeWork Johannesburg. And I build every workflow the same way, with your accountant at the controls.",
      ], links: [{ index: 1, phrase: "finance automation page", href: "/ai-for-financial-services" }] },
    ],
    faq: [
      { q: "How can AI help accountants?", a: "AI can prepare repeat work. It can draft client letters, proposals and lists of missing documents from files you approve. Your accountant still checks the work and signs it off." },
      { q: "Is this an AI course for accountants?", a: "No. This page is for firm owners who want AI set up in their practice. If you want your team trained, see our corporate AI training.", aLink: { phrase: "corporate AI training", href: "/corporate-ai-training" } },
      { q: "Can AI prepare tax returns or sign off financial statements?", a: "That is not the offer. We help with prep, drafts and repeat admin. Tax work, statements, audits and advice stay with your qualified people." },
      { q: "Can we use real client files in the workshop?", a: "Bring a made-up or redacted example, unless your firm has approved something else. Before real client files are used, your firm approves the tools, access and storage." },
      { q: "Where do we start?", a: "Start with one task you repeat every week, such as chasing missing documents or drafting client letters. Request a call and we will look at that task with you." },
    ],
    close: { line: "Your clients still get careful work. Your team just stops waiting for you.", ask: "Want us to look at one task in your firm? Request a call.", cta: { to: "/call", label: "Request a call" } },
    related: ["/ai-for-financial-services", "/ai-proposal-automation", "/company-brain", "/private-ai", "/corporate-ai-training", "/data-and-security", "/guides/staff-chatgpt-client-files-popia", "/workshop", "/call"],
  },
  {
    path: "/ai-automation-johannesburg", kind: "service", published: SEO_PUBLISHED, updated: "2026-12-24",
    title: "AI Automation in Johannesburg, Rosebank | GrowthCred",
    description: "AI automation from Rosebank, Johannesburg. In-person sessions or online across Gauteng. Proposals, admin and corporate team training for owner-led firms.",
    heading: "AI automation in Johannesburg, from Rosebank.",
    heroPhoto: {
      src: "/images/private-ai/joburg-skyline.jpg",
      webp: "/images/private-ai/joburg-skyline.webp",
      alt: "Johannesburg city skyline at golden hour",
      width: 1200,
      height: 727,
      stickers: ["Rosebank", "Gauteng"],
    },
    answer: "I run GrowthCred from Rosebank, Johannesburg. We build AI automation for owner-led firms, and we train teams in the room or online. I have given seven AI talks at WeWork Johannesburg. The first Operator Intensive sold out all five seats at WeWork Rosebank. The workshop is online, so you can join from anywhere in Gauteng.",
    intro: "I run GrowthCred from Rosebank, Johannesburg. I've given seven AI talks at WeWork Johannesburg. And the first Operator Intensive sold out all five seats at WeWork Rosebank. This is home.",
    sections: [
      { title: "Built here, with owners from here", paragraphs: ["Johannesburg runs on owner-led businesses. Firms where the founder still writes the proposals, answers the questions and approves every quote. Is that you? That's the bottleneck I exist to remove.", "The first Operator Intensive ran in person at WeWork Rosebank. Five owners whose businesses depended entirely on them. They left with working systems. One of them, Sandile of MNE Waste, built his Operator's Brain that day. He's now fully operational."], links: [{ index: 1, phrase: "Operator's Brain", href: "/guides/business-brain" }] },
      { title: "In person or online", paragraphs: ["The one-day workshop and the free class run online. So you can join from anywhere in Gauteng.", "Want a Command Core engagement? Ask on the call whether working sessions can happen in person. We scope the audit, build and handover around your team.", "Want the whole team trained on their reports? Corporate AI training can run in the room in Johannesburg, or online."], links: [{ index: 2, phrase: "Corporate AI training", href: "/corporate-ai-training" }] },
      { title: "What working together looks like", paragraphs: ["Three steps through our AI consulting practice. First, an audit that puts a rand value on the hours stuck with you. Test your own weekly hours in our admin time calculator. Second, we deploy systems that do that work the way you would. Third, we embed them and track the results monthly."], links: [{ index: 0, phrase: "AI consulting", href: "/ai-consulting-south-africa" }, { index: 0, phrase: "admin time calculator", href: "/tools/admin-time-calculator" }] },
      { title: "Where Johannesburg owners start", paragraphs: ["There are three ways in. Pick the one that matches how ready you are.", "The Command Core is the full engagement, for owner-led firms from R5M to over R200M in revenue. We audit, deploy and embed across your departments.", "The one-day online workshop is for building your first systems yourself. Guided. Laptop open. Real work in hand.", "The free online class is a practical first hour on giving AI the context your business needs. All three run on the same idea. AI works when it starts from your knowledge, not a template."] },
      { title: "The work that waits in a Johannesburg business", paragraphs: ["I see the same pattern all over this city. Proposals queue behind the founder. Follow-ups wait until the evening. Admin only one person knows how to do. Those are the first tasks I look at. Because they cost you the most.", "Some of you still price every PPE quote. The quote sits until you touch it.", "Some of you still train every new hire. You still approve the work."], links: [{ index: 0, phrase: "Proposals", href: "/ai-proposal-automation" }, { index: 1, phrase: "price every PPE quote", href: "/guides/ppe-quotes-without-the-owner" }, { index: 2, phrase: "train every new hire", href: "/guides/stop-training-every-new-hire" }] },
    ],
    faq: [
      { q: "Where is GrowthCred based?", a: "Rosebank, Johannesburg. GrowthCred (Pty) Ltd is registered in South Africa, registration number 2026/229279/07." },
      { q: "Can we meet in person in Johannesburg?", a: "The first Operator Intensive ran in person at WeWork Rosebank. For an engagement, ask on the call whether in-person sessions fit your scope." },
      { q: "Do you only work with Johannesburg businesses?", a: "No. The workshop and free class are online. We scope engagements outside Johannesburg and South Africa on the call." },
      { q: "Do you run corporate AI training in Johannesburg?", a: "Yes. Corporate sessions can run in the room in Johannesburg, or online. We train on your reports. We quote per employee after a baseline." },
    ],
    related: ["/ai-consulting-south-africa", "/corporate-ai-training", "/ai-automation-south-africa", "/ai-training-south-africa", "/tools/admin-time-calculator", "/guides/ai-training-cost-south-africa", "/data-and-security", "/stories/operators-intensive-wework-rosebank", "/call"],
  },
  {
    path: "/ai-automation-uk", kind: "service", published: SEO_PUBLISHED, noindex: true,
    title: "AI Automation Services for UK Businesses | GrowthCred",
    description: "Founder-led AI automation for owner-led UK businesses, delivered online from Johannesburg, only one to two hours ahead of UK time. Request a call.",
    heading: "AI automation for UK businesses, one or two hours away.",
    intro: "Johannesburg is only one or two hours ahead of you. So working with me happens inside your normal day. I build AI systems from your own business knowledge, for owner-led UK firms that have outgrown the founder doing everything.",
    sections: [
      { title: "Your working day, almost exactly", paragraphs: ["South Africa doesn't change its clocks. So Johannesburg is two hours ahead of the UK in winter (GMT). And one hour ahead during British Summer Time. Your 10:00 call in London is 11:00 or 12:00 here. No early mornings. No late nights.", "In practice? Working sessions, reviews and handovers happen live, on video, in the same working day."] },
      { title: "Your data rules come first", paragraphs: ["Handling personal data in the UK means UK GDPR and the Data Protection Act 2018. Bring those requirements to the first call. We agree which information a system may use, who can see it and where a person reviews it. Before we build anything.", "Our own handling of personal information falls under South Africa's POPIA. The privacy policy explains how we protect information that crosses borders."] },
      { title: "Pricing", paragraphs: ["Prices on this site are in South African rand. For a UK engagement, we agree scope and price on the call. Before any work starts."] },
      { title: "Why owner-led UK firms work with us", paragraphs: ["The bottleneck in London is the same as in Johannesburg. You're the only one who knows how proposals get priced, what was promised and how the business talks. I write that down. I build systems around it. Then I track the results with you every month.", "If your team is in South Africa, start with corporate AI training, AI consulting, or the Johannesburg page."] , links: [{ index: 1, phrase: "corporate AI training", href: "/corporate-ai-training" }, { index: 1, phrase: "AI consulting", href: "/ai-consulting-south-africa" }, { index: 1, phrase: "Johannesburg page", href: "/ai-automation-johannesburg" }] },
    ],
    faq: [
      { q: "What is the time difference between the UK and South Africa?", a: "Johannesburg is two hours ahead of the UK in winter and one hour ahead during British Summer Time. South Africa doesn't change its clocks." },
      { q: "How do you handle UK GDPR?", a: "We agree which information a system may use, who can access it and where a person reviews it before we build anything. Bring your UK GDPR requirements to the first call." },
      { q: "Do you invoice in pounds?", a: "Prices on this site are in rand. We agree scope and price for UK engagements on the call, before work starts." },
    ],
    related: ["/corporate-ai-training", "/ai-consulting-south-africa", "/ai-training-south-africa", "/ai-automation-johannesburg", "/call", "/data-and-security"],
  },
  {
    path: "/ai-automation-united-states", kind: "service", published: SEO_PUBLISHED, noindex: true,
    title: "AI Automation Services for US Businesses | GrowthCred",
    description: "AI systems built from your own knowledge for owner-led US businesses, delivered online. Working hours overlap with the US East Coast every morning.",
    heading: "AI automation for owner-led US businesses.",
    intro: "Is the founder the bottleneck in your business? That's what I fix. I build AI systems from your own knowledge for owner-led US firms. And Johannesburg's afternoon is your East Coast morning. So live sessions fit the start of your day.",
    sections: [
      { title: "How the time zones work", paragraphs: ["Johannesburg is six hours ahead of New York during US daylight saving time. Seven in winter. So 09:00 in New York is 15:00 or 16:00 here. That's a reliable overlap every morning.", "The West Coast is harder. 09:00 in Los Angeles is already 18:00 or 19:00 here. So for West Coast teams, we plan fewer live sessions, prepare them well and do more of the build in between."] },
      { title: "Privacy and data", paragraphs: ["The US has no single federal privacy law. What applies depends on your state and your sector. California's consumer privacy law, for example.", "Tell us which rules apply to you on the first call. We agree what information each system may use, and where a person reviews it, before we build."] },
      { title: "What you get", paragraphs: ["The same method I use everywhere. An audit that puts a value on the hours stuck with the founder. Systems that do that work the way the founder would. Then monthly tracking once they're embedded.", "Prices on this site are in South African rand. We scope and price US engagements on the call.", "If your team is in South Africa, start with corporate AI training, AI consulting, or the Johannesburg page."], links: [{ index: 2, phrase: "corporate AI training", href: "/corporate-ai-training" }, { index: 2, phrase: "AI consulting", href: "/ai-consulting-south-africa" }, { index: 2, phrase: "Johannesburg page", href: "/ai-automation-johannesburg" }] },
    ],
    faq: [
      { q: "What hours overlap with the US?", a: "Johannesburg is six to seven hours ahead of New York. So your East Coast mornings overlap with our afternoons. West Coast overlap is short, so we plan sessions around it." },
      { q: "Is the work done remotely?", a: "Yes. Engagements outside South Africa run online. We schedule live sessions inside the hours our time zones share." },
      { q: "How is pricing handled for US clients?", a: "Prices on this site are in South African rand. We agree scope and price for US engagements on the call, before work starts." },
    ],
    related: ["/corporate-ai-training", "/ai-consulting-south-africa", "/ai-training-south-africa", "/ai-automation-johannesburg", "/call", "/data-and-security"],
  },
  {
    path: "/ai-automation-australia", kind: "service", published: SEO_PUBLISHED, noindex: true,
    title: "AI Automation for Australian Businesses | GrowthCred",
    description: "Founder-led AI automation for owner-led Australian businesses, delivered online. Your afternoon is our morning, so live sessions fit your working day.",
    heading: "AI automation for Australian businesses.",
    intro: "Your afternoon is my morning. I build AI systems from your own business knowledge for owner-led Australian firms. We meet at the end of your working day. The build happens while you sleep.",
    sections: [
      { title: "An afternoon-to-morning handover", paragraphs: ["Sydney is eight hours ahead of Johannesburg. Nine during Australian daylight saving. Perth is six hours ahead. So 08:00 here is mid-to-late afternoon on your east coast, and early afternoon in Perth.", "That rhythm works for you. You review and give feedback in your afternoon. The next version is ready when you start the next day."] },
      { title: "Privacy obligations", paragraphs: ["Many Australian businesses fall under the Privacy Act 1988 and the Australian Privacy Principles. Bring your obligations to the first call. We agree which information a system may use, who can see it and where a person reviews it. Before we build anything."] },
      { title: "Scope and pricing", paragraphs: ["Prices on this site are in South African rand. For an Australian engagement, we agree scope and price on the call, before any work starts.", "The method's the one I use everywhere. Audit, deploy, embed. Tracked monthly.", "If your team is in South Africa, start with corporate AI training, AI consulting, or the Johannesburg page."], links: [{ index: 2, phrase: "corporate AI training", href: "/corporate-ai-training" }, { index: 2, phrase: "AI consulting", href: "/ai-consulting-south-africa" }, { index: 2, phrase: "Johannesburg page", href: "/ai-automation-johannesburg" }] },
    ],
    faq: [
      { q: "What is the time difference between Australia and South Africa?", a: "Sydney is eight hours ahead of Johannesburg, or nine during Australian daylight saving. Perth is six hours ahead. Our mornings overlap with your afternoons." },
      { q: "How do you work across that gap?", a: "Live sessions sit in your afternoon. The build carries on through our day, so updates are ready for your next morning." },
      { q: "Do you work within the Australian Privacy Principles?", a: "We agree which information each system may use, and where a person reviews it, before we build anything. Bring your Privacy Act obligations to the first call." },
    ],
    related: ["/corporate-ai-training", "/ai-consulting-south-africa", "/ai-training-south-africa", "/ai-automation-johannesburg", "/call", "/data-and-security"],
  },
  {
    path: "/ai-automation-africa", kind: "service", published: SEO_PUBLISHED,
    title: "AI Automation for Businesses Across Africa | GrowthCred",
    description: "Founder-led AI automation for owner-led businesses across Africa, from Johannesburg. Most African business hubs sit within one or two hours of our time zone.",
    heading: "AI automation for businesses across Africa.",
    intro: "GrowthCred is an African company. I build AI systems for owner-led African businesses. From Lagos to Nairobi, most of the continent's business hubs sit within an hour or two of Johannesburg. So we work in your working day.",
    sections: [
      { title: "Same working day, continent-wide", paragraphs: ["Harare, Lusaka, Gaborone and Maputo share our time. Nairobi is one hour ahead. Lagos is one hour behind. Accra is two hours behind. Wherever you are on the continent, live sessions fit comfortably into office hours."] },
      { title: "Built for how African businesses actually run", paragraphs: ["Owner-led firms across Africa share a pattern. You hold the knowledge, the relationships and the approvals. The business slows down whenever you step away. So I build from your knowledge, not a foreign template. It fits how you really operate.", "Our clients include MNE Waste in waste management and Demure International in beauty and cosmetics. Different industries. One method."] },
      { title: "Data protection across borders", paragraphs: ["Many African countries now have their own data protection laws. Nigeria's Data Protection Act 2023. Kenya's Data Protection Act 2019. Tell us which apply to you.", "Our own handling of personal information follows South Africa's POPIA. That includes its rules on information that crosses borders."] },
    ],
    faq: [
      { q: "Do you work with businesses outside South Africa?", a: "Yes. Engagements outside South Africa run online, and we scope them on the call. Most African business hubs are within an hour or two of Johannesburg time." },
      { q: "Which data protection laws do you consider?", a: "The ones that apply to your business. Nigeria's Data Protection Act 2023, say, or Kenya's Data Protection Act 2019. We agree what information each system may use before we build anything." },
      { q: "What currency are prices in?", a: "Prices on this site are in South African rand. We agree scope and price for engagements outside South Africa on the call." },
    ],
    related: ["/ai-automation-south-africa", "/stories", "/ai-admin-automation", "/call", "/data-and-security"],
  },
  {
    path: "/guides/how-we-work-first-30-days", kind: "guide", published: SEO_PUBLISHED, updated: "2026-12-24",
    title: "Working With GrowthCred: Your First 30 Days Explained",
    description: "What happens after you apply: the call, the audit, the first result in 14 days and monthly tracking. How a GrowthCred AI engagement runs from day one.",
    heading: "Working with GrowthCred: what happens in the first 30 days.",
    heroPhoto: {
      src: "/images/phila-event.jpg",
      webp: "/images/phila-event-640.webp 640w, /images/phila-event-1200.webp 1200w",
      alt: "Phila Ngwenya, founder of GrowthCred, at an event",
      width: 1200,
      height: 1600,
      position: "top",
      stickers: ["Audit first", "14 days"],
    },
    intro: "Before you let anyone change how your business runs, you should know exactly what happens next. So here it is. From the application to your first monthly review.",
    sections: [
      { title: "Before day one: the application and the call", paragraphs: ["It starts with an application, not a checkout. The application tells us how your business runs and where you're stuck. So the call is a working conversation. Not a pitch.", "On the call we work out fit, scope and cost together. Engagements are limited. Not every application gets accepted."] },
      { title: "Step one: the audit", paragraphs: ["We find where you're the bottleneck. Then we put a rand value on every hour stuck in work that isn't worth your time. You get a clear list. The tasks that wait for you, how often they happen and what they cost the business.", "This is also where your rules get written down. How you price. What you promise. How you talk. Every system gets built on that."] },
      { title: "Step two: deploy, with a first result in 14 days", paragraphs: ["We build systems that do the work the way you would. We start with the task from the audit that's worth the most. The first result is due within 14 days. It's tested against real examples from your business, with your team.", "We agree the inputs, approvals and review steps before we build. We test on your real examples, not a demo. And people stay responsible for prices, commitments and anything that goes outside the business."] },
      { title: "Step three: embed and track", paragraphs: ["Once a system is live, we track it monthly. We add new capabilities as your business changes. And the first month ends with a review of what moved, measured against where you started.", "And the guarantee? If the Command Core doesn't give you back at least 20% of your week, the engagement is on us."] },
    ],
    faq: [
      { q: "How quickly will I see a result?", a: "The first result is due within 14 days of the deploy step starting. It's tested against real examples from your business." },
      { q: "How much of my time does it take?", a: "Most of it at the start. The audit needs your knowledge, because the systems are built from it. After that, your job shifts from doing to reviewing and deciding." },
      { q: "What if it doesn't work?", a: "If the Command Core doesn't give you back at least 20% of your week, the engagement is on us." },
      { q: "How do I start?", a: "Apply. The application tells us how your business runs. The call decides fit, scope and cost." },
    ],
    related: ["/ai-consulting-south-africa", "/ai-automation-south-africa", "/ai-implementation-guide", "/corporate-ai-training", "/data-and-security", "/tools/admin-time-calculator", "/stories", "/ai-admin-automation", "/guides/admin-assistant-vs-ai-automation", "/call"],
  },
  {
    path: "/guides/admin-assistant-vs-ai-automation", kind: "guide", published: SEO_PUBLISHED, updated: "2026-12-24",
    title: "Hire an Admin Assistant or Automate Admin with AI?",
    description: "Hire a person for judgement and relationships. Automate admin that repeats. Or hire GrowthCred to build that automation. We quote after we see the work.",
    heading: "Hire an admin assistant or automate with AI?",
    heroPhoto: {
      src: "/images/the-drain.jpg",
      webp: "/images/the-drain-640.webp 640w, /images/the-drain-1200.webp 1200w",
      alt: "An office desk piled with admin folders, spreadsheets and urgent sticky notes",
      width: 1200,
      height: 896,
      stickers: ["Human judgement", "Repeat admin"],
    },
    answer: "You hire a person when the work needs judgement or a relationship. You automate when the same admin repeats and the inputs are clear. You can also hire GrowthCred to build that automation for a South African firm. We quote after we see the work. A person still checks what goes out.",
    intro: "Buried in admin? The usual answer is to hire someone or outsource it. Sometimes that's right. Sometimes the better move is to automate the repetitive part and keep people for judgement. This guide helps you tell which, before you spend money.",
    sections: [
      { title: "Start with the work, not the solution", paragraphs: ["For two weeks, list the admin that waits for you. What it is. How often it happens. How long it takes. Then put a value on those hours with the admin time calculator.", "Your answer depends far more on the kind of work you're drowning in than on which option sounds modern."] },
      { title: "When a person is the better answer", paragraphs: ["Hire or outsource when your work is mostly judgement, relationships or physical tasks. Calming an upset customer. Negotiating. Chasing things in person. Calls where you need to read the room.", "A person also makes sense when your process still changes every week. Automate a process nobody has settled yet, and you just get faster confusion."] },
      { title: "When AI automation is the better answer", paragraphs: ["Automate when the work repeats, with clear inputs and a known standard. Proposal and quote drafts. Follow-ups. Reports. Recurring internal questions. Research. You write the knowledge down once and use it every time. So it doesn't walk out the door when someone resigns.", "An assistant still needs your knowledge to do the job well. A system built from that knowledge drafts in seconds what used to wait for you. And a person still checks it."], links: [{ index: 0, phrase: "Proposal and quote drafts.", href: "/ai-proposal-automation" }] },
      { title: "Compare the full cost", paragraphs: ["For a hire, count the salary, recruitment, onboarding and the time you spend managing them. For outsourcing, count the fee, the briefing and the rework. For automation, count setup, subscriptions, usage and the time spent checking output.", "My automation cost guide lists what drives a quote. Compare like with like. And treat estimated savings as estimates until you've measured them."] },
      { title: "The usual answer is both", paragraphs: ["You'll most likely end up with a mix, like most owner-led businesses. Systems take your repetitive drafting. Your people review, decide and handle the exceptions. That gets you out of the loop without taking human judgement out of it."] },
    ],
    faq: [
      { q: "Is AI automation cheaper than hiring an admin assistant?", a: "Sometimes, if your work is repetitive with clear inputs. For judgement or relationship work, a person is usually better value. Put a value on your hours first with the admin time calculator." },
      { q: "Can AI replace an admin assistant completely?", a: "Rarely. AI handles your repetitive drafting well. Your people stay better at judgement, exceptions and relationships. You'll most likely use both." },
      { q: "What about outsourcing admin overseas?", a: "Outsourcing moves the work to another person, who still needs your knowledge. Automation writes that knowledge down once. Compare the full cost of each, including briefing and checking time." },
    ],
    related: ["/tools/admin-time-calculator", "/ai-automation-south-africa", "/ai-consulting-south-africa", "/guides/ai-automation-cost-south-africa", "/ai-admin-automation", "/data-and-security", "/call"],
  },
  {
    path: "/guides/law-firm-billing-leakage", kind: "guide", published: "2026-09-28",
    title: "Law Firm Billing Leakage: Where Your Fees Go | GrowthCred",
    description: "You work eight hours and get paid for 2.4. Where law firm billing leaks, what it costs a R50M practice, and the AI system that stops it.",
    heading: "You work eight hours. You get paid for 2.4.",
    intro: "You didn't go to law school to chase invoices at 10pm. Or to rebuild your timesheet on a Friday afternoon, trying to remember what you did on Tuesday. But that's the job now, isn't it? Here's where the money goes. And how you get it back.",
    sections: [
      { title: "Your week, honestly", paragraphs: [
        "Let me describe your week. You run the firm. You also take the intake calls. You review the draft invoices. You chase the client who hasn't paid since June. And somewhere in there, you're meant to be the rainmaker who brings in new work.",
        "Then Friday comes. You sit down to capture your time. What did you do on Tuesday? You scroll your email. You check your calendar. You guess. Some of it never makes the timesheet at all.",
        "Every owner I sit down with has a version of this week. The law isn't the hard part. Running the firm is. And it's eating you alive.",
      ] },
      { title: "The number that should keep you up at night", paragraphs: [
        "Clio tracks billing data from thousands of law firms. Here's what its 2025 Legal Trends Report found. In an eight-hour day, the average lawyer records 3.0 billable hours. They invoice 2.6. They collect 2.4.",
        "Read that again. Eight hours in. 2.4 hours paid.",
        "Now look at collections. Firms collect 93% of what they invoice. Sounds close, right? Say your firm invoices R50 million a year. That's R3.5 million you did the work for and never got paid. Not because your clients are bad. Because the invoice went out late. Because nobody followed up. Because it sat in someone's inbox for three weeks.",
        "And that's only the work you invoiced. Firms bill 88% of the time they record. So every R100 of work you capture turns into about R82 in the bank. The other R18 just leaks.",
        "Then there's the wait. The median firm takes 43 days to bill its work. Then another 32 days to get paid. That's 75 days between doing the work and seeing the money. You're financing your clients. Interest free.",
        "One caveat, because you're a lawyer and you'd ask. Clio's data comes mostly from North American firms. So pull your own numbers from your practice system. Then see if yours look any better.",
      ] },
      { title: "Admin eats your most expensive hours", paragraphs: [
        "The admin isn't just annoying. It's expensive. 8am surveyed 400 legal professionals for its 2026 Admin Misery Index. 39% lose four or more productive hours a week to admin. 63% work outside normal hours. And 22% admitted they'd missed a deadline because of admin.",
        "A missed deadline. Because of admin. In a law firm.",
        "Your hour as a partner is the most expensive hour in the building. When you spend it formatting an invoice, the firm pays partner rates for clerk work. That's like paying your gardener and then mowing the lawn yourself.",
      ] },
      { title: "Why hiring doesn't fix it", paragraphs: [
        "So you hire. What does a junior associate cost you a year? Add a practice manager. Add an admin person. Write the total down. That's your bill. Every year. Before you've managed a single one of them.",
        "And they still need you. The invoice still waits for your review. The tricky intake still lands on your desk. People take leave. Someone resigns in February. Then you're back where you started, plus a recruitment fee.",
        "Doing it yourself? You're already doing it yourself. That's the problem.",
        "Buying more software? Now you've got a new login and the same Friday afternoon. Software stores the work. It doesn't do it.",
      ] },
      { title: "The fix: write your firm down once", paragraphs: [
        "Here's what I do instead. I start by writing down how your firm actually runs. Your intake questions. Your fee structures. Your engagement letter precedents. When invoices go out. How you chase. What a good client update sounds like. That's the foundation of the Command Core.",
        "Then AI does the preparation the way you would. It drafts the day's time entries from your calendar and your documents. You approve them in minutes. It drafts the invoice when a matter hits its billing stage. It sends the polite reminder on the due date. It collects the intake facts before the first call. It prepares the proposal from your approved precedents.",
        "What it connects to depends on the systems you already use. We check that before we promise anything. But the principle doesn't change. You stop doing the work. You start approving it.",
      ], links: [{ index: 1, phrase: "prepares the proposal", href: "/ai-proposal-automation" }] },
      { title: "Faster: same day, not 75 days", paragraphs: [
        "So why does this beat every other option? Three reasons. Faster, cheaper, no risk.",
        "Faster first. Right now a proposal takes days. Intake takes hours per client. Your money takes 75 days to arrive. Those are the numbers I build against.",
        "The targets are simple. Proposals out the same day you meet the client. Invoices out the week the work is done. Intake finished before the first call. We measure where you start, so you'll know exactly what moved.",
        "And it's not months of consulting. The first systems go in on day one. The full build takes 90 days. You see the first result within 14 days.",
      ] },
      { title: "Cheaper: one system, not three salaries", paragraphs: [
        "Remember that salary total you wrote down? That's what you're really comparing against. Every year. And it still needs managing.",
        "The Command Core does the preparation those hires would do. It doesn't take leave. It doesn't resign in February. It never forgets your fee structure.",
        "You get a quote after we've scoped your firm. Before you commit to anything. Put it next to your salary total. If hiring wins, hire. If we're not a fit, we'll tell you.",
      ] },
      { title: "No risk: 20% of your week back, or you don't pay", paragraphs: [
        "A lot of consultants want half the money upfront. Before they've shown you anything. You're not even sure it'll work, and they want a deposit.",
        "Here's my deal. If the Command Core doesn't give you back at least 20% of your week, the engagement is on us.",
        "So let me say it again. Faster than hiring. Cheaper than hiring. And if it doesn't work, you don't pay. Faster, cheaper, no risk.",
      ] },
      { title: "What stays with you", paragraphs: [
        "One thing doesn't change. You're the lawyer. The system prepares. You decide.",
        "It doesn't do legal research. It doesn't give advice. It doesn't file anything or touch the trust account. A practitioner checks every authority, deadline and client commitment before it goes anywhere. Why so strict? The Legal Practice Council's 2026 ethics guide deals with South African cases where AI invented the authorities.",
        "Your client data follows rules you approve. We agree the tools, the access and the retention before any real matter goes near it.",
        "Who am I to tell you this? I've given seven AI talks at WeWork Johannesburg. I co-developed an AI system presented at Parliament. I've built five companies with AI. I won't show you a law-firm case study, because I haven't published one yet. That's exactly why the guarantee exists.",
      ] },
    ],
    guide: { after: 4, line: "If this sounds like your firm, get the free AI Implementation Guide. Playbooks, templates and trackers that put AI into the way you already work, inside the tools you already use. No new software. No rebuild." },
    close: {
      line: "Faster, cheaper, no risk. You don't have to be convinced. You just have to look at the 7% you never collect, and ask how long you want to leave it on the table. You practise law. We handle the rest.",
      ask: "Want us to set this up for you?",
      cta: { to: "/call", label: "Apply" },
    },
    faq: [
      { q: "How much billing does a law firm lose?", a: "Clio's 2025 Legal Trends Report found the average firm invoices 88% of the time it records and collects 93% of what it invoices. That's about R82 in the bank for every R100 of work recorded. The data is mostly North American, so check your own numbers." },
      { q: "Can AI do legal work for my firm?", a: "Not the legal judgement. The system prepares time entries, invoices, reminders, intake packs and draft proposals. A practitioner checks every authority, deadline and client commitment. We don't offer legal research or advice." },
      { q: "How fast does it work?", a: "The first systems go in on day one. The full build takes 90 days, and you see the first result within 14 days. We measure where you start, so you'll know what moved." },
      { q: "What if it doesn't work?", a: "If the Command Core doesn't give you back at least 20% of your week, the engagement is on us." },
    ],
    ctas: [{ to: "/call", label: "Apply" }, { to: "/ai-for-law-firms", label: "How we work with law firms" }],
    sources: [
      { label: "Clio: law firm KPIs and benchmarks, 2025 Legal Trends Report", href: "https://www.clio.com/resources/legal-trends/benchmarks/" },
      { label: "Above the Law: 8am's 2026 Admin Misery Index (400 legal professionals)", href: "https://abovethelaw.com/2026/08/new-survey-says-lawyers-are-just-as-miserable-as-everyone-else/" },
      { label: "Legal Practice Council: Guide for Professional Legal Ethics (2026)", href: "https://lpc.org.za/wp-content/uploads/2026/03/b-LPC-Guide-for-Professional-Legal-Ethics-ito-Regulation-610b.pdf" },
    ],
    related: ["/ai-for-law-firms", "/guides/ai-business-proposals-faster", "/tools/admin-time-calculator", "/data-and-security", "/call"],
  },
  {
    path: "/guides/can-staff-paste-client-files-into-chatgpt", kind: "guide", published: "2026-10-13", updated: "2026-12-24",
    title: "POPIA & ChatGPT: Can Staff Paste Client Files? | GrowthCred",
    description: "ChatGPT and POPIA compliance for South African firms: why paid plans are not a blanket yes, what to check under sections 19 to 72, and safer options.",
    heading: "Can your staff paste client files into ChatGPT?",
    answer: "Do not let your staff paste an identifiable client file into public ChatGPT until you have approved that exact workflow under POPIA. POPIA does not create a blanket ban on AI tools, and your paid plan is not automatic compliance. You map your data, operator terms, and section 72 transfers first.",
    heroPhoto: {
      src: "/images/private-ai/stacks-of-files.jpg",
      webp: "/images/private-ai/stacks-of-files.webp",
      alt: "Tall stacks of paper files and folders on an office desk",
      width: 1200,
      height: 800,
      stickers: ["POPIA", "Client files"],
    },
    intro: "Short answer: don't paste an identifiable client file into a public AI tool until your firm has approved that exact workflow. POPIA doesn't ban every use of AI. It does require you to understand what information moves, why, who processes it and how it is protected. If you are responsible for that workflow, you need those answers first. Your Information Officer can help you decide what to check.",
    sections: [
      { title: "A tool name doesn't answer the legal question", paragraphs: ["A client file can contain personal information. It can also contain confidential business information that POPIA doesn't define as personal information. Your contracts and professional rules can still protect it. You need to check both sets of duties.", "Start with the task. What do you need the AI to do? Which fields does it need? Could you remove names, identity numbers, contact details and other identifying clues first? If the task works with a made-up or properly de-identified example, use that. You can often test the task without real client details."] },
      { title: "Check the whole trip", paragraphs: ["Write down where the prompt and its attachments go. Check whether the provider acts as an operator, what its terms say about your information, who can access it, how long it is retained and whether it can be used for another purpose. You should check the account your staff actually use. Read the provider's terms yourself.", "If personal information goes to a recipient in another country, section 72 of POPIA sets conditions for that transfer. Check the actual recipient, contract and processing route. A paid plan, a company account or a privacy toggle doesn't answer those questions by itself. Ask where the file goes and who can reach it.", "Your organisation also needs reasonable technical and organisational safeguards. Section 19 covers those safeguards. Sections 20 and 21 address processing by operators and the written contract with them. You need to know who handles the information at each step. If you can't verify the route, don't send the file."] },
      { title: "Approve one workflow before the team uses it", paragraphs: ["Name the business owner who approves the workflow. Set the allowed information, the approved account, the access rules, retention, review and the process for mistakes. Tell staff what must never go into an unapproved chat. Make the rule clear enough for someone on a busy day. You set the boundary. Your staff follows it. Can you say the rule in one line? Your staff should be able to repeat it.", "Then test with safe examples. Check the output against the source. A person still approves anything that goes to a client, changes a record or makes a decision about them. You stay responsible for that approval. If you're the owner, make sure you can explain the rule to your team."] },
      { title: "If you can't answer those questions", paragraphs: ["Keep client-identifiable information out for now. Use a fictional example or remove the identifying details. Ask your Information Officer, privacy adviser or lawyer to review the workflow before real files go in. You can pause that task until the review is done.", "That is a practical control, not a declaration that your whole business is compliant. POPIA compliance depends on the facts and the way you process the information. You need advice on your own circumstances."] },
    ],
    guide: { after: 1, line: "If you want to map the task before choosing a tool, get the AI Implementation Guide. Start with the work. Then decide what information it needs." },
    close: { line: "A client file is not a test prompt.", ask: "Map the information first. Then choose the workflow.", cta: { to: "/data-and-security", label: "See how we handle data" } },
    faq: [
      { q: "Does POPIA ban staff from using ChatGPT?", a: "POPIA does not create a blanket ban on AI tools. The responsible party must assess the purpose, authority, information, safeguards, operators and any cross-border transfer for the actual workflow. Get advice for your circumstances." },
      { q: "Does a paid ChatGPT plan make it safe to paste client files?", a: "A paid plan does not settle your POPIA, confidentiality, contract or professional duties. Check the terms and processing route for the exact account and workflow before using identifiable client information." },
      { q: "Can staff use anonymised examples?", a: "Use fictional or properly de-identified examples when they are enough for the task. Check that names and other details cannot identify a person before sharing the example." },
    ],
    ctas: [{ to: "/data-and-security", label: "Our data and security practices" }, { to: "/call", label: "Discuss a workflow" }],
    sources: [
      { label: "South African Government: Protection of Personal Information Act 4 of 2013", href: "https://www.gov.za/documents/protection-personal-information-act" },
      { label: "Information Regulator: Condition 7 security safeguards, sections 19–22", href: "https://inforegulator.org.za/knowledge-base/category/popia/chapter-3-conditions-for-lawful-processing/part-a-processing-of-personal-information-in-general/condition-7-security-safeguards/" },
    ],
    related: ["/guides/staff-chatgpt-client-files-popia", "/guides/private-ai-popia", "/data-and-security", "/guides/ai-challenges-south-africa", "/guides/business-brain", "/call"],
  },
  {
    path: "/guides/private-ai-popia", kind: "guide", published: "2026-10-13", updated: "2026-12-24",
    title: "POPIA AI Compliance & Private AI (SA) | GrowthCred",
    description: "A paid ChatGPT plan does not make a workflow POPIA-compliant. Private AI can change where work runs. You still need a lawful workflow. Not legal advice.",
    heading: "How can private AI help with POPIA?",
    heroPhoto: {
      src: "/images/private-ai/stacks-of-files.jpg",
      webp: "/images/private-ai/stacks-of-files.webp",
      alt: "Tall stacks of paper files and folders on an office desk",
      width: 1200,
      height: 800,
      stickers: ["Private AI", "POPIA"],
    },
    answer: "Private AI does not make you POPIA-compliant. A paid ChatGPT plan does not either. Private AI can keep processing on equipment inside your business. That can reduce some exposure. You still need a lawful purpose, a limit on the data, and a person who checks the output. I am not your lawyer. Have one review your own workflow.",
    intro: "Private AI can help you control where business information is processed and who can reach it. That can reduce some data exposure. It does not make your business POPIA-compliant by itself. You still need a lawful, secure and well-governed workflow. Your setup must fit the information you use and the job you need done. You should assess the workflow before choosing the setup.",
    sections: [
      { title: "Start with the information, not the hardware", paragraphs: ["POPIA applies to personal information. Your client documents may also carry confidentiality, contractual or professional duties. List the information in the task, its purpose, who may use it and what the output will do. You need to include the connected tools too.", "Then decide what the system needs. Remove information the task doesn't need. Set who can access the files and outputs. Decide what gets kept, for how long and who checks the work. You choose the purpose and the people who may use it."] },
      { title: "What private AI can change", paragraphs: ["A private setup can be designed so documents are processed on equipment inside your business rather than sent to an outside AI provider. That gives you a different place to set access, retention and operating controls. You can design those controls around your work.", "But location is only one part of the picture. A private system can still expose data through weak permissions, poor security, unnecessary collection, unsafe backups or a badly designed workflow. A system inside your office is not automatically a safe system. You still have to check the full setup."] },
      { title: "What the law still asks you to do", paragraphs: ["Section 19 requires reasonable technical and organisational measures to protect personal information. Sections 20 and 21 cover people or operators processing it on your behalf, including written security commitments for operators. You need to review those arrangements.", "If a workflow transfers personal information to a third party in another country, check section 72 and the actual arrangements. On-premise processing may reduce one transfer. It doesn't settle every transfer made by connected tools, support services, backups or people. You should map each route the information takes.", "Keep a human responsible for outputs. Review the result before it reaches a client or changes a record. Agree what the system may do, what it must not do and how someone stops it. Your team needs to know who takes that decision."] },
      { title: "A sensible first test", paragraphs: ["Choose one recurring task. Use a sample without personal information. Map the source files, access, output, reviewer and failure route. Then test the same task with approved information only after the responsible people have signed off. You can start with a fictional example.", "Measure whether the process improved. Keep a record of the controls you chose. Recheck them when the data, provider or workflow changes. You should revisit the controls when the work changes too.", "If your staff already paste client files into ChatGPT, read that situation first. Then you come back here. You see what private AI can change for you. Have your lawyer review your own facts."], links: [{ index: 2, phrase: "paste client files into ChatGPT", href: "/guides/staff-chatgpt-client-files-popia" }] },
    ],
    guide: { after: 1, line: "The AI Implementation Guide helps you give a system useful business context. Start there, then decide which information the task is allowed to use." },
    close: { line: "Private is a design choice. Compliance is the work around it.", ask: "Map the information and the workflow before you deploy.", cta: { to: "/data-and-security", label: "Read our data and security page" } },
    faq: [
      { q: "Does ChatGPT comply with POPIA?", a: "No plan makes a workflow compliant on its own. Check the purpose, the data, the safeguards and where the file goes. Private AI can change the location. A lawyer still reviews your case." },
      { q: "Does on-premise AI make us POPIA-compliant?", a: "No. It can change where some processing happens and help you control access. You still need to assess purpose, lawful processing, minimisation, safeguards, operators, retention and any transfers for the whole workflow." },
      { q: "Does private AI mean no data leaves the building?", a: "That depends on the complete design and operating arrangements, including connected tools, support, backups and access. Define and verify the data flows before making that claim about a system." },
      { q: "What should we review before a private AI pilot?", a: "Choose the information and purpose, approved users, access controls, retention, security measures, output review, operator agreements, transfer routes and failure process. Ask your privacy or legal adviser to assess your obligations." },
    ],
    ctas: [{ to: "/private-ai", label: "Explore private AI" }, { to: "/call", label: "Discuss an implementation" }],
    sources: [
      { label: "South African Government: Protection of Personal Information Act 4 of 2013", href: "https://www.gov.za/documents/protection-personal-information-act" },
      { label: "Information Regulator: Condition 7 security safeguards, sections 19–22", href: "https://inforegulator.org.za/knowledge-base/category/popia/chapter-3-conditions-for-lawful-processing/part-a-processing-of-personal-information-in-general/condition-7-security-safeguards/" },
    ],
    related: ["/guides/staff-chatgpt-client-files-popia", "/guides/can-staff-paste-client-files-into-chatgpt", "/private-ai", "/data-and-security", "/guides/ai-challenges-south-africa", "/call"],
  },
  {
    path: "/guides/ppe-quotes-without-the-owner", kind: "guide", published: "2026-10-25",
    title: "Send PPE Quotes Faster Without the Owner | GrowthCred",
    description: "You still price every PPE and uniform quote. A Quote Engine drafts from your list and your rules. You approve the price, the promise and the send.",
    heading: "How do you send PPE quotes faster without doing every quote?",
    intro: "You run a PPE or uniform supply business. Every bulk quote still waits for you to price it. You want those quotes out without doing every line yourself. A Quote Engine drafts the quote from your own price list and your own rules. You still approve the price, the promise and the send.",
    introLink: { phrase: "Quote Engine", href: "/quote-engine" },
    sections: [
      { title: "Why the quote still waits for you", paragraphs: ["The price lives in your head. Sizes live in a spreadsheet. Branding and lead times live in email. So the quote cannot move until you sit down.", "A junior can type. They still stop and ask you. What do we charge? How long will it take? What did we promise last time?", "Hiring another person does not move the price out of your head. They still come to you."] },
      { title: "What the Quote Engine does", paragraphs: ["It drafts the quote. It uses your price list. It uses the rules you wrote down. Size. Branding. Lead time. Minimum order. What you will not discount.", "A missing price stays a question. It does not become a guess. The draft shows where each line came from.", "Those rules can also live in a Company Brain. The next quote starts from the same facts. You are not briefing the job again every Monday."], links: [{ index: 2, phrase: "Company Brain", href: "/company-brain" }] },
      { title: "What stays with you", paragraphs: ["You approve the price. You approve the lead time. You approve anything the customer will hold you to. Then a person sends it.", "The draft does not talk to the customer on its own. It does not invent a discount. It does not promise a date you did not approve.", "You are still the person who stands behind the quote."] },
      { title: "Start with one product line", paragraphs: ["Don't try to quote the whole catalogue on day one. Pick one line you quote every week. Write the prices and the rules for that line only.", "Run a few real requests through the draft. You check them. You fix the rules where the draft was wrong. Then you add the next line.", "A proposal is the cousin of this job. The draft comes from facts you approved. A person still sends it."], links: [{ index: 2, phrase: "proposal", href: "/ai-proposal-automation" }] },
      { title: "What I will not claim", paragraphs: ["I will not name a PPE or uniform supplier on this page. Nobody has given me permission to do that.", "I will not give you a before and after time. I do not have a measured quote result I can show you yet.", "When a supplier gives me both, the story goes here. Until then, this page tells you the job. It does not pretend we have already done it."] },
    ],
    guide: { after: 1, line: "If this sounds like your week, get the AI Implementation Guide. Start with one task. Yours can be the quote." },
    close: { line: "The quote can leave your desk. The price does not leave your hands.", ask: "Want us to look at one product line? Request a call.", cta: { to: "/call", label: "Request a call" } },
    faq: [
      { q: "Can the Quote Engine send PPE quotes without me?", a: "No. It drafts from your price list and your rules. You approve the price, the lead time and the promise. Then a person sends it." },
      { q: "Will it invent a price if the list is missing one?", a: "No. A missing price stays a question. It does not become a guess on the quote." },
      { q: "What does a Quote Engine cost?", a: "We look at one product line in an audit, then we quote the work. Contact us if you would rather write first." },
    ],
    ctas: [{ to: "/call", label: "Request a call" }, { to: "/contact", label: "Contact us" }],
    related: ["/tools/quotation-template-south-africa", "/quote-engine", "/company-brain", "/ai-proposal-automation", "/guides/ai-proposals-and-follow-ups", "/guides/how-we-work-first-30-days", "/call"],
  },
  {
    path: "/guides/staff-chatgpt-client-files-popia", kind: "guide", published: "2026-10-25",
    title: "Staff AI Policy for ChatGPT and Client Files | GrowthCred",
    description: "Give staff a clear rule for client files and ChatGPT. Build a draft staff AI policy, then have a lawyer review your own workflow. Not legal advice.",
    heading: "Can my staff use ChatGPT with client files under POPIA?",
    intro: "You run a law firm or an accounting practice in South Africa. You suspect your staff already paste client files into ChatGPT. There is no blanket yes. There is no blanket no. You stay responsible. Have a lawyer review your own workflow before you allow it.",
    sections: [
      { title: "There is no blanket yes", paragraphs: ["POPIA does not ban every AI tool. It also does not clear one because you pay for it. The question is the workflow. What moves. Why. Who processes it. Where it goes.", "A client file can hold personal information. It can also hold secrets your contract protects. You have to check both.", "I'm not your lawyer. This page is not legal advice. Read the two checks below. A lawyer still has to review your facts."] },
      { title: "Read the two checks we already published", paragraphs: ["Start with can staff paste client files into ChatGPT. It asks you to map the file, the account and the trip the prompt takes.", "Then read how private AI can help with POPIA. It says what a private setup can change. It also says what it cannot settle for you.", "Use both. Don't stop at the tool name. A paid plan is not the legal answer. A company login is not either."], links: [{ index: 0, phrase: "can staff paste client files into ChatGPT", href: "/guides/can-staff-paste-client-files-into-chatgpt" }, { index: 1, phrase: "how private AI can help with POPIA", href: "/guides/private-ai-popia" }] },
      { title: "What private AI changes", paragraphs: ["Private AI means the work runs on equipment we choose, deploy and look after. The aim is that client files are not pasted into a public chat.", "Your team can ask a Company Brain that holds only the files you approved. You decide who can ask. The answer should point back to the source.", "That can reduce one kind of exposure. It is a design choice. It is not a compliance badge."], links: [{ index: 1, phrase: "Company Brain", href: "/company-brain" }] },
      { title: "What private AI does not change", paragraphs: ["You still need a lawful purpose. You still keep the file to what the task needs. You still name who can see it.", "You still decide how long it stays. A person still checks the output before it reaches a client.", "A system in your office can still leak. Weak access. A bad backup. A person who exports the file. Location is not the whole job.", "If personal information may leave South Africa, take section 72 to your lawyer. I will not answer that for your firm from this page.", "Our data and security page says how we handle information here, and what we agree before a build. It is not a legal opinion."], links: [{ index: 4, phrase: "data and security", href: "/data-and-security" }] },
      { title: "Run this check this week", paragraphs: ["Pick one task your staff already do in a chat window. Write down the fields that task needs. If a made-up file is enough, use that.", "Name the person who may approve the real workflow. Write the one line your staff can repeat on a busy day. If you cannot say it, they cannot follow it.", "Then stop. Take that note to your Information Officer and to a lawyer. Don't put a live client file in until they have reviewed it."] },
    ],
    guide: { after: 2, line: "If you want the task mapped before you pick a tool, get the AI Implementation Guide. Start with the work. Then decide what information it may use." },
    close: { line: "A client file is not a test prompt.", ask: "Want help mapping one workflow? Request a call. A lawyer still reviews the legal call.", cta: { to: "/call", label: "Request a call" } },
    faq: [
      { q: "Can my staff use ChatGPT with client files under POPIA?", a: "There is no blanket yes, and no blanket no. You stay responsible for the workflow. Have a lawyer review your facts. Start with the checks in our ChatGPT and POPIA guides." },
      { q: "Does private AI make us POPIA-compliant?", a: "No. It can change where some work is processed. You still need a lawful purpose, limits on the file, and a person who checks the output. A lawyer reviews your case." },
      { q: "Will you give us a legal opinion?", a: "No. This page is not legal advice. We can help you map a workflow. Your lawyer, or your Information Officer, reviews the legal question." },
    ],
    ctas: [{ to: "/call", label: "Request a call" }, { to: "/guides/private-ai-popia", label: "Read the POPIA guide" }],
    sources: [
      { label: "South African Government: Protection of Personal Information Act 4 of 2013", href: "https://www.gov.za/documents/protection-personal-information-act" },
      { label: "Information Regulator: Condition 7 security safeguards, sections 19–22", href: "https://inforegulator.org.za/knowledge-base/category/popia/chapter-3-conditions-for-lawful-processing/part-a-processing-of-personal-information-in-general/condition-7-security-safeguards/" },
      { label: "POPIA, section 72", href: "https://popia.co.za/section-72-transfers-of-personal-information-outside-republic/" },
    ],
    related: ["/ai-for-accountants", "/guides/private-ai-popia", "/guides/can-staff-paste-client-files-into-chatgpt", "/private-ai", "/company-brain", "/data-and-security", "/ai-for-law-firms", "/call"],
  },
  {
    path: "/guides/stop-training-every-new-hire", kind: "guide", published: "2026-10-25",
    title: "Stop Training Every New Hire Yourself | GrowthCred",
    description: "You still train every new person yourself. A New Hire Trainer teaches one role from your own notes. You still check the work. No time promise.",
    heading: "I still train every new hire myself. How do I stop?",
    intro: "You're growing. You hire every few months. Every new person still learns the job from you. A New Hire Trainer can teach one role from your own notes, your scripts and your calls. It stays inside the business. You still check the work.",
    introLink: { phrase: "New Hire Trainer", href: "/new-hire-trainer" },
    sections: [
      { title: "You are still the training", paragraphs: ["The new person can read a handbook. They still wait for you. How do we do this client? What do we never promise? Where is the form?", "You hired them to get time back. Then you spend the month sitting beside them. The business pays for two people and gets one.", "A course from the internet does not know your customers, your forms or your exceptions. So you teach it again."] },
      { title: "Why another hire does not fix it", paragraphs: ["Another person still needs the way you do the job. If that way lives only in your head, they will pull it out of you. One question at a time.", "Doing it yourself is what you already do. That is the trap. Ignoring it means the next hire starts from zero too.", "Write the job down once. Then a new person can ask the notes before they ask you."] },
      { title: "What the New Hire Trainer does", paragraphs: ["It teaches one role. It uses your scripts, your notes and your calls. It is not customer-facing. A client never talks to it.", "The new person asks the question they would have asked you. The answer should point at the note you approved. If the note is silent, the answer stays a question.", "The same facts can sit in a Company Brain for the rest of the team. The trainer is the path for someone who is new. The brain is the path for someone who already works here."], links: [{ index: 2, phrase: "Company Brain", href: "/company-brain" }] },
      { title: "What stays with you", paragraphs: ["You still decide what good looks like. You still sign off before they face a customer, a site or a regulator.", "You still take the judgement calls. The awkward client. The exception that is not in the notes.", "If the notes are wrong, the trainer will teach the wrong job. You own the notes."] },
      { title: "Start with one role", paragraphs: ["Pick the role you hire most often. Write the first week. The questions they always ask. The tasks they must not do alone yet.", "Measure it yourself. How many days until they work without you in the chair? Write your number down before you start. Write it again after.", "I will not give you that number. I do not have a measured time I can publish. And I will not name a client here. I don't have permission."] },
    ],
    guide: { after: 2, line: "If this sounds like your hiring month, get the AI Implementation Guide. Start with one role. Write that job down first." },
    close: { line: "You can stop being the only copy of the job.", ask: "Want us to start with one role? Request a call.", cta: { to: "/call", label: "Request a call" } },
    faq: [
      { q: "Will a New Hire Trainer replace me with new staff?", a: "No. It teaches one role from notes you approved. You still sign off before they face a customer. You still take the exceptions." },
      { q: "Can it talk to customers?", a: "No. It stays inside the business. A client never talks to it. People still send anything a customer will see." },
      { q: "How fast will a new hire work alone?", a: "I won't give you a number. I don't have a measured result I can publish. Write your own days-to-work-alone before you start, then measure it again." },
    ],
    ctas: [{ to: "/call", label: "Request a call" }, { to: "/new-hire-trainer", label: "See the New Hire Trainer" }],
    related: ["/new-hire-trainer", "/company-brain", "/corporate-ai-training", "/guides/admin-assistant-vs-ai-automation", "/guides/how-we-work-first-30-days", "/call"],
  },
  {
    path: "/quote-engine", kind: "service", published: "2026-10-25",
    title: "AI Quoting Software and Quote Automation (SA) | GrowthCred",
    description: "AI quoting software built for your firm. A Quote Engine drafts quotes from your price list and rules. You approve every price and every send.",
    heading: "Quotes go out. You still own the price.",
    intro: "You want PPE and uniform quotes to leave the building without you pricing every line. That is the Quote Engine. It drafts from your price list and your rules. You approve the price and the send. We quote the build after an audit. There is no price on this page.",
    sections: [
      { title: "Your day changes", paragraphs: ["A request comes in. A draft is waiting, built from your prices. You check it. You send it. You go back to the customer.", "You are no longer the queue. The quote does not sit because you were on a site, or on a call, or out.", "If you supply PPE or uniforms, start there. The same pattern fits any firm where you still price the work yourself."] },
      { title: "What it drafts", paragraphs: ["It drafts from the list and the rules you gave it. Size. Branding. Lead time. What you will not discount.", "A missing price stays a question. The draft shows where each line came from. You can see the source before you trust the total.", "The rules can live in a Company Brain, so the next quote does not start from a blank page."], links: [{ index: 2, phrase: "Company Brain", href: "/company-brain" }] },
      { title: "What stays human", paragraphs: ["You approve the price. You approve the date. You approve the promise. Then a person sends it.", "It does not email the customer on its own. It does not haggle. It does not invent a line to make the quote look finished.", "You still stand behind what goes out."] },
      { title: "Start with one line", paragraphs: ["Pick the product line you quote every week. We look at how you price it now, and where the quote waits for you.", "The long version of that job is on the PPE quotes page. Read it if you want the situation first, and the offer second.", "A proposal follows the same rule. Approved facts in. A person sends it."], links: [{ index: 1, phrase: "PPE quotes page", href: "/guides/ppe-quotes-without-the-owner" }, { index: 2, phrase: "proposal", href: "/ai-proposal-automation" }] },
      { title: "What it costs", paragraphs: ["We price the work after reviewing your product range and quoting rules.", "Request a call. We look at one product line. We tell you if it fits. Then we quote the work. You can also contact us and write it down first.", "Time a recent quote from request to sign-off. Use that as your starting point."] },
    ],
    close: { line: "The outcome is a quote that does not wait for you to type it.", ask: "Want us to look at one product line? Request a call.", cta: { to: "/call", label: "Request a call" } },
    faq: [
      { q: "Is the Quote Engine a public chatbot?", a: "No. It drafts from your price list and your rules, on private AI we set up for you. You approve the price and the send. A customer does not chat with it." },
      { q: "What does it cost?", a: "We don't publish a price. Request a call of one product line, or contact us, and we quote the work before you commit." },
      { q: "Do you have a PPE client result I can see?", a: "We don’t have a measured PPE result we can publish yet. We can walk through how you’d check a draft against your price list." },
    ],
    ctas: [{ to: "/call", label: "Request a call" }, { to: "/contact", label: "Contact us" }],
    related: ["/tools/quotation-template-south-africa", "/guides/ppe-quotes-without-the-owner", "/company-brain", "/ai-proposal-automation", "/private-ai", "/guides/how-we-work-first-30-days", "/call"],
  },
  {
    path: "/company-brain", kind: "service", published: "2026-10-25",
    title: "Company Knowledge Base AI: Answers From Files | GrowthCred",
    description: "A company knowledge base AI that answers your team from your own files, on equipment you control. It shows the source. You decide who can ask.",
    heading: "Your team gets the answer when you are out.",
    intro: "You hold the know-how. When you are on leave, or on a site, the questions stop. A Company Brain answers from your own files. It runs on equipment we choose, deploy and look after. It shows the source. You decide who can ask. Ask us for a quote. There is no price on this page.",
    sections: [
      { title: "The question does not wait for you", paragraphs: ["Your team asks the question they would have saved for you. The answer comes from a file you approved. They can see which file.", "If the file does not say it, the answer stays a question. It does not get filled in to sound helpful.", "You get your attention back for the calls that actually need you."] },
      { title: "What your team can ask", paragraphs: ["How you price. What you promised. Which form to use. What the last job taught you. The things that today live in two senior heads.", "You choose the files. You choose the roles. A person in one role does not see another role's files just because they can log in.", "Quotes can use the same facts.", "A new hire can use them too. One brain. Two jobs. You still approve what each one may do."], links: [{ index: 2, phrase: "Quotes", href: "/quote-engine" }, { index: 3, phrase: "new hire", href: "/new-hire-trainer" }] },
      { title: "What stays human", paragraphs: ["You still make the promise to a customer. You still decide the exception. You still say who may see a client file.", "The brain does not send mail, place an order or sign anything. A person does that.", "If a file is old, the answer will be old. You own the files. We don't pretend otherwise."] },
      { title: "This is not the free document builder", paragraphs: ["The business context guide helps you write the facts down.", "The Business Brain builder turns your answers into a document you can copy. Both are free. Both are a start.", "A Company Brain is the private system your team asks. It is not a download. It is not a public chat. We scope it in an audit, then we quote it.", "Private AI is the setup underneath. Your own AI. On equipment we look after. The only one we run today is our own. I won't say a client already has this."], links: [{ index: 0, phrase: "business context guide", href: "/guides/business-brain" }, { index: 1, phrase: "Business Brain builder", href: "/brain" }, { index: 3, phrase: "Private AI", href: "/private-ai" }] },
      { title: "What it costs", paragraphs: ["The audit tells us how many files, how many roles, and whether the files are ready.", "Request a call, or contact us with the team you want to start with. We quote before you commit.", "Choose a question your team asks often. Track how often they still need you after the trial."] },
    ],
    close: { line: "The outcome is an answer your team can check, without waiting for you.", ask: "Want us to start with one team? Request a call.", cta: { to: "/call", label: "Request a call" } },
    faq: [
      { q: "Is a Company Brain the free Business Brain builder?", a: "No. The builder gives you a document you can copy. A Company Brain is a private system your team asks, on equipment we set up. We quote that after an audit." },
      { q: "Will it answer if the file does not say?", a: "No. If the source is silent, the answer stays a question. It should show you the file it used." },
      { q: "What does it cost?", a: "We don't publish a price. Request a call, or contact us, and we quote the work before you commit." },
    ],
    ctas: [{ to: "/call", label: "Request a call" }, { to: "/contact", label: "Contact us" }],
    related: ["/guides/business-brain", "/private-ai", "/quote-engine", "/new-hire-trainer", "/guides/private-ai-popia", "/call"],
  },
  {
    path: "/new-hire-trainer", kind: "service", published: "2026-10-25",
    title: "New Hire Training and AI Staff Onboarding | GrowthCred",
    description: "New hire training without you in the chair. A New Hire Trainer teaches one role from your scripts and calls. It stays in the business. You sign off.",
    heading: "New hires learn the job without you in the chair.",
    intro: "You want to stop training every new person yourself. The New Hire Trainer teaches one role from your scripts, your notes and your calls. It stays inside the business. Nothing a customer sees. You still sign off. We price it after an audit. There is no price on this page.",
    sections: [
      { title: "Your first week with a new hire", paragraphs: ["A new person has the questions on day one. They ask the trainer before they ask you. You review the work. You don't re-teach the whole job.", "You still hire. You still lead. You stop being the only person who can explain the role.", "If you still train every new hire yourself, the guide walks the situation. This page is the offer."], links: [{ index: 2, phrase: "train every new hire", href: "/guides/stop-training-every-new-hire" }] },
      { title: "What they can use", paragraphs: ["Your scripts. Your notes. Your calls. The way you actually do the job, not a generic course.", "One role first. The role you hire most often. We don't load the whole company on day one.", "The wider know-how can live in a Company Brain. The trainer is for the person who just arrived."], links: [{ index: 2, phrase: "Company Brain", href: "/company-brain" }] },
      { title: "What stays human", paragraphs: ["You decide what good looks like. You sign off before they face a customer, a site or a regulator.", "The trainer does not speak to customers. It does not send their work out. A person does.", "Wrong notes teach the wrong job. You own the notes. We say so before we build."] },
      { title: "What it costs", paragraphs: ["We start with one role. We look at the scripts and examples you already use.", "Tell us where your new hires need the most help. We’ll discuss what fits and quote the work.", "Team training is a different offer. Use it when the whole team needs a shared way to work. Use the trainer when each new hire still learns from you."], links: [{ index: 2, phrase: "Team training", href: "/corporate-ai-training" }] },
    ],
    close: { line: "The outcome is a new hire who can learn the role while you run the business.", ask: "Want us to start with one role? Request a call.", cta: { to: "/call", label: "Request a call" } },
    faq: [
      { q: "Does the New Hire Trainer talk to customers?", a: "No. It stays inside the business. It teaches from your notes. You still sign off before a new hire faces a customer." },
      { q: "Will you promise a faster time to productivity?", a: "No. I don't have a measured number I can publish. You write down how long it takes today, and you measure it again after." },
      { q: "What does it cost?", a: "We don't publish a price. Request a call about one role, or contact us, and we quote the work before you commit." },
    ],
    ctas: [{ to: "/call", label: "Request a call" }, { to: "/contact", label: "Contact us" }],
    related: ["/guides/stop-training-every-new-hire", "/company-brain", "/corporate-ai-training", "/private-ai", "/guides/how-we-work-first-30-days", "/call"],
  },
  {
    path: "/data-and-security", kind: "about", published: SEO_PUBLISHED, updated: "2026-12-24",
    title: "POPIA & AI Data Security in South Africa | GrowthCred",
    description: "How we keep South African client data safe in AI workflows: private AI inside your firm, POPIA section 21 and 72 checks, encryption, and human sign-off.",
    heading: "POPIA and AI data security for South African firms.",
    heroPhoto: {
      src: "/images/private-ai/stacks-of-files.jpg",
      webp: "/images/private-ai/stacks-of-files.webp",
      alt: "Tall stacks of paper files and folders on an office desk",
      width: 1200,
      height: 800,
      stickers: ["POPIA", "Human review"],
    },
    answer: "We build private AI and workflow systems around POPIA realities in South Africa. We are AI implementation consultants, not lawyers or legal POPIA compliance consultants. Your attorney or Information Officer owns the legal sign-off. We set up private equipment, access controls, staff habits, and human review.",
    intro: "GrowthCred holds no security certifications, and I am not your lawyer. I won't pretend otherwise. What I can do is tell you how your information stays protected. That covers this website and the AI systems we build with your team.",
    sections: [
      { title: "POPIA compliance consultant vs practical AI implementation", paragraphs: [
        "Many South African owners find this page after searching for a POPIA compliance consultant. Let me draw a clear line for you first.",
        "We do not give legal opinions or sell POPIA compliance certificates. Your lawyer and your Information Officer decide what the law requires on your client files.",
        "What we build is the practical side inside your business. We deploy private AI on equipment inside your firm so sensitive files do not go into public chat tabs.",
        "We also build a Company Brain with role permissions, run corporate AI training on safe redaction habits, and give you a free POPIA staff AI policy template to take to your reviewer.",
      ], links: [
        { index: 2, phrase: "private AI", href: "/private-ai" },
        { index: 3, phrase: "Company Brain", href: "/company-brain" },
        { index: 3, phrase: "corporate AI training", href: "/corporate-ai-training" },
        { index: 3, phrase: "POPIA staff AI policy template", href: "/tools/popia-ai-policy-template" },
      ] },
      { title: "The law we work under", paragraphs: ["GrowthCred (Pty) Ltd is the responsible party for personal information collected here under South Africa's Protection of Personal Information Act (POPIA). I'm the Information Officer. You can reach me at info@growthcred.co.za. Every request reaches a person."] },
      { title: "On this website", paragraphs: ["Everything you send travels over an encrypted HTTPS connection. Our database provider encrypts it again at rest. Our forms can write to the database, and they cannot read from it. Someone inspecting the website code cannot read your submission or anyone else's. Your card details never reach us.", "Some of our providers operate outside South Africa. POPIA section 72 allows that in three cases. The recipient is bound by protection substantially similar to POPIA. Or you have consented. Or it is needed to perform our agreement with you. Our privacy policy lists the providers and the grounds."], links: [{ index: 1, phrase: "privacy policy", href: "/privacy" }] },
      { title: "In the AI systems we build", paragraphs: ["Keep confidential customer data out of your first message to us. During AI consulting or AI automation scoping, we agree which information each system may use and who can access it.", "We agree how long records stay, where a person checks the draft, and who approves anything that leaves your business. People stay responsible for prices, commitments, compliance documents, and anything your customers see."], links: [{ index: 0, phrase: "AI consulting", href: "/ai-consulting-south-africa" }, { index: 0, phrase: "AI automation", href: "/ai-automation-south-africa" }] },
      { title: "If something goes wrong", paragraphs: ["No system is perfectly secure. If personal information we hold is ever accessed by someone who should not have it, POPIA requires us to notify the Information Regulator and you. We will do both as soon as we reasonably can."] },
    ],
    faq: [
      { q: "Are you a POPIA compliance consultant or law firm?", a: "No. We are AI implementation and training consultants in Rosebank, Johannesburg. We do not give legal advice or certify compliance. Your lawyer or Information Officer handles the legal review while we build safe workflows, private AI, and staff review habits." },
      { q: "Does private AI make our business POPIA-compliant on its own?", a: "No tool makes you compliant by itself. Private AI keeps processing on equipment inside your firm instead of public servers. You still need a lawful purpose, access limits, and human sign-off." },
      { q: "How do we stop staff pasting client files into public AI chats?", a: "Give your staff a plain one-page rule. Train them live on redacted examples. Then put an approved workflow in front of them so they do not improvise under pressure." },
    ],
    ctas: [
      { to: "/call", label: "Request a call" },
      { to: "/private-ai", label: "Explore private AI" },
    ],
    close: {
      line: "Keep your client files inside boundaries you control.",
      ask: "Want to scope private AI or a controlled workflow with your team? Request a call.",
      cta: { to: "/call", label: "Request a call" },
    },
    related: ["/private-ai", "/tools/popia-ai-policy-template", "/corporate-ai-training", "/ai-consulting-south-africa", "/guides/cheaper-ai-without-sending-client-files", "/guides/staff-chatgpt-client-files-popia", "/guides/can-staff-paste-client-files-into-chatgpt", "/guides/private-ai-popia", "/call"],
  },
  {
    path: "/tools/admin-time-calculator", kind: "tool", updated: "2026-12-24",
    title: "Admin Cost Calculator: What Admin Costs You in Rands",
    description: "See what repetitive admin costs your business each year in rands. Set your hours and hourly rate. Free, no signup. Then ask us to audit your biggest bottleneck.",
    heading: "Calculate what repetitive admin costs your business.",
    heroPhoto: {
      src: "/images/the-drain.jpg",
      webp: "/images/the-drain-640.webp 640w, /images/the-drain-1200.webp 1200w",
      alt: "An office desk piled with admin folders, spreadsheets and urgent sticky notes",
      width: 1200,
      height: 896,
      stickers: ["48 working weeks", "In rands"],
    },
    answer: "Use this free admin cost calculator to see what repetitive admin costs your business in South African rands each year. Set your weekly admin hours and hourly rate. It uses 48 working weeks and an eight-hour day. It shows your time cost, not a guaranteed saving.",
    intro: "What is repetitive admin actually costing your week? Move the two sliders below to calculate your annual time cost in rands. It uses 48 working weeks and an eight-hour day. It shows the size of the leak on your desk, not a promised saving.",
    heroCtas: true,
    ctas: [
      { to: "/call", label: "Request a call" },
      { to: "/workshop", label: "See workshop details" },
    ],
    sections: [
      { title: "How to calculate admin cost in rands", paragraphs: ["Say you spend 12 hours a week on repeat admin, and an hour of your time is worth R450. Across 48 working weeks, that is 576 hours a year, or R259,200 in owner time. That equals 72 eight-hour working days.", "The calculator also shows what ten hours back each week would be worth at your rate. At R450 an hour over 48 weeks, that is R216,000 in time value. Those defaults are illustrative. Put your own numbers into the sliders above."] },
      { title: "Turn your admin estimate into a real baseline", paragraphs: ["Do not stop at a rough slider number. Pick one task that repeats every week and time five real examples from start to finish. Count the prep, the drafting, the fixing, and the final check.", "A saved hour only turns into money if it cuts a real cost or frees you for paid work. Compare hiring an admin person against AI automation before you spend a rand."], links: [{ index: 1, phrase: "hiring an admin person against AI automation", href: "/guides/admin-assistant-vs-ai-automation" }] },
      { title: "Which repetitive admin tasks to fix first", paragraphs: ["Start with the jobs that stall revenue when you are busy. Bulk quotes, client proposals, warm lead follow-ups, and repeat staff questions usually pay back fastest.", "Want us to take that admin off your plate? See how we build custom workflow automation for South African firms, or talk to us about an operational audit if you want your whole week mapped first."], links: [{ index: 0, phrase: "client proposals", href: "/ai-proposal-automation" }, { index: 0, phrase: "warm lead follow-ups", href: "/ai-follow-up-automation" }, { index: 1, phrase: "custom workflow automation for South African firms", href: "/ai-automation-south-africa" }, { index: 1, phrase: "operational audit", href: "/ai-consulting-south-africa" }] },
    ],
    faq: [
      { q: "How do you calculate annual business admin cost?", a: "Multiply the hours you spend on repetitive admin each week by 48 working weeks, then multiply by what one hour of your time is worth in rands. Divide total annual hours by eight to see how many full working days go to admin." },
      { q: "Does this admin calculator guarantee AI cost savings?", a: "No. It calculates the time value of the hours you enter. Real savings depend on which workflow you change, how much review stays with your team, and what you do with the freed-up hours." },
      { q: "What should I do once I see my annual admin number?", a: "Pick the single highest-value task behind those hours, such as quotes, proposals, or follow-ups. Build a first workflow yourself in our R990 workshop, or request a call for done-for-you automation." },
    ],
    close: {
      line: "Your most expensive hour should not go to copy-paste admin.",
      ask: "Want us to audit your biggest admin bottleneck and build the fix? Request a call.",
      cta: { to: "/call", label: "Request a call" },
    },
    related: ["/ai-admin-automation", "/ai-automation-south-africa", "/ai-consulting-south-africa", "/guides/admin-assistant-vs-ai-automation", "/guides/ai-automation-cost-south-africa", "/workshop"],
  },
  {
    path: "/guides/free-marketing-tools-before-you-buy", kind: "guide", published: "2026-10-29",
    title: "Free Marketing Tools to Check Before You Buy | GrowthCred",
    description: "Before you pay for another marketing or analytics tool, check the free ones from Google, Meta, Microsoft and others. The list we open first for SA owners.",
    heading: "Check the free tools before you buy another one.",
    intro: "Is your business paying for software that a free tool already covers? Many owners are. Before we recommend you pay for anything, we open the free tools first. Here they are, grouped by the question each one answers. Check each tool's current terms and limits yourself. They change.",
    sections: [
      { title: "What are your competitors running?", paragraphs: ["See the ads a competitor is running. See what their site used to say. See what their customers say. Open Meta Ad Library, Google Ads Transparency Center, TikTok Creative Center and LinkedIn Ad Library. Then open Wayback Machine and Trustpilot."] },
      { title: "What are customers searching for?", paragraphs: ["See what people type before they find you. See what they talk about. Then answer those exact questions on your own site. Open Google Trends, Google Keyword Planner, Pinterest Trends, Reddit Pro and Google Alerts."] },
      { title: "How do people find your site, and where do they get stuck?", paragraphs: ["See which searches bring people in. See how fast your pages load. See where visitors leave. Open Google Search Console and Bing Webmaster Tools. Open Google Analytics and Microsoft Clarity. Open PageSpeed Insights, Rich Results Test and Yoast SEO for WordPress."] },
      { title: "Can local customers find you?", paragraphs: ["Make sure your business shows up when someone nearby searches for what you sell. Open Google Business Profile, Bing Places and Apple Business Connect. Open Yelp, Nextdoor and Google Merchant Center."] },
      { title: "Where do your numbers live?", paragraphs: ["Keep the numbers you already have access to. Social, video, tracking, reporting and email. Open Meta Business Suite, YouTube Studio and TikTok Studio. Open Google Tag Manager, Looker Studio and Google Postmaster Tools."] },
      { title: "When a free tool is not enough", paragraphs: ["Free tools show you the numbers. They don't do the work. Someone still has to read them, answer the enquiry and send the quote. If that someone is always you, the problem isn't a missing tool. It's that everything runs through you.", "That's the part we fix. We build private AI that your business owns, so quotes, follow-ups and the questions your team asks stop landing only on your desk."], links: [{ index: 1, phrase: "quotes, follow-ups", href: "/ai-proposal-automation" }] },
    ],
    ctas: [{ to: "/call", label: "Request a call" }, { to: "/tools/admin-time-calculator", label: "Work out what admin costs you" }],
    related: ["/guides/choose-ai-tools-small-business", "/guides/ai-automation-cost-south-africa", "/tools/admin-time-calculator", "/resources"],
  },
  {
    path: "/guides/cheaper-ai-without-sending-client-files",
    kind: "guide",
    published: "2026-12-03",
    updated: "2026-12-24",
    title: "Cheaper AI Without Sending Client Files Away | GrowthCred",
    description: "Stop paying per-seat AI fees that rise with every hire. Run private AI on your own equipment so client files stay in your building.",
    heading: "Cheaper AI without sending client files outside your firm.",
    heroPhoto: {
      src: "/images/private-ai/stacks-of-files.jpg",
      webp: "/images/private-ai/stacks-of-files.webp",
      alt: "Tall stacks of paper files and folders on an office desk",
      width: 1200,
      height: 800,
      stickers: ["In your building", "No seat sprawl"],
    },
    answer: "You cut rising per-seat AI bills and keep client files inside your building by moving repeat work onto private AI you own. You stop renting seats for every new hire. Your documents stay on equipment we set up for you. And a person still approves what goes out.",
    intro: "Every new hire adds another monthly AI seat. Meanwhile your staff paste client contracts into public tabs just to keep up. You do not have to choose between high seat bills and risking client files.",
    article: {
      pain: "Per-seat AI subscriptions grow with every person you hire. Worse, your client files still leave your building every time someone asks a question.",
      wayOut: "Move repeat document work onto private AI you own. Your monthly seat bill stops climbing. Your client files stay put.",
      quickAnswer: "Rented AI charges per user every month and processes client files on external servers. Owning private AI on equipment set up for your firm caps per-seat sprawl and keeps sensitive files in-house.",
      learnItems: [
        "Why per-seat AI bills multiply as your team grows, and how private AI caps that leak",
        "How to keep client files inside your building under POPIA without banning AI",
      ],
      why: "GrowthCred builds private AI systems from Rosebank, Johannesburg. I have given seven AI talks at WeWork, teach AI at Melsoft Academy, and co-developed an AI system presented at Parliament.",
      minutes: 4,
      hero: {
        name: "lock",
        alt: "Private AI keeps your client files inside your own building while avoiding per-seat subscription sprawl",
        caption: "Keep client files inside your building. Stop paying rent on every seat.",
      },
    },
    sections: [
      {
        title: "Why rented AI gets more expensive every month",
        paragraphs: [
          "Look at your software card statement. Paid AI plans bill you per user, every month. OpenAI prices paid ChatGPT plans per seat.",
          "One seat feels cheap. Now multiply that by your whole team. Add next year's hires. You pay that bill forever, and you still own nothing at the end.",
          "Worse, a rented chat tool starts every task from zero. Your team spends half the saved time re-explaining your prices, your rules, and your tone.",
        ],
      },
      {
        title: "The hidden POPIA bill sitting in your staff's browser tabs",
        paragraphs: [
          "Cost is only half the leak. Ask yourself honestly where your quotes, contracts, and client records go right now.",
          "When staff paste files into public AI tools, those files leave your building. Under POPIA section 21 and section 72, what happens to personal information is still on you.",
          "Blocking AI does not work either. Staff just use personal phones to get their work done faster. You need a safe route inside your firm, not another banned-tool memo.",
        ],
        links: [
          { index: 1, phrase: "POPIA section 21", href: "/guides/private-ai-popia" },
        ],
      },
      {
        title: "How private AI cuts seat sprawl and keeps files in-house",
        paragraphs: [
          "At some point, you stop renting and buy the house. Private AI runs on equipment we choose, set up, and look after for your business.",
          "Your documents, price lists, and past proposals stay in your building. Your team queries your own Company Brain instead of pasting files into outside chat windows.",
          "When you hire person number twenty, you do not open another external subscription tab. You give them access to the system you already own.",
        ],
        links: [
          { index: 1, phrase: "Company Brain", href: "/company-brain" },
        ],
      },
      {
        title: "Start with one repeat job and measure it",
        paragraphs: [
          "Do not rebuild your whole company on day one. Pick one job that waits on you every week. Bulk quotes, follow-ups, intake packs, or new-hire answers.",
          "We audit that job first and put a rand value on the hours stuck on your desk. Then we build it on your real documents. Your first working result is due in 14 days.",
          "Your people still check prices, commitments, and anything that goes to a client. You lead. The system handles the repeat prep.",
        ],
        links: [
          { index: 0, phrase: "Bulk quotes", href: "/quote-engine" },
          { index: 1, phrase: "14 days", href: "/guides/how-we-work-first-30-days" },
        ],
      },
      {
        title: "Faster, cheaper to scale, and backed by our guarantee",
        paragraphs: [
          "You want the work faster, cheaper as your team grows, and safe for client data. That is the whole point of owning your intelligence.",
          "You do not need an internal IT department. We handle the setup, the updates when your prices change, and monthly tracking of hours saved.",
          "And our guarantee stays plain. If the Command Core doesn't give you back at least 20% of your week, the engagement is on us.",
        ],
      },
    ],
    guide: {
      after: 2,
      line: "If this sounds like your firm, get the AI Implementation Guide first.",
    },
    close: {
      line: "Stop renting seats and leaking files. Own your intelligence.",
      ask: "Want us to scope this for your firm? Apply.",
      cta: { to: "/call", label: "Apply" },
    },
    sources: [
      { label: "OpenAI: ChatGPT plans and per-seat pricing", href: "https://openai.com/chatgpt/pricing/" },
      { label: "POPIA Section 21: Security safeguards on information processed by an operator", href: "https://popia.co.za/section-21-security-measures-on-information-processed-by-operator/" },
      { label: "POPIA Section 72: Transfers of personal information outside the Republic", href: "https://popia.co.za/section-72-transfers-of-personal-information-outside-republic/" },
    ],
    faq: [
      { q: "Is private AI cheaper than paying per seat?", a: "When a whole team uses AI every day, per-seat bills grow with every hire forever. Owning your system removes per-seat sprawl. We scope and compare your exact numbers on the call before you commit." },
      { q: "Do client files ever leave our building?", a: "Private AI runs on equipment we set up around your firm's own documents and rules, so client files stay inside your building instead of being pasted into outside consumer chat tools." },
      { q: "Do we need our own IT team to maintain it?", a: "No. We choose what fits your business, deploy it, and keep it updated when your prices, team, or documents change." },
      { q: "How fast can we test it on real work?", a: "Your first working result is due within 14 days of deploy starting, tested on real documents from your business with your team." },
    ],
    related: ["/private-ai", "/ai-consulting-south-africa", "/data-and-security", "/tools/ai-seat-cost-calculator", "/tools/admin-time-calculator", "/guides/private-ai-popia", "/guides/ai-automation-cost-south-africa", "/faq", "/call"],
  },
  {
    path: "/tools/ai-seat-cost-calculator",
    kind: "tool",
    published: "2026-12-04",
    updated: "2026-12-24",
    title: "AI Seat Cost in Rands: ChatGPT, Claude and Copilot",
    description: "See what ChatGPT, Claude and Copilot seats cost your team each year in rands, for 5, 20 and 50 seats. Change the exchange rate and VAT to match your bill.",
    heading: "What are monthly AI seats costing your firm?",
    heroPhoto: {
      src: "/images/private-ai/team-laptop.jpg",
      webp: "/images/private-ai/team-laptop.webp",
      alt: "Two colleagues looking at a laptop together in a bright office",
      width: 1200,
      height: 800,
      stickers: ["5, 20 & 50 seats", "In rands"],
    },
    answer: "ChatGPT Business, Claude Team, and Microsoft 365 Copilot all bill you per user in US dollars. At R17.46 per dollar before VAT, twenty standard seats cost you R83 808 to R125 712 a year. Every person you hire adds another monthly licence.",
    intro: "One monthly AI seat looks small on your card statement. Now count five, twenty, or fifty seats in rands. Compare official ChatGPT, Claude, and Copilot prices below, then model your own three-year bill.",
    sections: [
      {
        title: "Why your per-seat AI bills creep up quietly",
        paragraphs: [
          "OpenAI, Anthropic, and Microsoft all bill you per user in US dollars. One seat feels tiny. Twenty seats across your sales, admin, and leadership team add up fast.",
          "Every person you hire adds another licence. You pay that bill forever. When the rand weakens, your software bill jumps overnight without giving you a single new feature.",
          "Worse, your team still types your prices and rules into outside chat tabs every morning. You pay rent every month, and you own nothing at the end of year three.",
        ],
      },
      {
        title: "Check your own exchange rate and VAT",
        paragraphs: [
          "We checked the official list prices above on 4 December 2026 at the Xe mid-market rate of R17.46 per dollar. Put your own bank rate in, or tick 15% SA VAT to match your card statement.",
          "Want to stop renting seats and keep your client files inside your building? Read our cheaper private AI guide, hand your repeat workflows to our South African automation team, or book an AI consulting audit to scope owned systems for your firm.",
        ],
        links: [
          { index: 1, phrase: "cheaper private AI guide", href: "/guides/cheaper-ai-without-sending-client-files" },
          { index: 1, phrase: "hand your repeat workflows to our South African automation team", href: "/ai-automation-south-africa" },
          { index: 1, phrase: "AI consulting audit", href: "/ai-consulting-south-africa" },
        ],
      },
    ],
    sources: [
      { label: "OpenAI: ChatGPT Business plans and per-seat pricing", href: "https://openai.com/business/pricing/" },
      { label: "OpenAI Help Center: ChatGPT Business Standard & Premium seats", href: "https://help.openai.com/en/articles/8792828-chatgpt-business-overview" },
      { label: "Anthropic: Claude Pro and Team pricing", href: "https://claude.com/pricing" },
      { label: "Microsoft South Africa: Microsoft 365 Copilot Business pricing", href: "https://www.microsoft.com/en-za/copilot/pricing/business" },
      { label: "Xe: USD to ZAR mid-market rate (4 December 2026)", href: "https://www.xe.com/en-us/currencyconverter/convert/?Amount=1&From=USD&To=ZAR" },
    ],
    faq: [
      { q: "How much does ChatGPT Business cost you in South Africa?", a: "OpenAI lists ChatGPT Business Standard seats at $25 per user per month billed monthly, or $20 billed annually. At R17.46 per dollar before VAT, 20 seats cost you about R83 808 to R104 760 a year." },
      { q: "How do Claude Team and Microsoft Copilot compare for your team?", a: "Claude Team Standard seats match ChatGPT Business at $20 annual or $25 monthly per user. Microsoft 365 Copilot Business lists at $21 annual excl. VAT. Enterprise lists at $30 annual." },
      { q: "When does owning private AI start making sense for you?", a: "When several people on your team use AI every week on repeat work, your seat bills and data exposure grow together. We scope your exact numbers before you commit." },
      { q: "Does the table include your bank FX spreads and VAT?", a: "Our default table uses mid-market rates without VAT or bank fees. Tick the 15% SA VAT box or type your bank rate to match your real invoice." },
    ],
    ctas: [
      { to: "/call", label: "Scope owned private AI" },
      { to: "/guides/cheaper-ai-without-sending-client-files", label: "Read the cheaper private AI guide" },
    ],
    related: ["/ai-automation-south-africa", "/ai-consulting-south-africa", "/private-ai", "/guides/cheaper-ai-without-sending-client-files", "/tools/admin-time-calculator", "/tools/quotation-template-south-africa", "/guides/ai-automation-cost-south-africa", "/faq", "/call"],
  },
  {
    path: "/tools/popia-ai-policy-template",
    kind: "tool",
    published: "2026-12-04",
    updated: "2026-12-24",
    title: "Free POPIA Staff AI Policy Template (SA) | GrowthCred",
    description: "Build and print a one-page POPIA staff AI policy with five everyday staff scenarios and a formal reviewer sign-off block. Free browser tool. Not legal advice.",
    heading: "Free POPIA staff AI policy template for SA firms.",
    heroPhoto: {
      src: "/images/private-ai/stacks-of-files.jpg",
      webp: "/images/private-ai/stacks-of-files.webp",
      alt: "Tall stacks of paper files and folders on an office desk",
      width: 1200,
      height: 800,
      stickers: ["One-page policy", "POPIA"],
    },
    answer: "Your one-page AI policy tells your team which tools you approve. It shows five everyday scenarios. It also names who signs off your workflows before client data enters them.",
    intro: "Banning AI pushes your staff onto personal phones. Ignoring it puts your client files into public tabs. Check the five everyday scenarios below, draft your policy, and hand it to your reviewer to sign off.",
    sections: [
      {
        title: "What your South African AI policy should cover",
        paragraphs: [
          "Keep it short enough that your staff remember it on a busy Tuesday. Name your approved tools. Give your team concrete yes-and-no scenarios instead of vague legal theory.",
          "Name who approves each workflow under POPIA sections 19, 20, 21, and 72. Include a reviewer sign-off block so your Information Officer or attorney checks your policy before rollout.",
        ],
      },
      {
        title: "Pair your policy with a safe route inside your firm",
        paragraphs: [
          "Your policy works best when your team has a safe tool for real work. Pair it with our POPIA staff training checklist or move your repeat work onto private AI inside your building.",
          "We give you an operational starting template here, not legal advice. Have your Information Officer or attorney check it against your client mandates.",
        ],
        links: [
          { index: 0, phrase: "POPIA staff training checklist", href: "/guides/popia-safe-ai-policy-staff-training-checklist" },
          { index: 0, phrase: "private AI inside your building", href: "/private-ai" },
        ],
      },
    ],
    sources: [
      { label: "South African Government: Protection of Personal Information Act 4 of 2013", href: "https://www.gov.za/documents/protection-personal-information-act" },
      { label: "Information Regulator: Condition 7 security safeguards, sections 19–22", href: "https://inforegulator.org.za/knowledge-base/category/popia/chapter-3-conditions-for-lawful-processing/part-a-processing-of-personal-information-in-general/condition-7-security-safeguards/" },
    ],
    faq: [
      { q: "Is this free POPIA AI policy template legal advice?", a: "No. We give you a practical starting template with everyday staff scenarios and a reviewer sign-off block. Have your Information Officer or attorney adapt it to your contracts." },
      { q: "Does the builder save or send my company details anywhere?", a: "No. Everything runs locally in your browser. Nothing you type leaves your computer." },
      { q: "How do we stop staff pasting client files into ChatGPT?", a: "Give your team clear examples and a safe route. Train your staff on redacted examples, or let us deploy private AI inside your firm so your client files stay put." },
    ],
    ctas: [
      { to: "/call", label: "Ask about private AI for your firm" },
      { to: "/guides/can-staff-paste-client-files-into-chatgpt", label: "Read the POPIA & ChatGPT guide" },
    ],
    related: ["/guides/can-staff-paste-client-files-into-chatgpt", "/guides/private-ai-popia", "/guides/popia-safe-ai-policy-staff-training-checklist", "/tools/quotation-template-south-africa", "/data-and-security", "/private-ai", "/call"],
  },
  {
    path: "/tools/quotation-template-south-africa",
    kind: "tool",
    published: "2026-12-04",
    updated: "2026-12-24",
    title: "Free Quotation Template SA (Excel & PDF) | GrowthCred",
    description: "Free South African quotation template for Excel (.xlsx) and PDF. Includes a worked PPE quote, 15% VAT, and WhatsApp follow-up copy. No signup.",
    heading: "Free quotation template for South Africa (Excel & PDF).",
    heroPhoto: {
      src: "/images/the-outcome.jpg",
      webp: "/images/the-outcome-640.webp 640w, /images/the-outcome-1200.webp 1200w",
      alt: "A business owner working at a clear desk with a laptop and notebook in a bright office",
      width: 1200,
      height: 896,
      stickers: ["Excel & PDF", "15% SA VAT"],
    },
    answer: "Download our editable South African Excel quotation workbook or build your 15% VAT PDF quote right in your browser. You get a worked PPE quote example, WhatsApp follow-up copy, and a quote time tracker with zero signup.",
    intro: "Need to get your quote out today without signing up for another app? Grab our Excel workbook or build your PDF quote below, then copy your WhatsApp follow-up in one click.",
    sections: [
      {
        title: "What you get on this page",
        paragraphs: [
          "Most free quote sites trap you behind a login wall. We give you the whole workflow on one page. No account. No watermark.",
          "Your Excel workbook has three sheets. You get a blank South African quote with automatic 15% VAT formulas, a worked PPE sample, and a quote time tracker.",
          "Need your PDF right now? Edit your lines above, click Print or Save PDF, and copy your ready-to-send WhatsApp message. Nothing you type leaves your browser.",
        ],
      },
      {
        title: "Measure your quoting speed before you automate it",
        paragraphs: [
          "Do not guess how long quotes take in your business. Measure ten to twenty real quotes first. Use the Quote Time Tracker tab inside your Excel download above.",
          "Record four facts for every quote you send. Log when the enquiry landed. Log when your draft was ready. Log when you approved and sent it, and confirm a person signed off the price.",
          "I will not invent a before-and-after quote time on this page. Measure your own median turnaround first. Then you can see whether automation pays back for your team.",
        ],
        table: {
          caption: "How you document your quoting workflow baseline before and after AI assistance",
          headers: ["Stage", "What you record", "Who stays in charge", "Why it matters to you"],
          rows: [
            ["1. Enquiry", "When your request arrives", "Your sales or admin desk", "Sets your real clock start"],
            ["2. Draft", "Minutes to pull your prices and VAT", "Your template or Quote Engine", "Shows where your typing stalls"],
            ["3. Approval", "Minutes waiting for your price check", "You approve every price", "Keeps your margins safe"],
            ["4. Follow-up", "Your 48-hour WhatsApp chase", "Your sales rep sends it", "Stops your quotes going cold"],
          ],
        },
      },
      {
        title: "When manual templates stop being enough for you",
        paragraphs: [
          "A spreadsheet works great when you send three quotes a week. When you send ten or thirty bulk quotes a week, typing every line still traps you at your desk.",
          "If your PPE, uniform, or service quotes still wait on you, read our PPE quoting guide or see how our Quote Engine drafts from your price list while you approve every send.",
        ],
        links: [
          { index: 1, phrase: "PPE quoting guide", href: "/guides/ppe-quotes-without-the-owner" },
          { index: 1, phrase: "Quote Engine", href: "/quote-engine" },
        ],
      },
    ],
    sources: [
      { label: "SARS: Value-Added Tax (VAT) in South Africa (15% standard rate)", href: "https://www.sars.gov.za/types-of-tax/value-added-tax/" },
    ],
    faq: [
      { q: "Is this South African quotation template free without signing up?", a: "Yes. You can download our Excel (.xlsx) workbook, print your PDF quote, and copy your WhatsApp follow-up right here with no account and no email gate." },
      { q: "Does it handle 15% South African VAT and non-VAT vendors?", a: "Yes. Tick or untick the 15% SA VAT box in your browser builder. In Excel, change your VAT rate cell from 15% to 0%." },
      { q: "Are the PPE prices in the worked example real supplier prices?", a: "No. Our worked PPE quote uses illustrative sample numbers so you can see the layout and formulas. Replace every line with your own approved price list before you send it." },
      { q: "How do I know when to move from templates to a Quote Engine?", a: "Log twenty real quotes in your Quote Time Tracker tab. When quoting still waits on you or eats hours every week, ask us for a quoting audit." },
    ],
    ctas: [
      { to: "/quote-engine", label: "See the Quote Engine" },
      { to: "/call", label: "Request a call about quoting" },
    ],
    related: ["/quote-engine", "/guides/ppe-quotes-without-the-owner", "/ai-proposal-automation", "/tools/ai-seat-cost-calculator", "/tools/popia-ai-policy-template", "/call"],
  },
  {
    path: "/guides/ai-for-small-business-south-africa",
    kind: "guide",
    published: "2026-12-04",
    updated: "2026-12-24",
    title: "AI for Small Business in South Africa | GrowthCred",
    description: "How South African small business owners use practical AI for quotes, admin, follow-ups, and onboarding without leaking client files under POPIA.",
    heading: "AI for small business in South Africa.",
    heroPhoto: {
      src: "/images/stories/operators-intensive-session.jpg",
      webp: "/images/stories/operators-intensive-session.webp",
      alt: "Business owners working through a live GrowthCred session at WeWork Rosebank",
      width: 1200,
      height: 900,
      stickers: ["One repeat job", "POPIA"],
    },
    answer: "Start small. Pick one repeat job that still waits on you: quotes, follow-ups, admin, or new-hire questions. Write your rules down first, keep client data safe under POPIA, and measure hours saved.",
    intro: "Most AI advice is built for overseas teams with huge IT budgets. If you run a South African small business, you want fewer late nights, faster quotes, and safe client files. Here is how to start without the hype.",
    article: {
      pain: "You wear every hat in the business. Quotes, staff questions, follow-ups, and admin all queue on your desk while you try to grow.",
      wayOut: "Capture your rules once, automate one repeat bottleneck at a time, and keep your team in control of every client send.",
      quickAnswer: "Start with one repeat bottleneck — quotes, proposals, follow-ups, or onboarding. Back it with your Business Brain and clear POPIA boundaries.",
      learnItems: [
        "Which four jobs pay back fastest for South African small business owners",
        "How to keep client files safe under POPIA and avoid rising per-seat AI rent",
      ],
      why: "GrowthCred builds private AI and runs hands-on training from Rosebank, Johannesburg. I have given seven AI talks at WeWork, teach AI at Melsoft Academy, and co-developed an AI system presented at Parliament.",
      minutes: 5,
      hero: {
        name: "brain",
        alt: "Practical AI for South African small businesses organised around one Business Brain and repeatable workflows",
        caption: "One Business Brain. Clear rules. Less work stuck on the owner's desk.",
      },
    },
    sections: [
      {
        title: "Why most South African SMEs stall after buying a chat subscription",
        paragraphs: [
          "You sign up for ChatGPT or Copilot. You try a few prompts. The answers sound American, generic, and wrong on your pricing.",
          "So you go back to doing it yourself. The problem is not the AI. A rented tool starts every morning knowing nothing about your firm.",
          "Fix that first. Write down your Business Brain: what you sell, your prices, your rules, your tone, and what must never go wrong.",
        ],
        links: [
          { index: 2, phrase: "Business Brain", href: "/brain" },
        ],
      },
      {
        title: "Four jobs that pay back fastest for small businesses",
        paragraphs: [
          "Do not automate everything at once. Pick one task that waits on you every single week.",
          "Quotes and proposals come first: draft from your price list with a Quote Engine while you approve the number. Lead follow-ups come next so warm leads stop going cold.",
          "New-hire onboarding is third: a New Hire Trainer answers repeat role questions from your own notes. Finally, price your busy work with our admin time calculator.",
        ],
        links: [
          { index: 1, phrase: "Quote Engine", href: "/quote-engine" },
          { index: 1, phrase: "Lead follow-ups", href: "/ai-follow-up-automation" },
          { index: 2, phrase: "New Hire Trainer", href: "/new-hire-trainer" },
          { index: 2, phrase: "admin time calculator", href: "/tools/admin-time-calculator" },
        ],
      },
      {
        title: "Custom AI workflows vs. renting per-seat software",
        paragraphs: [
          "Every paid seat adds another monthly bill on your card. OpenAI prices paid team plans per user every month. Check your three-year total with our AI seat cost calculator.",
          "Custom AI workflows and private AI work differently. We build around your real files and set up equipment inside your firm. Your team stops waiting on you.",
          "Your people still approve every price, contract, and client email. AI handles the repeat prep. You lead.",
        ],
        links: [
          { index: 0, phrase: "AI seat cost calculator", href: "/tools/ai-seat-cost-calculator" },
          { index: 1, phrase: "private AI", href: "/private-ai" },
        ],
      },
      {
        title: "Keep client files safe under POPIA from day one",
        paragraphs: [
          "Ask yourself where your client IDs, quotes, and contracts go right now. Under POPIA sections 21 and 72, personal information stays your responsibility.",
          "Start with a plain one-page rule your team can follow. Build a starting draft in two minutes with our free POPIA staff AI policy template.",
          "When you handle sensitive legal, financial, or client files daily, keep them inside your building on private AI instead of public chat tabs.",
        ],
        links: [
          { index: 1, phrase: "POPIA staff AI policy template", href: "/tools/popia-ai-policy-template" },
          { index: 2, phrase: "private AI", href: "/guides/private-ai-popia" },
        ],
      },
      {
        title: "Three ways to start this week",
        paragraphs: [
          "Want to learn the method and build your first workflow yourself? Join our one-day online workshop at R990, or compare options in our AI training cost guide.",
          "Want your whole staff trained on their own real documents? Look at live corporate AI training in Johannesburg or online, or explore our AI training for business overview.",
          "Want us to build and hand over your own private AI or custom AI automation with a first working result in 14 days? Read about our AI consulting and request a call. If the Command Core doesn't give you back at least 20% of your week, the engagement is on us.",
        ],
        links: [
          { index: 0, phrase: "one-day online workshop", href: "/workshop" },
          { index: 0, phrase: "AI training cost guide", href: "/guides/ai-training-cost-south-africa" },
          { index: 1, phrase: "corporate AI training", href: "/corporate-ai-training" },
          { index: 1, phrase: "AI training for business", href: "/ai-training-south-africa" },
          { index: 2, phrase: "AI automation", href: "/ai-automation-south-africa" },
          { index: 2, phrase: "AI consulting", href: "/ai-consulting-south-africa" },
          { index: 2, phrase: "request a call", href: "/call" },
        ],
      },
    ],
    guide: {
      after: 1,
      line: "Want all seven implementation steps in one place? Grab the free AI Implementation Guide.",
    },
    close: {
      line: "Stop being the bottleneck in your own small business.",
      ask: "Pick one repeat job and let us scope it with you.",
      cta: { to: "/call", label: "Request a call" },
    },
    sources: [
      { label: "OpenAI: ChatGPT plans and per-seat pricing", href: "https://openai.com/chatgpt/pricing/" },
      { label: "POPIA Section 21: Security safeguards on information processed by an operator", href: "https://popia.co.za/section-21-security-measures-on-information-processed-by-operator/" },
      { label: "POPIA Section 72: Transfers of personal information outside the Republic", href: "https://popia.co.za/section-72-transfers-of-personal-information-outside-republic/" },
    ],
    faq: [
      { q: "What is the best first AI project for a South African small business?", a: "Start with one repeat job that slows cashflow or waits on you. Bulk quotes, proposals, follow-ups, or new-hire onboarding pay back fastest." },
      { q: "How much does it cost to get started with GrowthCred?", a: "Our live one-day online workshop for owners is R990 at the founding rate. Corporate training is priced per employee, and Command Core builds are scoped on your call." },
      { q: "Can small businesses use AI safely under POPIA?", a: "Yes. Set clear rules on external tools, keep human sign-off on client outputs, and move sensitive files onto private AI inside your firm." },
      { q: "Do I need a technical team to run private AI?", a: "No. We choose the equipment, set it up around your files, train your people, and maintain it for you." },
    ],
    related: ["/guides/choose-ai-tools-small-business", "/ai-automation-south-africa", "/ai-consulting-south-africa", "/ai-training-south-africa", "/corporate-ai-training", "/guides/ai-training-cost-south-africa", "/tools/admin-time-calculator", "/data-and-security", "/private-ai", "/call"],
  },
];
import { ownerCopy } from "./ownerCopy";
export const SEARCH_PAGES: SearchPage[] = applyGeminiOverlay(SEARCH_PAGE_SOURCE).map(ownerCopy);
export const searchPage = (path: string) => SEARCH_PAGES.find(page => page.path === path);
