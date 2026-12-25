import { analyticsEvent } from "./searchAnalytics";
/**
 * Funnel event tracking, so we can see drop-off per stage.
 *
 * Deliberately provider-agnostic and dependency-free. Events are pushed to
 * window.dataLayer (works with GTM / GA4 if you add the snippet later) and
 * mirrored to the console in dev. No third-party script is loaded here, so
 * nothing is sent anywhere until you choose a provider.
 *
 * [TO COME: analytics provider decision, e.g. GA4, Plausible, Umami]
 */

type FunnelStep =
  /** The homepage-to-application path. All carry variant and placement: src/lib/applyFunnel.ts. */
  | "home_view"
  | "apply_click"
  /** /corporate-ai-training: the page, the ROI model, the proposal request. */
  | "corporate_view"
  /** /private-ai: the long-form Command Core sales page. */
  | "private_ai_view"
  /** /shop merch: the grid, and a product page. */
  | "shop_view"
  | "shop_product_view"
  /** /faq buyer questions hub. */
  | "faq_view"
  /** /ai-for-events: the Fumba page, the recap video, the click to Fumba. */
  | "events_view"
  | "event_recap_play"
  | "events_fumba_click"
  | "corporate_roi_used"
  | "corporate_enquiry_submit"
  | "corporate_enquiry_failed"
  | "class_view"
  | "class_optin"
  | "webinar_view"
  | "webinar_register"
  /** The JCCI funnel: the seat chosen, and each thank-you page reached. */
  | "webinar_seat_chosen"
  | "webinar_thanks_view"
  | "webinar_vip_view"
  /** A VIP seat claimed by hand, because the Whop plan is not live yet. */
  | "webinar_vip_manual"
  | "webinar_calendar_add"
  | "webinar_brain_claim"
  /** The parallel funnel: a lead magnet opt-in. */
  | "magnet_view"
  | "magnet_signup"
  /** /toolkit: the JCCI members' kit. Gate seen, unlocked, used. */
  | "toolkit_gate_view"
  | "toolkit_unlock"
  | "toolkit_view"
  | "toolkit_download"
  | "toolkit_whatsapp"
  | "toolkit_apply"
  /** Referral loop: a registrant sharing their invite link. */
  | "referral_share"
  | "workshop_view"
  | "checkout_view"
  | "checkout_submit"
  | "checkout_paid"
  | "upsell_view"
  | "upsell_paid"
  | "upsell_accept"
  | "upsell_decline"
  | "downsell_view"
  | "downsell_accept"
  | "downsell_paid"
  | "downsell_decline"
  | "build_view"
  | "build_apply"
  /** The request reached us as an email but never made it into the database. */
  | "build_apply_save_failed"
  | "build_decline"
  | "thankyou_view"
  | "call_view"
  | "call_apply"
  /** The form was sent and neither the database nor the email took it. */
  | "call_apply_failed"
  /** /call confirmation: the visitor opened WhatsApp or Messages to talk now. */
  | "call_whatsapp"
  | "call_imessage"
  | "call_linkedin"
  /** The site-wide AI implementation guide offer: shown, claimed, dismissed. */
  | "guide_offer_view"
  | "guide_offer_claim"
  | "guide_offer_dismiss"
  | "call_booked"
  /** The contact page: form view, accepted submission, and a save that failed. */
  | "contact_view"
  | "contact_submit"
  | "contact_save_failed"
  /** The Business Brain builder: open, started, finished, and each export. */
  | "brain_view"
  | "brain_start"
  | "brain_complete"
  | "brain_copy"
  | "brain_download"
  | "brain_email_requested";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function track(step: FunnelStep, payload: Record<string, unknown> = {}): void {
  const event = { event: `gc_${step}`, ...payload, ts: new Date().toISOString() };
  if (typeof window !== "undefined") {
    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push(event);
    analyticsEvent(step, payload);
    if (import.meta.env.DEV) console.debug("[funnel]", event);
  }
}
