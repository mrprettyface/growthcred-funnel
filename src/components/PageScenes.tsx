import type { ReactElement } from "react";
import { Figure, GOLD, Scene } from "./sceneKit";

/**
 * One drawn scene per search page, keyed by route.
 *
 * Same grammar as the ladder, day and week scenes (see sceneKit.tsx): a person
 * and one prop, gold once, on the thing the page is actually about. Kept apart
 * from searchPages.ts so the page copy stays plain data the prerenderer can read
 * without pulling in JSX.
 */

const INK = "#1a1a24";

export const PAGE_SCENES: Record<string, ReactElement> = {
  /* The Command Core (/) — the owner stands back; the business runs on its own core. */
  "/": (
    <>
      <Figure x={44} y={62} arms="M0 10 l-13 12 M0 10 l13 12" />
      <rect x="98" y="34" width="62" height="74" rx="6" />
      <path d="M108 50h42M108 92h42" />
      <circle cx="129" cy="71" r="10" fill={GOLD} stroke="none" />
    </>
  ),

  /* Private AI — the AI moves in-house: the chip sits inside your own building. */
  "/private-ai": (
    <>
      <Figure x={40} y={62} arms="M0 10 l-13 12 M0 10 l26 -6" />
      <path d="M90 70l40-34 40 34M98 64v48h64V64" />
      <rect x="120" y="80" width="20" height="20" rx="3" fill={GOLD} stroke="none" />
    </>
  ),

  /* Free tools before you buy — look hard at the price tag before you pay. */
  "/guides/free-marketing-tools-before-you-buy": (
    <>
      <Figure x={40} y={62} arms="M0 10 l-13 12 M0 10 l30 -4" />
      <path d="M92 46h44l22 24-22 24H92z" />
      <circle cx="104" cy="70" r="4" />
      <g stroke={GOLD} strokeWidth={3}>
        <circle cx="138" cy="62" r="12" />
        <path d="M147 71l12 12" />
      </g>
    </>
  ),

  /* Event companies: one hand puts the poster up, and the lights come on over it. */
  "/ai-for-events": (
    <>
      <Figure x={42} y={64} arms="M0 10 l-13 12 M0 10 l34 -14" />
      <rect x="88" y="40" width="46" height="62" rx="4" />
      <path d="M96 82h30M96 91h18" />
      <path d="M102 70l9-18 9 18z" fill={GOLD} stroke="none" />
      <path d="M150 28l14 8-5 9-14-8zM148 46l-8 10M158 50l-2 12" />
    </>
  ),

  /* Contact — say hello: one message, and the first line is yours. */
  "/contact": (
    <>
      <Figure x={46} y={62} arms="M0 10 l-13 12 M0 10 l14 -16" />
      <path d="M96 36h70v44h-38l-14 14V80H96z" />
      <path d="M110 52h42M110 64h28" stroke={GOLD} strokeWidth={3} />
    </>
  ),

  /* AI training — you, a laptop, and the first task on the list already lit. */
  "/ai-training-south-africa": (
    <>
      <Figure x={42} y={62} arms="M0 10 l-13 12 M0 10 l20 -6" />
      <rect x="92" y="42" width="70" height="46" rx="5" />
      <path d="M82 96h90" />
      <rect x="102" y="52" width="30" height="7" rx="2" fill={GOLD} stroke="none" />
      <path d="M102 68h46M102 77h34" />
    </>
  ),

  /* Corporate training — one trainer at the board, a row of the team at their seats. */
  "/corporate-ai-training": (
    <>
      <Figure x={34} y={58} arms="M0 10 l-11 12 M0 10 l24 -8" />
      <rect x="66" y="30" width="62" height="40" rx="4" />
      <rect x="74" y="40" width="26" height="7" rx="2" fill={GOLD} stroke="none" />
      <path d="M74 56h40" />
      <circle cx="140" cy="80" r="6" />
      <circle cx="160" cy="80" r="6" />
      <circle cx="180" cy="80" r="6" />
      <path d="M130 100h60M134 88q6 -4 12 0M154 88q6 -4 12 0M174 88q6 -4 12 0" />
    </>
  ),

  /* AI consulting — the work is running, and the deck stays shut. */
  "/ai-consulting-south-africa": (
    <>
      <Figure x={40} y={62} arms="M0 10 l-13 12 M0 10 l22 -4" />
      <rect x="96" y="36" width="70" height="52" rx="5" />
      <path d="M86 96h90" />
      <path d="M118 56l8 8 16-18" stroke={GOLD} strokeWidth={3} />
      <path d="M106 78h46" />
    </>
  ),

  /* AI automation — the work moves along a belt without anyone carrying it. */
  "/ai-automation-south-africa": (
    <>
      <Figure x={38} y={62} arms="M0 12 l-11 8 M0 12 l11 8" />
      <rect x="80" y="74" width="20" height="16" rx="3" />
      <rect x="112" y="74" width="20" height="16" rx="3" fill={GOLD} stroke="none" />
      <rect x="144" y="74" width="20" height="16" rx="3" />
      <path d="M72 94h100" />
      <circle cx="82" cy="102" r="5" />
      <circle cx="162" cy="102" r="5" />
      <path d="M100 58h18M112 52l6 6-6 6" />
    </>
  ),

  /* About — the founder, and where the work is done from. */
  "/about": (
    <>
      <Figure x={46} y={62} arms="M0 10 l-13 12 M0 10 l14 -14" />
      <circle cx="132" cy="50" r="20" />
      <path d="M118 65l14 30 14-30" />
      <circle cx="132" cy="50" r="7" fill={GOLD} stroke="none" />
      <path d="M108 102h48" />
    </>
  ),

  /* Resources — a signpost with several ways to go, one worth taking first. */
  "/resources": (
    <>
      <Figure x={40} y={62} arms="M0 10 l-13 12 M0 10 l18 -8" />
      <path d="M116 26v88M100 114h32" />
      <path d="M116 34h34l8 8-8 8h-34z" fill={GOLD} stroke="none" />
      <path d="M116 58h-30l-8 8 8 8h30z" />
      <path d="M116 82h34l8 8-8 8h-34z" />
    </>
  ),

  /* Cost of training — the same unit on both pans, so the two can be compared. */
  "/guides/ai-training-cost-south-africa": (
    <>
      <Figure x={40} y={62} arms="M0 10 l-13 12 M0 10 l16 -6" />
      <path d="M128 30v76M112 106h32M100 42h56" />
      <path d="M100 42v14M156 42v14" />
      <path d="M90 56h20a10 9 0 0 1-20 0zM146 56h20a10 9 0 0 1-20 0z" />
      <circle cx="156" cy="46" r="7" fill={GOLD} stroke="none" />
    </>
  ),

  /* Business brain — write the facts once, keep them on one page. */
  "/guides/business-brain": (
    <>
      <Figure x={40} y={62} arms="M0 10 l-13 12 M0 10 l24 -2" />
      <rect x="92" y="28" width="62" height="80" rx="4" />
      <rect x="92" y="28" width="62" height="16" rx="4" fill={GOLD} stroke="none" />
      <path d="M102 58h42M102 70h34M102 82h42M102 94h26" />
    </>
  ),

  /* Proposals and follow-ups — a draft you read before it goes out. */
  "/guides/ai-proposals-and-follow-ups": (
    <>
      <Figure x={40} y={62} arms="M0 10 l-13 12 M0 10 l18 -8" />
      <rect x="92" y="52" width="66" height="44" rx="5" />
      <path d="M92 58l33 22 33-22" />
      <circle cx="158" cy="52" r="11" fill={GOLD} stroke="none" />
      <path d="M153 52l4 4 6-8" stroke={INK} />
    </>
  ),

  /* Training or automation — one starting point, two roads out of it. */
  "/guides/ai-training-vs-automation": (
    <>
      <Figure x={34} y={62} arms="M0 10 l-13 12 M0 10 l13 12" />
      <path d="M62 92h22l20-24h30M84 92l20 24h30" />
      <circle cx="84" cy="92" r="5" fill={GOLD} stroke="none" />
      <circle cx="148" cy="68" r="10" />
      <path d="M144 68h8M148 64v8" />
      <rect x="138" y="106" width="20" height="20" rx="3" />
      <path d="M144 116h8" />
    </>
  ),

  /* Cost of automation — an itemised bill with the total marked. */
  "/guides/ai-automation-cost-south-africa": (
    <>
      <Figure x={40} y={62} arms="M0 10 l-13 12 M0 10 l16 -6" />
      <path d="M94 28h60v78l-7-6-7 6-7-6-7 6-7-6-7 6-7-6-6 6z" />
      <path d="M104 44h30M104 56h38M104 68h24" />
      <rect x="104" y="80" width="40" height="8" rx="2" fill={GOLD} stroke="none" />
    </>
  ),

  "/tools/admin-time-calculator": (
    <>
      <Figure x={40} y={62} arms="M0 10 l-13 12 M0 10 l22 6" />
      <rect x="98" y="28" width="52" height="80" rx="6" />
      <rect x="106" y="36" width="36" height="14" rx="3" fill={GOLD} stroke="none" />
      <path d="M112 66h.01M124 66h.01M136 66h.01M112 80h.01M124 80h.01M136 80h.01M112 94h.01M124 94h.01M136 94h.01" strokeWidth={3.5} />
    </>
  ),

  /* AI seat cost calculator — rising stacked monthly seat blocks vs one solid home base. */
  "/tools/ai-seat-cost-calculator": (
    <>
      <Figure x={38} y={62} arms="M0 10 l-13 12 M0 10 l20 -6" />
      <rect x="90" y="76" width="16" height="32" rx="3" />
      <rect x="114" y="56" width="16" height="52" rx="3" />
      <rect x="138" y="34" width="16" height="74" rx="3" fill={GOLD} stroke="none" />
      <path d="M84 114h76" />
    </>
  ),

  /* POPIA staff AI policy template — one-page policy shield with check ticks. */
  "/tools/popia-ai-policy-template": (
    <>
      <Figure x={40} y={62} arms="M0 10 l-13 12 M0 10 l20 -4" />
      <rect x="92" y="26" width="56" height="78" rx="6" />
      <path d="M104 46h32M104 60h26M104 74h20" />
      <circle cx="144" cy="92" r="14" fill={GOLD} stroke="none" />
      <path d="M138 92l4 4 8-9" stroke="#1a1a24" />
    </>
  ),

  /* Quotation template South Africa — itemised quote sheet with Excel grid and gold total bar. */
  "/tools/quotation-template-south-africa": (
    <>
      <Figure x={38} y={62} arms="M0 10 l-13 12 M0 10 l22 -6" />
      <rect x="92" y="24" width="66" height="86" rx="5" />
      <path d="M102 42h46M102 56h28M138 56h10M102 70h28M138 70h10" />
      <rect x="102" y="84" width="46" height="14" rx="3" fill={GOLD} stroke="none" />
    </>
  ),

  /* AI for small business South Africa — owner standing beside one connected hub. */
  "/guides/ai-for-small-business-south-africa": (
    <>
      <Figure x={40} y={62} arms="M0 10 l-13 12 M0 10 l22 -4" />
      <rect x="94" y="42" width="56" height="52" rx="8" />
      <circle cx="122" cy="68" r="11" fill={GOLD} stroke="none" />
      <path d="M82 54h12M82 82h12M150 54h12M150 82h12" />
    </>
  ),

  /* Free resources — a folder that is open and ready to use. */
  "/playbook": (
    <>
      <Figure x={40} y={62} arms="M0 10 l-13 12 M0 10 l20 -4" />
      <path d="M88 44h22l8 10h40v50H88z" />
      <path d="M88 44h22l8 10h-30z" fill={GOLD} stroke="none" />
      <path d="M100 74h48M100 88h34" />
    </>
  ),
  /* Client stories — an open book, the ribbon marking the story worth reading. */
  "/stories": (
    <>
      <Figure x={46} y={62} arms="M0 10 l-13 12 M0 10 l18 -4" />
      <path d="M100 56q18-8 35 0v44q-17-8-35 0zM135 56q17-8 35 0v44q-18-8-35 0z" />
      <path d="M150 53v22l5-5 5 5V52z" fill={GOLD} stroke="none" />
    </>
  ),

  /* MNE Waste — the truck, and the load it carries. */
  "/stories/mne-waste": (
    <>
      <Figure x={40} y={59} arms="M0 10 l-12 12 M0 10 l20 -4" />
      <rect x="88" y="60" width="58" height="40" rx="3" />
      <rect x="96" y="74" width="42" height="8" rx="2" fill={GOLD} stroke="none" />
      <path d="M146 72h18l10 14v14h-28zM150 76h12l6 8h-18z" />
      <circle cx="104" cy="108" r="8" />
      <circle cx="160" cy="108" r="8" />
      <path d="M82 116h100" />
    </>
  ),

  /* Demure International — the product, and the brand on it. */
  "/stories/demure-international": (
    <>
      <Figure x={50} y={62} arms="M0 10 l-13 12 M0 10 l22 -2" />
      <rect x="110" y="56" width="34" height="58" rx="6" />
      <path d="M120 56V46h14v10M127 46V36h14" />
      <rect x="116" y="74" width="22" height="18" rx="2" fill={GOLD} stroke="none" />
    </>
  ),

  /* The first Operator Intensive — a ticket, stamped sold. */
  "/stories/operators-intensive-wework-rosebank": (
    <>
      <Figure x={46} y={62} arms="M0 10 l-14 -10 M0 10 l14 -10" />
      <path d="M96 46h74v14a8 8 0 0 0 0 16v16H96V76a8 8 0 0 0 0-16z" />
      <rect x="112" y="60" width="44" height="16" rx="2" transform="rotate(-10 134 68)" fill={GOLD} stroke="none" />
    </>
  ),

  /* The workshop — at the laptop, the work moving along. */
  "/workshop": (
    <>
      <Figure x={46} y={62} arms="M0 10 l-13 12 M0 10 l30 20" />
      <rect x="96" y="52" width="58" height="38" rx="4" />
      <path d="M86 96h78" />
      <rect x="104" y="66" width="30" height="7" rx="2" fill={GOLD} stroke="none" />
    </>
  ),

  /* The free class — a screen, and the play button worth pressing. */
  "/webinar": (
    <>
      <Figure x={46} y={62} arms="M0 10 l-13 12 M0 10 l13 12" />
      <rect x="92" y="36" width="80" height="52" rx="4" />
      <path d="M132 88v14M116 102h32" />
      <path d="M124 50l18 12-18 12z" fill={GOLD} stroke="none" />
    </>
  ),
  /* Proposal automation — the document, and the line that makes it binding. */
  "/ai-proposal-automation": (
    <>
      <Figure x={44} y={62} arms="M0 10 l-13 12 M0 10 l24 -4" />
      <path d="M104 30h46l14 14v68h-60z" />
      <path d="M150 30v14h14M114 56h36M114 68h40M114 80h28" />
      <path d="M114 98h32" stroke={GOLD} strokeWidth={3.5} />
    </>
  ),

  /* Follow-up automation — the message, already on its way. */
  "/ai-follow-up-automation": (
    <>
      <Figure x={42} y={62} arms="M0 10 l-13 12 M0 10 l22 -2" />
      <rect x="96" y="50" width="60" height="42" rx="3" />
      <path d="M96 52l30 22 30-22" />
      <path d="M162 60h18M172 52l8 8-8 8" stroke={GOLD} strokeWidth={3} />
    </>
  ),

  /* Admin automation — the pile, with the top tray already handled. */
  "/ai-admin-automation": (
    <>
      <Figure x={42} y={62} arms="M0 10 l-13 12 M0 10 l26 -2" />
      <path d="M98 100h64v14H98zM98 82h64v14H98z" />
      <path d="M98 64h64v14H98z" fill={GOLD} stroke="none" />
      <path d="M130 52v-16M122 44l8-8 8 8" />
    </>
  ),

  /* Waste management — the bin, and the lid that keeps it in order. */
  "/ai-for-waste-management": (
    <>
      <Figure x={44} y={62} arms="M0 10 l-13 12 M0 10 l30 -2" />
      <path d="M108 60h48l-6 56h-36z" />
      <path d="M122 72v32M134 72v32M146 72l-2 32" />
      <rect x="102" y="48" width="60" height="10" rx="3" fill={GOLD} stroke="none" />
    </>
  ),

  /* Beauty and cosmetics — the jar, and the brand on its lid. */
  "/ai-for-beauty-and-cosmetics": (
    <>
      <Figure x={46} y={62} arms="M0 10 l-13 12 M0 10 l24 -4" />
      <rect x="106" y="72" width="50" height="40" rx="8" />
      <rect x="104" y="58" width="54" height="14" rx="4" fill={GOLD} stroke="none" />
      <path d="M118 88h26" />
    </>
  ),

  /* Financial services — source figures become a reviewed management pack. */
  "/ai-for-financial-services": (
    <>
      <Figure x={42} y={62} arms="M0 10 l-13 12 M0 10 l28 -4" />
      <rect x="102" y="34" width="62" height="78" rx="5" />
      <path d="M114 52h38M114 66h20M114 82h38M114 96h26" />
      <path d="M142 66l6 6 11-14" stroke={GOLD} strokeWidth={3.5} />
      <circle cx="92" cy="102" r="10" fill={GOLD} stroke="none" />
      <path d="M88 102h8M92 98v8" stroke={INK} />
    </>
  ),

  /* Law firms — an ordered matter file with the practitioner sign-off marked. */
  "/ai-for-law-firms": (
    <>
      <Figure x={42} y={62} arms="M0 10 l-13 12 M0 10 l28 -4" />
      <path d="M98 42h26l8 9h38v62H98z" />
      <path d="M112 68h44M112 82h36M112 96h44" />
      <circle cx="158" cy="96" r="12" fill={GOLD} stroke="none" />
      <path d="M152 96l4 4 7-9" stroke={INK} strokeWidth={2.5} />
    </>
  ),

  /* Law-firm billing — an invoice with the rand leaking out of the bottom. */
  "/guides/law-firm-billing-leakage": (
    <>
      <Figure x={42} y={62} arms="M0 10 l-13 12 M0 10 l26 -8" />
      <path d="M100 30h52l12 12v56H100z" />
      <path d="M112 50h30M112 62h40M112 74h24" />
      <path d="M100 98l10 8 10-8 10 8 10-8 10 8 14-8" />
      <circle cx="126" cy="118" r="4" fill={GOLD} stroke="none" />
      <circle cx="142" cy="126" r="3" fill={GOLD} stroke="none" />
    </>
  ),

  /* Johannesburg — here. */
  "/ai-automation-johannesburg": (
    <>
      <Figure x={44} y={62} arms="M0 10 l-13 12 M0 10 l22 -14" />
      <path d="M132 112c-18-22-26-36-26-50a26 26 0 0 1 52 0c0 14-8 28-26 50z" />
      <circle cx="132" cy="62" r="10" fill={GOLD} stroke="none" />
      <path d="M100 116h64" />
    </>
  ),

  /* The markets — the same globe, the gold on where you are. */
  "/ai-automation-uk": (
    <>
      <Figure x={42} y={62} arms="M0 10 l-13 12 M0 10 l24 -6" />
      <circle cx="136" cy="70" r="34" />
      <ellipse cx="136" cy="70" rx="14" ry="34" />
      <path d="M102 70h68M108 52h56M108 88h56" />
      <circle cx="128" cy="49" r="6" fill={GOLD} stroke="none" />
    </>
  ),
  "/ai-automation-united-states": (
    <>
      <Figure x={42} y={62} arms="M0 10 l-13 12 M0 10 l24 -6" />
      <circle cx="136" cy="70" r="34" />
      <ellipse cx="136" cy="70" rx="14" ry="34" />
      <path d="M102 70h68M108 52h56M108 88h56" />
      <circle cx="112" cy="58" r="6" fill={GOLD} stroke="none" />
    </>
  ),
  "/ai-automation-australia": (
    <>
      <Figure x={42} y={62} arms="M0 10 l-13 12 M0 10 l24 -6" />
      <circle cx="136" cy="70" r="34" />
      <ellipse cx="136" cy="70" rx="14" ry="34" />
      <path d="M102 70h68M108 52h56M108 88h56" />
      <circle cx="158" cy="90" r="6" fill={GOLD} stroke="none" />
    </>
  ),
  "/ai-automation-africa": (
    <>
      <Figure x={42} y={62} arms="M0 10 l-13 12 M0 10 l24 -6" />
      <circle cx="136" cy="70" r="34" />
      <ellipse cx="136" cy="70" rx="14" ry="34" />
      <path d="M102 70h68M108 52h56M108 88h56" />
      <circle cx="138" cy="78" r="6" fill={GOLD} stroke="none" />
    </>
  ),

  /* Proposal guide — approved sources feed one reviewed proposal. */
  "/guides/ai-business-proposals-faster": (
    <>
      <Figure x={40} y={62} arms="M0 10 l-13 12 M0 10 l24 -5" />
      <path d="M96 34h48l14 14v66H96z" />
      <path d="M144 34v14h14M108 60h38M108 74h38M108 88h26" />
      <path d="M108 102h34" stroke={GOLD} strokeWidth={3.5} />
      <circle cx="170" cy="102" r="10" fill={GOLD} stroke="none" />
      <path d="M165 102l4 4 6-8" stroke={INK} />
    </>
  ),

  /* Tool-selection guide — one useful tool chosen from the noisy stack. */
  "/guides/choose-ai-tools-small-business": (
    <>
      <Figure x={40} y={62} arms="M0 10 l-13 12 M0 10 l26 -2" />
      <rect x="96" y="40" width="26" height="26" rx="5" />
      <rect x="132" y="40" width="26" height="26" rx="5" fill={GOLD} stroke="none" />
      <rect x="96" y="76" width="26" height="26" rx="5" />
      <rect x="132" y="76" width="26" height="26" rx="5" />
      <path d="M168 52h14M175 45v14M168 89h14" />
    </>
  ),

  /* South African context — a local operating map, not an imported template. */
  "/guides/ai-challenges-south-africa": (
    <>
      <Figure x={42} y={62} arms="M0 10 l-13 12 M0 10 l23 -6" />
      <path d="M128 34l18 8 10 20-6 18-16 10-4 24-12-8-4-20-14-14 8-18z" />
      <circle cx="132" cy="72" r="7" fill={GOLD} stroke="none" />
      <path d="M162 44h18M171 35v18M158 100h22" />
    </>
  ),

  /* How we work — the month, and the day the first result lands. */
  "/guides/how-we-work-first-30-days": (
    <>
      <Figure x={42} y={62} arms="M0 10 l-13 12 M0 10 l24 -8" />
      <rect x="98" y="38" width="72" height="68" rx="4" />
      <path d="M98 54h72M112 32v12M156 32v12M110 66h8M126 66h8M158 66h8M110 80h8M142 80h8M158 80h8M110 94h8M126 94h8" />
      <rect x="140" y="62" width="12" height="10" rx="2" fill={GOLD} stroke="none" />
    </>
  ),

  /* Hire or automate — a chair for a person, a gear for a system. */
  "/guides/admin-assistant-vs-ai-automation": (
    <>
      <Figure x={40} y={62} arms="M0 10 l-13 12 M0 10 l13 12" />
      <path d="M84 70h22v26M84 70v44M106 96v18M84 96h22" />
      <g stroke={GOLD}>
        <circle cx="150" cy="84" r="11" />
        <path d="M161 84h6M157.8 91.8l4.2 4.2M150 95v6M142.2 91.8l-4.2 4.2M139 84h-6M142.2 76.2l-4.2-4.2M150 73v-6M157.8 76.2l4.2-4.2" />
      </g>
    </>
  ),

  /* Security uniform quotes — the kit list, one line already priced. */
  "/quoting-uniforms-for-a-security-company": (
    <>
      <Figure x={40} y={64} arms="M0 10 l-13 12 M0 10 l22 -4" />
      <rect x="100" y="36" width="64" height="22" rx="3" />
      <rect x="108" y="58" width="64" height="22" rx="3" />
      <rect x="116" y="80" width="64" height="22" rx="3" fill={GOLD} stroke="none" />
      <path d="M124 91h28" stroke={INK} />
    </>
  ),

  /* Senior person on leave — the desk, and the question that still has a source. */
  "/senior-dispatcher-on-leave": (
    <>
      <Figure x={42} y={62} arms="M0 10 l-13 12 M0 10 l20 -6" />
      <rect x="96" y="48" width="78" height="48" rx="6" />
      <path d="M108 64h36M108 76h24" />
      <circle cx="156" cy="70" r="8" fill={GOLD} stroke="none" />
    </>
  ),

  /* PPE quotes — a quote sheet, one line already priced, waiting for your tick. */
  "/guides/ppe-quotes-without-the-owner": (
    <>
      <Figure x={40} y={62} arms="M0 10 l-13 12 M0 10 l22 -6" />
      <rect x="96" y="36" width="68" height="84" rx="4" />
      <path d="M108 52h44M108 66h44M108 80h28" />
      <path d="M108 96h14l4 6 8-14" stroke={GOLD} />
    </>
  ),

  /* Quote Engine — the same quote sheet, the draft already on the page. */
  "/quote-engine": (
    <>
      <Figure x={38} y={62} arms="M0 10 l-12 12 M0 10 l16 -4" />
      <rect x="92" y="40" width="72" height="78" rx="4" />
      <path d="M104 56h48M104 70h48M104 84h32" />
      <rect x="104" y="96" width="28" height="10" rx="2" fill={GOLD} stroke="none" />
    </>
  ),

  /* Staff and ChatGPT — a file, and a chat window it should not enter yet. */
  "/guides/staff-chatgpt-client-files-popia": (
    <>
      <Figure x={36} y={62} arms="M0 10 l-12 12 M0 10 l20 -2" />
      <rect x="88" y="46" width="36" height="48" rx="3" />
      <path d="M96 58h20M96 68h20M96 78h12" />
      <rect x="136" y="58" width="40" height="28" rx="6" stroke={GOLD} />
      <path d="M146 72h20" />
    </>
  ),

  /* Company Brain — a person asking, the answer pointing back at the file. */
  "/company-brain": (
    <>
      <Figure x={40} y={62} arms="M0 10 l-13 12 M0 10 l18 -10" />
      <circle cx="118" cy="58" r="22" />
      <path d="M108 58h20M118 48v20" />
      <rect x="148" y="70" width="28" height="36" rx="3" stroke={GOLD} />
      <path d="M154 82h16M154 92h10" />
    </>
  ),

  /* New-hire training — you, and a new person with the notes in front of them. */
  "/guides/stop-training-every-new-hire": (
    <>
      <Figure x={36} y={62} arms="M0 10 l-12 12 M0 10 l16 -6" />
      <Figure x={92} y={70} arms="M0 10 l-10 10 M0 10 l12 -4" />
      <rect x="132" y="48" width="40" height="52" rx="3" />
      <path d="M140 62h24M140 74h24" />
      <path d="M140 86h16" stroke={GOLD} />
    </>
  ),

  /* New Hire Trainer — the new person, the notes, you no longer in the chair. */
  "/new-hire-trainer": (
    <>
      <Figure x={48} y={62} arms="M0 10 l-13 12 M0 10 l14 -8" />
      <rect x="100" y="42" width="64" height="72" rx="4" />
      <path d="M112 58h40M112 72h40M112 86h24" />
      <circle cx="124" cy="100" r="4" fill={GOLD} stroke="none" />
    </>
  ),

  /* Data and security — the lock, and the key only you hold. */
  "/data-and-security": (
    <>
      <Figure x={44} y={62} arms="M0 10 l-13 12 M0 10 l24 -2" />
      <rect x="104" y="64" width="52" height="46" rx="6" />
      <path d="M114 64V50a16 16 0 0 1 32 0v14" />
      <path d="M130 80a5 5 0 1 1 0 10v8" stroke={GOLD} strokeWidth={3.5} />
    </>
  ),

  /* Staff pasting client files into ChatGPT — file shielded from public chat. */
  "/guides/can-staff-paste-client-files-into-chatgpt": (
    <>
      <Figure x={38} y={62} arms="M0 10 l-12 12 M0 10 l22 -4" />
      <rect x="92" y="34" width="48" height="62" rx="4" />
      <path d="M102 50h28M102 62h22M102 74h26" />
      <path d="M150 48c12 0 22 6 22 18 0 14-10 24-22 30-12-6-22-16-22-30 0-12 10-18 22-18z" fill={GOLD} stroke="none" />
      <path d="M144 68l5 5 10-11" stroke={INK} strokeWidth={2.5} />
    </>
  ),

  /* Private AI and POPIA — client record kept inside your own lockable perimeter. */
  "/guides/private-ai-popia": (
    <>
      <Figure x={38} y={62} arms="M0 10 l-12 12 M0 10 l20 -6" />
      <path d="M90 66l42-32 42 32M98 60v50h68V60" />
      <rect x="120" y="76" width="24" height="22" rx="4" fill={GOLD} stroke="none" />
      <path d="M126 76v-7a6 6 0 0 1 12 0v7" />
    </>
  ),

  /* Cheaper AI without sending client files — lock inside your building with lower ongoing bill. */
  "/guides/cheaper-ai-without-sending-client-files": (
    <>
      <Figure x={38} y={62} arms="M0 10 l-12 12 M0 10 l22 -4" />
      <path d="M88 64l42-32 42 32M96 58v52h68V58" />
      <rect x="114" y="72" width="32" height="26" rx="4" fill={GOLD} stroke="none" />
      <path d="M122 85l5 5 11-11" stroke={INK} strokeWidth={2.5} />
    </>
  ),

  /* Buyer FAQ — stacked questions with clear gold check answers. */
  "/faq": (
    <>
      <Figure x={42} y={62} arms="M0 10 l-13 12 M0 10 l20 -10" />
      <rect x="96" y="34" width="68" height="26" rx="6" />
      <path d="M108 47h30" />
      <circle cx="150" cy="47" r="5" fill={GOLD} stroke="none" />
      <rect x="96" y="70" width="68" height="26" rx="6" />
      <path d="M108 83h26" />
      <circle cx="150" cy="83" r="5" fill={GOLD} stroke="none" />
    </>
  ),

  /* Shop — a tee on a hanger, gold mark on the chest. */
  "/shop": (
    <>
      <Figure x={40} y={62} arms="M0 10 l-12 12 M0 10 l18 -6" />
      <path d="M108 46h54M120 46v8M150 46v8" />
      <path d="M112 54h16l10 14v58h-36V68zM158 54h16l-10 14v58h-16V68z" />
      <path d="M122 68h36v58H122z" />
      <circle cx="140" cy="92" r="6" fill={GOLD} stroke="none" />
    </>
  ),

  /* Free AI toolkit: open toolbox with three ready templates rising out. */
  "/toolkit": (
    <>
      <Figure x={38} y={62} arms="M0 10 l-12 12 M0 10 l20 -6" />
      <rect x="94" y="68" width="74" height="44" rx="6" />
      <path d="M116 68v-10h30v10M94 84h74" />
      <rect x="104" y="42" width="22" height="26" rx="3" fill={GOLD} stroke="none" />
      <rect x="132" y="46" width="24" height="22" rx="3" />
    </>
  ),

  /* AI Implementation Guide: seven-step route compass from step one to tick. */
  "/ai-implementation-guide": (
    <>
      <Figure x={38} y={62} arms="M0 10 l-12 12 M0 10 l20 -8" />
      <rect x="94" y="34" width="70" height="82" rx="6" />
      <circle cx="110" cy="54" r="5" fill={GOLD} stroke="none" />
      <path d="M122 54h30M110 59v16" />
      <circle cx="110" cy="80" r="5" />
      <path d="M122 80h26M110 85v14" />
      <path d="M106 102l5 5 10-10" stroke={GOLD} strokeWidth={2.5} />
    </>
  ),

  /* Business Brain builder: structured context card feeding a central spark. */
  "/brain": (
    <>
      <Figure x={38} y={62} arms="M0 10 l-12 12 M0 10 l18 -8" />
      <circle cx="132" cy="68" r="28" />
      <circle cx="132" cy="68" r="9" fill={GOLD} stroke="none" />
      <path d="M132 40v12M132 84v12M104 68h12M148 68h12" />
    </>
  ),
};

const DEFAULT_SCENE: ReactElement = (
  <>
    <Figure x={42} y={62} arms="M0 10 l-13 12 M0 10 l22 -6" />
    <rect x="96" y="34" width="66" height="76" rx="6" />
    <path d="M108 54h42M108 68h34M108 82h42" />
    <circle cx="152" cy="96" r="9" fill={GOLD} stroke="none" />
  </>
);

export function PageScene({ path, className }: { path: string; className?: string }) {
  const scene = PAGE_SCENES[path] ?? DEFAULT_SCENE;
  return <Scene className={className}>{scene}</Scene>;
}
