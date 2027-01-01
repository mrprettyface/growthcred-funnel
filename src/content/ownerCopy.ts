import type { SearchPage } from "./searchPages";

type Action = { label: string; to: string };
type Opening = { intro: string; heading?: string; action?: Action };
const openings: Record<string, Opening> = {
  "/stories": {
    "intro": "TaiAscend reports that one document task went from three days to two hours.",
    "heading": "What changed for our clients?",
    "action": {
      "to": "/call",
      "label": "Request a call"
    }
  },
  "/guides/how-we-work-first-30-days": {
    "intro": "First we discuss the job and the cost. If we go ahead, we measure how long the work takes today so you can judge the result.",
    "action": {
      "to": "/call",
      "label": "Request a call"
    }
  },
  "/quote-engine": {
    "intro": "Your team drafts the quote from your price list. You approve the price before it goes out.",
    "action": {
      "to": "/call",
      "label": "Request a call"
    }
  },
  "/company-brain": {
    "intro": "“Which price list applies to this order?” Your team can check the answer against the file you approved.",
    "action": {
      "to": "/call",
      "label": "Request a call"
    }
  },
  "/new-hire-trainer": {
    "intro": "Teach the job once. New hires can practise with your notes and scripts, then bring their work to you for sign-off.",
    "action": {
      "to": "/call",
      "label": "Request a call"
    }
  },
  "/ai-consulting-south-africa": {
    "intro": "AI consulting in South Africa should leave you with a working system. We map where your week goes, build your own private AI around that work and train your team to run it.",
    "heading": "AI consulting for owner-led South African firms",
    "action": {
      "to": "/call",
      "label": "Request a call"
    }
  },
  "/ai-automation-south-africa": {
    "intro": "Your last customer call already contains the next step. We turn your notes into a follow-up your team can check and send.",
    "action": {
      "to": "/call",
      "label": "Request a call"
    }
  },
  "/ai-training-south-africa": {
    "intro": "Bring a proposal you write often. Leave with a repeatable way to draft the next one.",
    "action": {
      "to": "/workshop",
      "label": "See the one-day workshop"
    }
  },
  "/quoting-uniforms-for-a-security-company": {
    "intro": "Keep a kit list for each site and role. When sizes change, update the order and check the new total against your approved prices.",
    "heading": "How do you quote uniforms across several sites?",
    "action": {
      "to": "/quote-engine",
      "label": "See the Quote Engine"
    }
  },
  "/senior-dispatcher-on-leave": {
    "intro": "Who knows the route exception when your dispatcher is on leave? Give the team one place to check the approved rule.",
    "heading": "Who covers the desk when your dispatcher is away?",
    "action": {
      "to": "/company-brain",
      "label": "See how the Company Brain works"
    }
  },
  "/about": {
    "intro": "Phila Ngwenya leads GrowthCred in Rosebank. He works with owners on the jobs their teams still bring back to them.",
    "heading": "Meet Phila Ngwenya, founder of GrowthCred",
    "action": {
      "to": "/stories",
      "label": "See client results"
    }
  },
  "/resources": {
    "intro": "Start with the job that keeps coming back to you. Do you want to draft a quote, train a new hire or answer a staff question?"
  },
  "/guides/what-to-expect-corporate-ai-training-south-africa": {
    "intro": "Bring one report your team writes regularly. Practise on a safe example and compare drafting time before and after the session.",
    "action": {
      "to": "/corporate-ai-training#enquire",
      "label": "Request a team proposal"
    }
  },
  "/guides/popia-safe-ai-policy-staff-training-checklist": {
    "intro": "Would your team know which details to leave out of an AI prompt? Start with the policy checklist and practise a real decision with a fictional file.",
    "heading": "A staff checklist for using AI with client information",
    "action": {
      "to": "/corporate-ai-training#enquire",
      "label": "Request a team proposal"
    }
  },
  "/guides/live-vs-recorded-ai-training-for-teams": {
    "intro": "Use a recording for a refresher. Choose a live session when colleagues need to compare drafts and agree what good work looks like.",
    "action": {
      "to": "/corporate-ai-training#enquire",
      "label": "Request a team proposal"
    }
  },
  "/ai-training-for-bargaining-councils-statutory-bodies": {
    "intro": "Practise drafting minutes, notices and circulars. Your authorised reviewer still signs off each document.",
    "action": {
      "to": "/corporate-ai-training#enquire",
      "label": "Request a team proposal"
    }
  },
  "/guides/ai-training-cost-south-africa": {
    "intro": "Compare the session, preparation, tool licences and follow-up in each proposal.",
    "heading": "What does AI training cost per employee?",
    "action": {
      "to": "/corporate-ai-training#enquire",
      "label": "Request a team proposal"
    }
  },
  "/guides/business-brain": {
    "intro": "Write one short brief about your business so you can reuse it each time you ask AI for a draft.",
    "action": {
      "to": "/brain",
      "label": "Start the 15 questions"
    }
  },
  "/guides/ai-proposals-and-follow-ups": {
    "intro": "Turn a customer enquiry into a draft quote and a follow-up. Check prices, dates and promises before you send either.",
    "action": {
      "to": "/ai-follow-up-automation",
      "label": "See follow-up automation"
    }
  },
  "/guides/ai-training-vs-automation": {
    "intro": "Want to learn the task yourself? Choose training. Want us to set it up and maintain it? Ask about automation."
  },
  "/guides/ai-automation-cost-south-africa": {
    "intro": "A system that checks order records takes more work to set up than one that only drafts replies. List the tools you need to connect before you compare quotes.",
    "action": {
      "to": "/call",
      "label": "Request a call"
    }
  },
  "/guides/ai-business-proposals-faster": {
    "intro": "Put the scope, price and client notes in one brief before you ask AI to draft the proposal.",
    "action": {
      "to": "/ai-proposal-automation",
      "label": "See proposal automation"
    }
  },
  "/guides/choose-ai-tools-small-business": {
    "intro": "Pick one task you repeat. Take ten examples from your week. Can the tool handle your awkward cases? Count the time you spend checking its work before you buy."
  },
  "/guides/ai-challenges-south-africa": {
    "intro": "If your connection drops halfway through an order, can your team pick it up without sending it twice? Try it with your team before you switch it on for your customers."
  },
  "/stories/mne-waste": {
    "intro": "At a Rosebank workshop, Sandile put MNE Waste’s operating knowledge into a brief he could reuse with AI. He built it in one day.",
    "heading": "How MNE Waste captured its operating knowledge in a day",
    "action": {
      "to": "/workshop",
      "label": "See the one-day workshop"
    }
  },
  "/stories/demure-international": {
    "intro": "What changed for Demure International after one working session? Here’s how Macaela Oor described the difference."
  },
  "/stories/operators-intensive-wework-rosebank": {
    "intro": "Five owners joined me in Rosebank. I asked them to write down how they work. What would you put in your brief so your team could take over while you’re away?",
    "heading": "What five owners built at WeWork Rosebank",
    "action": {
      "to": "/stories/mne-waste",
      "label": "Read the MNE Waste story"
    }
  },
  "/ai-proposal-automation": {
    "intro": "Turn a client brief into a first proposal in your company’s voice. Your team checks the scope, price and promises.",
    "action": {
      "to": "/call",
      "label": "Request a call"
    }
  },
  "/ai-follow-up-automation": {
    "intro": "Your last conversation becomes a draft follow-up. Check what you promised, choose the next step and send it when you’re ready.",
    "action": {
      "to": "/call",
      "label": "Request a call"
    }
  },
  "/ai-admin-automation": {
    "intro": "Which report do you rebuild every Friday? Start with last week’s version and the figures your team already checks.",
    "action": {
      "to": "/call",
      "label": "Request a call"
    }
  },
  "/ai-for-waste-management": {
    "intro": "When a driver asks about a collection rule, who knows where to find it? See how MNE Waste captured its operating knowledge.",
    "action": {
      "to": "/stories/mne-waste",
      "label": "Read the MNE Waste story"
    }
  },
  "/ai-for-beauty-and-cosmetics": {
    "intro": "Turn your approved product notes into a customer reply your team can check before sending.",
    "action": {
      "to": "/stories/demure-international",
      "label": "Read Demure’s feedback"
    }
  },
  "/ai-for-financial-services": {
    "intro": "Turn meeting notes into a draft client summary. Your adviser checks every figure and recommendation.",
    "action": {
      "to": "/call",
      "label": "Request a call"
    }
  },
  "/ai-for-law-firms": {
    "intro": "Organise the matter file into a draft chronology. Your lawyer checks the dates, sources and conclusions.",
    "action": {
      "to": "/call",
      "label": "Request a call"
    }
  },
  "/ai-automation-johannesburg": {
    "intro": "Based in Rosebank, we help Johannesburg teams draft proposals and follow-ups from their own notes.",
    "action": {
      "to": "/call",
      "label": "Request a call"
    }
  },
  "/ai-automation-africa": {
    "intro": "Bring one process your local team repeats. We’ll agree when to meet and how your team will test the first draft.",
    "action": {
      "to": "/call",
      "label": "Request a call"
    }
  },
  "/guides/admin-assistant-vs-ai-automation": {
    "intro": "List the tasks that need judgement and the ones that follow a rule. That split helps you decide where another person would help.",
    "action": {
      "to": "/tools/admin-time-calculator",
      "label": "Estimate admin time"
    }
  },
  "/guides/law-firm-billing-leakage": {
    "intro": "You spoke to your client on Tuesday. By Friday, can you remember how long you spent on their file? Check your diary against your time entries before you bill.",
    "heading": "Where do law firms lose billable time?",
    "action": {
      "to": "/ai-for-law-firms",
      "label": "See the law firm workflow"
    }
  },
  "/guides/can-staff-paste-client-files-into-chatgpt": {
    "intro": "Your team wants to summarise a client file. Which tool have you approved? What would you share with it? Who in your firm checks your decision? Start with a fictional example while you check your policy.",
    "action": {
      "to": "/tools/popia-ai-policy-template",
      "label": "Review the draft policy"
    }
  },
  "/guides/private-ai-popia": {
    "intro": "Who can open the source file, where does the draft go and who approves the final version?",
    "action": {
      "to": "/data-and-security",
      "label": "Read how we handle data"
    }
  },
  "/guides/ppe-quotes-without-the-owner": {
    "intro": "Draft a PPE quote while the owner is out. Flag any missing price and get approval before it goes to the customer.",
    "heading": "Draft PPE quotes from your price list. Keep final approval.",
    "action": {
      "to": "/quote-engine",
      "label": "See the Quote Engine"
    }
  },
  "/guides/staff-chatgpt-client-files-popia": {
    "intro": "Give staff a clear rule for client files. Show them where to ask if they’re unsure.",
    "action": {
      "to": "/tools/popia-ai-policy-template",
      "label": "Build a draft staff policy"
    }
  },
  "/guides/stop-training-every-new-hire": {
    "intro": "Which five questions does every new hire ask? Start with those answers and one example of a job done well.",
    "action": {
      "to": "/new-hire-trainer",
      "label": "See the New Hire Trainer"
    }
  },
  "/data-and-security": {
    "intro": "What happens to my contact details? Which files can my team use with AI? We explain each separately below.",
    "action": {
      "to": "/privacy",
      "label": "Read the privacy policy"
    }
  },
  "/tools/admin-time-calculator": {
    "intro": "Enter your weekly hours and hourly rate to estimate the value of that time over 48 working weeks.",
    "heading": "What is your admin time worth?",
    "action": {
      "to": "/call",
      "label": "Request a call"
    }
  },
  "/guides/free-marketing-tools-before-you-buy": {
    "intro": "Which question are you paying a tool to answer? Check whether you can already answer it with the tools you have."
  },
  "/guides/cheaper-ai-without-sending-client-files": {
    "intro": "Compare your current subscriptions with the cost of equipment, setup and ongoing support for private AI.",
    "heading": "How to compare private AI and subscriptions",
    "action": {
      "to": "/tools/ai-seat-cost-calculator",
      "label": "Compare seat costs"
    }
  },
  "/tools/ai-seat-cost-calculator": {
    "intro": "How much do your AI subscriptions cost a year? Enter your team size and check the exchange rate before comparing plans."
  },
  "/tools/popia-ai-policy-template": {
    "intro": "Draft a one-page AI policy for your team. Choose approved tools, add everyday examples and name the person who will review it."
  },
  "/tools/quotation-template-south-africa": {
    "intro": "Download the Excel template or create a PDF quote in your browser. No sign-up required."
  },
  "/guides/ai-for-small-business-south-africa": {
    "intro": "Take the question your team asked twice this week. Write down the answer and the file you checked. That’s a useful first brief for AI.",
    "action": {
      "to": "/brain",
      "label": "Build my business brief"
    }
  },
  "/ai-automation-uk": {
    "intro": "Work with our Johannesburg team during your UK working day. Start with one recurring proposal or report.",
    "action": {
      "to": "/call",
      "label": "Request a call"
    }
  },
  "/ai-automation-united-states": {
    "intro": "Based on the US East Coast? We can review a draft in your morning and our Johannesburg afternoon.",
    "action": {
      "to": "/call",
      "label": "Request a call"
    }
  },
  "/ai-automation-australia": {
    "intro": "Send us your city and the task you want to hand over. We’ll find a time that works for both teams.",
    "action": {
      "to": "/call",
      "label": "Request a call"
    }
  }
};

export function ownerCopy(page: SearchPage): SearchPage {
  const copy = openings[page.path];
  if (!copy) return page;
  const primary = copy.action;
  const action = (item: Action) => item.to === "/call" ? { to: "/call", label: "Request a call" } : item;
  const ctas = page.ctas?.map(action) ?? [];
  const article = page.article && { ...page.article, pain: copy.intro, wayOut: "" };
  return {
    ...page, article, heroCtas: primary && page.kind === "service" ? true : page.heroCtas, answer: page.path === "/stories/mne-waste" ? "This is a GrowthCred workshop story about MNE Waste." : page.answer, intro: copy.intro, heading: copy.heading ?? page.heading,
    ctas: primary ? [primary, ...ctas.filter(c => c.to !== primary.to && c.to !== "/call")].slice(0, 2) : page.ctas?.map(action),
    close: page.close && { ...page.close, cta: primary ?? action(page.close.cta) },
  };
}
