import { whatsappUrl } from "./contact";

/**
 * /ai-for-events: what we do for event companies, told through Fumba
 * Productions' J. Cole weekend (12 and 13 December 2026, FNB Stadium).
 *
 * Where each fact comes from, so nobody has to guess later:
 * - We built fumbaproductions.co.za and make Fumba's event content: Phila, 14 Dec 2026.
 * - Dates, venue, package and the WhatsApp button: Fumba's live event pages.
 * - The Limp Bizkit change (Saturday to Sunday, then adults only) and the four
 *   things that changed with it: one release of Fumba's site, 21 Nov 2026.
 * - Every photo is a frame of Phila's own recap video. Every caption says only
 *   what the frame shows.
 *
 * Not on the page because nobody has confirmed them: how many guests came, how
 * many packages sold, and what Fumba thought of it. Don't add one without Phila.
 */

export const EVENTS_PATH = "/ai-for-events";
export const APPLY = "/call";
export const EVENTS_PUBLISHED = "2026-12-14";

export const FUMBA = {
  name: "Fumba Productions",
  url: "https://fumbaproductions.co.za/",
  eventsUrl: "https://fumbaproductions.co.za/events",
};

const img = (name: string) => `/images/events/${name}.webp`;

export const POSTERS = {
  jcole: {
    src: img("poster-j-cole"),
    small: img("poster-j-cole-480"),
    alt: "Fumba Productions poster for VIP hospitality at J. Cole, FNB Stadium, Saturday 12 December 2026",
    width: 900,
    height: 1200,
  },
  limp: {
    src: img("poster-limp-bizkit"),
    small: img("poster-limp-bizkit-480"),
    alt: "Fumba Productions poster for the adults-only VIP experience at Limp Bizkit, FNB Stadium, Sunday 13 December 2026",
    width: 900,
    height: 1125,
  },
};

export const HERO = {
  lockup: "GrowthCred × Fumba Productions",
  heading: "Fumba's J.\u00a0Cole weekend, promoted with AI.",
  sub: "Fumba Productions hosted a VIP suite for J.\u00a0Cole at FNB Stadium. We made the graphics that announced it and the website people landed on. This is how the weekend turned out.",
  cta: "Get this for your event",
  secondary: "Watch the weekend",
  photo: { src: img("fumba-crowd-wide"), alt: "Two guests filming a packed FNB Stadium from the stands at dusk", width: 1220, height: 630 },
  stickers: { place: "FNB Stadium", date: "12 Dec 2026" },
};

export const POSTER = {
  heading: "It started with a poster.",
  paras: [
    "You know how this normally goes. You book the suite. You brief a designer. You wait. Then something changes, and you wait again.",
    "We don't work like that. We make Fumba's event graphics with AI. This is the J.\u00a0Cole one. Gold on black. The date, the package, and one place to book.",
    "You look at it, you tell us what's wrong, and we fix it. That's the whole process.",
  ],
};

export const CHANGE = {
  heading: "Then the plan changed.",
  lead: "Fumba had two shows that weekend. Limp Bizkit started out on the Saturday. Then it moved to the Sunday, and the package became adults only.",
  items: [
    { t: "The poster", b: "New date. New package. New design." },
    { t: "The event page", b: "Same details, same day. Nobody reads the old ones." },
    { t: "The WhatsApp message", b: "Tap to book, and the right date is already typed." },
    { t: "The booking email", b: "It stopped asking about children, because there weren't any." },
  ],
  /** Word for word what Fumba's own booking button types for you. */
  message: "Hi Fumba, I'd like to book the adults-only VIP experience for Limp Bizkit at FNB Stadium on 13 December 2026.",
  messageLabel: "What the button types for you",
  close: "All four changed together. How many people do you have to chase to do that?",
};

export const SITE = {
  heading: "One link for everything.",
  paras: [
    "A good poster sends you somewhere. This one sends you to fumbaproductions.co.za. We built that too.",
    "Every event gets its own page. You see the date, the venue and what's in the package. Then you tap a button, and WhatsApp opens with your message already typed.",
    "So you never have to ask for the details. And Fumba never has to type them out again.",
  ],
  link: "See Fumba's website",
  shot: { src: img("fumba-event-page"), alt: "The J. Cole event page on fumbaproductions.co.za, with the date, the venue and what the package includes", width: 1120, height: 1326 },
  address: "fumbaproductions.co.za",
};

export const NIGHT = {
  heading: "Then the doors opened.",
  sub: "Saturday, 12 December. Come in with us.",
  moments: [
    { src: img("fumba-arrival"), alt: "Fans walking up to FNB Stadium in the late afternoon", width: 1040, height: 585, t: "The walk up." },
    { src: img("fumba-carpet"), alt: "Guests arriving in the VIP suite while a host waves them through", width: 960, height: 540, t: "Into the suite." },
    { src: img("fumba-daylight"), alt: "FNB Stadium from the stands, half full in daylight", width: 1111, height: 625, t: "Your view. Still filling up." },
    { src: img("fumba-buffet"), alt: "Platters of chicken and lime on the buffet table", width: 1120, height: 630, t: "Dinner's out." },
    { src: img("fumba-gift"), alt: "A guest trying on the dark sunglasses from the gift box", width: 720, height: 405, t: "There were sunglasses in the gift box." },
    { src: img("fumba-stage"), alt: "Stage lights cutting across the stadium as the support acts begin", width: 1109, height: 624, t: "First lights." },
    { src: img("fumba-crowd"), alt: "Two guests filming a packed stadium at dusk", width: 1120, height: 630, t: "Phones up." },
    { src: img("fumba-night"), alt: "A guest waving a cloth over their head in front of a full stadium at night", width: 1120, height: 630, t: "And then it got loud." },
  ],
};

export const RECAP = {
  heading: "Here's the whole night.",
  body: "The footage is real. The AI did its work in the weeks before, on the posters and the pages.",
  videoId: "YrtTch5NmJw",
  title: "GrowthCred × Fumba Productions: the J. Cole weekend",
  play: "Play the recap",
  length: "2 min 16 sec",
  poster: { src: img("fumba-stage"), alt: "Stage lights cutting across a full FNB Stadium", width: 1109, height: 624 },
};

export const YOURS = {
  heading: "Now picture your event.",
  sub: "You run the event. We do the work around it.",
  items: [
    { t: "Your graphics", b: "A poster for every show, in your colours. When the date moves, you get a new one." },
    { t: "Your website", b: "A home for your company, and a page for every event you put on." },
    { t: "Your bookings", b: "One button. WhatsApp opens, and your guest's message is already written." },
    { t: "Your content", b: "The posts that carry the event, so your feed isn't quiet until the week before." },
  ],
  /** Word for word what the J.\u00a0Cole booking button typed. */
  sample: "Hi Fumba, I'd like to book VIP hospitality for J. Cole at FNB Stadium on 12 December 2026.",
  approve: "Nothing goes out until you've said yes to it.",
};

/** Behind "Your content". */
export const CONTENT_PHOTO = { src: img("fumba-phones"), alt: "Silhouettes holding up phones in front of a lit stage", width: 1120, height: 630 };

export const CLOSE = {
  heading: "What's your next event?",
  sub: "Give me the date. I'll tell you what we'd make for it.",
  cta: "Tell us about it",
  whatsapp: { label: "Or WhatsApp me", href: whatsappUrl("Hi Phila, I saw the Fumba J. Cole weekend page. I have an event coming up and I'd like to talk about it.") },
  note: "Fumba Productions hosted VIP hospitality at these concerts. J.\u00a0Cole and Limp Bizkit are not GrowthCred clients and have not endorsed this page.",
};

/** The feature on the homepage, at the top of Client stories. */
export const HOME_EVENT = {
  client: "Fumba Productions",
  sector: "Events",
  headline: "See what we do for events.",
  body: "Fumba Productions hosted a VIP suite for J.\u00a0Cole at FNB Stadium. We made the posters with AI and built the website. Come see how the weekend turned out.",
  cta: "See the weekend",
};
