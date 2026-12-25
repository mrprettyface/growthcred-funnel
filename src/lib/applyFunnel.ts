import { track } from "./analytics";

/**
 * The path from the homepage to a sent application, as four events:
 *
 *   home_view         { variant }
 *   apply_click       { variant, placement }
 *   call_view         { variant, placement }
 *   call_apply        { variant, placement, ... }   or call_apply_failed
 *
 * Every step carries the same two keys, so a hero split test is a comparison of
 * call_apply by `variant`, not of clicks or bounce rate. To run a test, give
 * the second hero its own HOME_VARIANT value. Booked calls are not visible to
 * the site: they are counted by hand until a scheduler is switched on.
 *
 * Remembered for the visit only. Slugs, never anything the visitor typed.
 */
export const HOME_VARIANT = "audit-pipeline-v1";

/** Where on the site the apply button was. */
export type Placement = "header" | "hero" | "offer" | "close";

export type ApplyEntry = {
  /** The homepage version they saw, or "none" if they never saw it. */
  variant: string;
  /** The button they used, or "direct" for any other way in. */
  placement: string;
};

const KEY = "gc_apply_entry";
/** Holds the entry for this page load when the browser refuses storage. */
let memory: ApplyEntry = { variant: "none", placement: "direct" };

export function applyEntry(): ApplyEntry {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (raw) return { ...memory, ...(JSON.parse(raw) as Partial<ApplyEntry>) };
  } catch {
    /* private mode or bad JSON: memory is enough */
  }
  return memory;
}

function remember(change: Partial<ApplyEntry>): ApplyEntry {
  memory = { ...applyEntry(), ...change };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(memory));
  } catch {
    /* memory is enough */
  }
  return memory;
}

export function trackHomeView() {
  track("home_view", { variant: remember({ variant: HOME_VARIANT }).variant });
}

export function trackApplyClick(placement: Placement) {
  track("apply_click", { ...remember({ placement }) });
}
