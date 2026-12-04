export type FaqHubItem = {
  q: string;
  a: string;
  link?: { to: string; label: string };
};

export type FaqHubGroup = {
  id: string;
  title: string;
  lead: string;
  items: FaqHubItem[];
};

/**
 * Plain answers to the real questions South African owners ask before buying
 * private AI, automation or team training. Every answer matches published facts
 * on growthcred.co.za — no invented numbers, dates or proof.
 */
export const FAQ_HUB_PATH = "/faq";
export const FAQ_HUB_PUBLISHED = "2026-12-03";

export const FAQ_HUB_GROUPS: FaqHubGroup[] = [
  {
    id: "private-ai",
    title: "Private AI and owning your system",
    lead: "What owning your AI means in practice, and why it differs from renting monthly seats.",
    items: [
      {
        q: "What is the Command Core?",
        a: "It is your own private AI, built around your documents and your rules. We choose the equipment that fits your firm, set it up, and look after it for you. You stay the owner. Your team stops waiting on you for repeat quotes, answers, and drafts.",
        link: { to: "/private-ai", label: "Read Private AI, explained" },
      },
      {
        q: "Why own private AI instead of paying for monthly seats?",
        a: "Rented AI bills you per person every month, forever. Every new hire adds another seat. And a rented tool starts every task from zero. When you own your system, your knowledge stays in one place and your monthly seat bill stops growing with your headcount.",
        link: { to: "/guides/cheaper-ai-without-sending-client-files", label: "Read the cheaper private AI guide" },
      },
      {
        q: "Do I need an IT team to run private AI?",
        a: "No. You do not build it, learn the technical parts, or maintain the equipment. We choose what fits your business, deploy it, and update it when your prices, people, or products change.",
        link: { to: "/guides/how-we-work-first-30-days", label: "See what happens in your first 30 days" },
      },
    ],
  },
  {
    id: "popia-data",
    title: "POPIA, privacy, and client files",
    lead: "How client documents stay inside your building, and where professional sign-off stays.",
    items: [
      {
        q: "Can my staff paste client files into public ChatGPT under POPIA?",
        a: "POPIA does not give a blanket yes or no. Under section 21 and section 72, you stay responsible for safeguards, operator terms, and cross-border transfers. Check the route, your client mandate, and your permissions before anyone pastes live client files into a public chat window.",
        link: { to: "/guides/can-staff-paste-client-files-into-chatgpt", label: "Read the POPIA check guide" },
      },
      {
        q: "Does private AI make my business POPIA compliant automatically?",
        a: "No tool makes a business compliant by itself. Private AI keeps your documents inside your building instead of sending them to outside servers. You still set who can access each folder, how long files stay, and who approves anything that leaves your firm.",
        link: { to: "/guides/private-ai-popia", label: "Read Private AI and POPIA" },
      },
      {
        q: "Where does human sign-off stay in law and finance firms?",
        a: "Every professional decision stays with your people. We prepare intake packs, chronologies, commentary, and drafts from approved sources. Your lawyer, accountant, or adviser checks every authority, number, and client commitment before anything goes out.",
        link: { to: "/data-and-security", label: "Read Data & security" },
      },
    ],
  },
  {
    id: "pricing-guarantee",
    title: "Cost, timelines, and the guarantee",
    lead: "Published numbers, real timelines, and how we price scoped work.",
    items: [
      {
        q: "How fast do I see a working result?",
        a: "For a Command Core engagement, your first working result is due within 14 days of deploy starting. We test it on real examples from your business with your team. Nothing goes live until you approve it.",
        link: { to: "/guides/how-we-work-first-30-days", label: "See the 30-day timeline" },
      },
      {
        q: "What is your guarantee?",
        a: "If the Command Core doesn't give you back at least 20% of your week, the engagement is on us. We agree the hours we are freeing up before we start, and we track hours back with you every month.",
        link: { to: "/call", label: "Apply to work with us" },
      },
      {
        q: "What do your workshops, corporate training, and builds cost?",
        a: "Our live one-day online workshop for business owners is R990 at the founding rate. Corporate AI training is quoted per employee after we time your team's real documents. Command Core builds are scoped and priced on your call after we see the work.",
        link: { to: "/guides/ai-training-cost-south-africa", label: "Compare AI training costs" },
      },
    ],
  },
  {
    id: "training-workshops",
    title: "Corporate AI training and workshops",
    lead: "Live training on your own work, not generic prompt slides or recorded videos.",
    items: [
      {
        q: "Is corporate AI training a recorded video course?",
        a: "No. Every session is live, either in the room in Johannesburg or online for teams elsewhere. Your staff bring real reports and recurring documents. We time the baseline first, train on that work, and measure the speed difference after.",
        link: { to: "/corporate-ai-training", label: "Explore corporate AI training" },
      },
      {
        q: "Should I start with training or done-for-you automation?",
        a: "Start with the one-day workshop if you want to learn the method and build your first workflow yourself. Choose done-for-you automation or the Command Core if you want us to build, wire, and hand it over.",
        link: { to: "/guides/ai-training-vs-automation", label: "Compare training vs. automation" },
      },
      {
        q: "What should I build first if I want a quick win today?",
        a: "Write down your Business Brain first. List what you sell, who you serve, how you sound, your pricing rules, and what AI must never get wrong. Once that exists, every draft stops sounding generic.",
        link: { to: "/brain", label: "Open the free Business Brain builder" },
      },
    ],
  },
  {
    id: "working-with-us",
    title: "Working with GrowthCred",
    lead: "Who runs the work, where we operate, and how the first call goes.",
    items: [
      {
        q: "Who actually runs my project or training room?",
        a: "Phila Ngwenya, founder of GrowthCred, leads the work from Rosebank, Johannesburg. I have given seven AI talks at WeWork Johannesburg, taught AI at Melsoft Academy, and co-developed an AI system presented at Parliament.",
        link: { to: "/about", label: "Read about Phila and GrowthCred" },
      },
      {
        q: "Do you only work with businesses in Johannesburg?",
        a: "No. We are based in Rosebank, Johannesburg, and run in-person sessions locally. Our online workshop, free class, and Command Core engagements also serve firms across South Africa, Africa, the UK, the US, and Australia.",
        link: { to: "/ai-automation-johannesburg", label: "See where we work" },
      },
      {
        q: "What happens after I leave my number on the Apply page?",
        a: "We reach out today, not next week, for a short working conversation. We look at what still waits on your desk. Then we tell you straight if our method fits your firm.",
        link: { to: "/call", label: "Leave your number on /call" },
      },
    ],
  },
];

export const FAQ_HUB_ITEMS: FaqHubItem[] = FAQ_HUB_GROUPS.flatMap((group) => group.items);
