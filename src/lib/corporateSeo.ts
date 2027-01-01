/**
 * The parts of /corporate-ai-training that the site's metadata needs on every
 * page (src/seo/routes.ts builds the FAQPage and Service structured data on
 * client navigation, so it ships in the main bundle). Kept apart from
 * corporate.ts so the page's copy stays in the page's own lazy chunk.
 */

export const CORPORATE_PATH = "/corporate-ai-training";

/** Short service description for the Service structured data. */
export const CORPORATE_SERVICE =
  "Hands-on AI training for corporate teams: live workshops with follow-along packs, measured before and after, priced per employee.";

/** Visible under the corporate heading, and reused as the Course description. */
export const CORPORATE_ANSWER =
  "Live corporate AI training for South African teams in Johannesburg or online. Bring a report you write regularly. Time the draft and review, practise together and measure again. We quote per employee.";

/** Visible on the page and emitted as FAQPage structured data, so the two must match. */
export const FAQ: { q: string; a: string }[] = [
  {
    q: "What does corporate AI training from GrowthCred include?",
    a: "Four things. A baseline of how long your teams take on their real documents. Live workshops, run team by team. A follow-along pack for every role. And a measurement thirty days later, reported to your sponsor in hours and rand.",
  },
  {
    q: "How do you measure 3× faster?",
    a: "Before training, we time a sample of your real documents per team, at the review standard you already use. Thirty days after, we time the same kinds of document again. 3× is the target we train to. Your report shows the measured number, whatever it is.",
  },
  {
    q: "How is corporate AI training priced?",
    a: "Per employee trained. We quote after the baseline, so your fee is set against the capacity it returns. The number of people, teams and role-specific packs changes your quote.",
  },
  {
    q: "Which AI tools do you train on?",
    a: "Whichever platform you've approved. Microsoft Copilot, ChatGPT, Claude or Gemini, say. The method stays the same. We write your packs for your tool.",
  },
  {
    q: "Is the training in person or online?",
    a: "Either. We run sessions in the room in Johannesburg, or online if your teams are elsewhere in South Africa or abroad.",
  },
  {
    q: "What about confidential information and POPIA?",
    a: "Your people practise on redacted or made-up material. Every pack sets out what may never go into an AI tool. Training happens inside your approved, company-controlled accounts. And training alone doesn't make a workflow compliant. Your policies and your legal team still decide.",
  },
  {
    q: "Do our people need to be technical?",
    a: "No. If your people can write an email and work in a spreadsheet, they can do this. We build every session around documents they already produce.",
  },
  {
    q: "Is the training accredited?",
    a: "No. This is practical workplace training, not an accredited qualification, and no accreditation is claimed.",
  },
  {
    q: "Do you offer AI literacy or AI awareness training for employees?",
    a: "Yes. Our corporate AI training is hands-on AI literacy training for employees. Your staff practise on the reports, proposals and SOPs they already write. We also train sales teams, finance teams, managers and leaders on their own documents.",
  },
  {
    q: "Can you train our team on ChatGPT or Microsoft Copilot?",
    a: "Yes. We train on the platform you have approved, such as ChatGPT, Microsoft Copilot, Claude or Gemini. Your people learn it on their own documents, inside your company accounts.",
  },
  {
    q: "How much does corporate AI training cost in South Africa?",
    a: "We quote per employee after a baseline. There is no published per-head price. The R990 workshop is a separate one-day session for owners. It is not the team price.",
  },
  {
    q: "Do you sell corporate training videos or turn SOPs into videos?",
    a: "No. We do not sell recorded training videos or quote to turn SOPs into videos. Videos go stale when your process changes. We run live workshops in Johannesburg or online. Your people turn real reports and SOPs into written playbooks they keep at their desks.",
  },
  {
    q: "Can you train senior staff to produce accurate reports?",
    a: "Yes. We train on the reports, proposals and board packs your people already produce. We time them before, and again thirty days later. 3× faster is the target. Your report shows the measured number.",
  },
];
