/**
 * Metadata and FAQ structured data for /ai-implementation-guide, kept separate
 * from src/lib/guide.ts so the route table stays lean.
 */

export const GUIDE_PATH = "/ai-implementation-guide";
export const GUIDE_PUBLISHED = "2026-09-26";
export const GUIDE_MODIFIED = "2026-12-24";

export const GUIDE_ANSWER =
  "Put AI to work in your South African business in seven steps without buying new software. Audit the tools your team already uses, map one normal week, pick one repeatable task, write a one-page Business Brain, save a reusable brief, keep a human POPIA check, and measure the time saved.";

export const GUIDE_FAQ: { q: string; a: string }[] = [
  {
    q: "Do I need to buy new software before using this AI implementation guide?",
    a: "No. Start with the platforms your business already pays for, such as Microsoft 365, Google Workspace, or an approved chat assistant. New software creates new habits, and new habits are where adoption stalls.",
  },
  {
    q: "Which business task should I put AI onto first?",
    a: "Pick one job that repeats every week, involves drafting or summarising, already has a person checking it before it leaves your business, and will not cause serious harm if a first draft needs fixing.",
  },
  {
    q: "How do I keep client files safe under POPIA while testing a workflow?",
    a: "Keep ID numbers, banking details, health records, and confidential client files out of unapproved public chat tools. Test on redacted or fictional examples, and keep a named person checking every output.",
  },
  {
    q: "What if I want GrowthCred to implement this for my firm or train my staff?",
    a: "Book a scoping call if you want us to audit your bottlenecks and deploy your own private AI, or book live corporate AI training in Johannesburg or online for your team.",
  },
];
