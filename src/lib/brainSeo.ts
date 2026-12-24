/**
 * Metadata and FAQ structured data for /brain (Free AI Business Brain Builder).
 * Kept separate from src/lib/brain.ts so buildBrainMarkdown stays untouched.
 */

export const BRAIN_PATH = "/brain";
export const BRAIN_PUBLISHED = "2026-09-20";
export const BRAIN_MODIFIED = "2026-12-24";

export const BRAIN_ANSWER =
  "This free builder turns 15 short questions about your business into one context document. It captures what you sell, how you price, and how you write. Copy or download your Business Brain in five minutes so AI stops sounding generic.";

export const BRAIN_FAQ: { q: string; a: string }[] = [
  {
    q: "What is an AI Business Brain?",
    a: "It is a short reference document for your business. It states what you sell, who you serve, how you price, and how you write. You paste it into your AI tool once so every draft starts with your facts.",
  },
  {
    q: "Is the Business Brain Builder free to use?",
    a: "Yes. Answer the 15 questions in your browser. Your progress saves on your device. Copy or download your finished Markdown file at no cost.",
  },
  {
    q: "Should I type confidential client records into the Business Brain Builder?",
    a: "No. Keep your Business Brain to reusable company facts, pricing rules, tone, and boundaries. Leave client names, passwords, and ID numbers out of it.",
  },
  {
    q: "How is this free builder different from GrowthCred's Company Brain service?",
    a: "This free builder gives you a document you paste into your own chat tool. A Company Brain is private AI we deploy on equipment inside your firm. Your whole team asks approved files, with role permissions and source citations.",
  },
];
