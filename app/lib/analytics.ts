/**
 * Client-side analytics event helpers.
 *
 * gtag.js is loaded in app/layout.tsx; these wrappers fire conversion events
 * only when window.gtag is present (i.e. browser, post-hydration). All calls
 * are fire-and-forget — they never throw and never block the UI.
 *
 * Uses GA4 recommended event names so reports auto-populate without manual
 * key-event configuration:
 *
 *   - generate_lead   (contact, business inquiry, claim and application forms)
 *   - sign_up         (newsletter subscription)
 *   - purchase        (Stripe checkout success)
 *
 * Custom events, which need marking as key events by hand in GA:
 *
 *   - directory_phone_click / directory_website_click  (taps on a listing)
 *   - contact_email_click / contact_phone_click        (taps on our own details)
 *
 * Recommended events have built-in semantic meaning in GA4 — they appear in
 * the Lead Generation, Engagement, and Monetization reports respectively.
 * To also count them as conversions in the Key Events report, mark them in
 * Admin → Key events after they've fired at least once.
 */

type GtagFn = (
  command: 'event',
  eventName: string,
  params?: Record<string, unknown>,
) => void;

declare global {
  interface Window {
    gtag?: GtagFn;
    dataLayer?: unknown[];
  }
}

function track(eventName: string, params?: Record<string, unknown>): void {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag !== 'function') return;
  try {
    window.gtag('event', eventName, params);
  } catch {
    // analytics failures must never surface to the user
  }
}

export type TrackedLeadType =
  | 'itinerary'
  | 'business_inquiry'
  | 'business_claim'
  | 'business_application'
  | 'contact'
  | 'relocation'
  | 'owner'
  | 'wedding';

export function trackLead(source: string, leadType: TrackedLeadType): void {
  track('generate_lead', {
    event_category: 'engagement',
    value: 1.0,
    lead_source: source,
    lead_type: leadType,
  });
}

/** Steps a business owner takes before any form: button clicks and the claim search. */
export type BusinessPathEvent =
  | 'business_cta_click'
  | 'claim_search_used'
  | 'claim_search_match_selected'
  | 'claim_search_add_business';

/**
 * Report a step on the business path, with the page it happened on.
 * Callers pass ids and locations only. What a visitor types into the claim
 * search is never passed here.
 */
export function trackBusinessPath(
  event: BusinessPathEvent,
  params: Record<string, string | number> = {},
): void {
  if (typeof window === 'undefined') return;
  track(event, { ...params, page_path: window.location.pathname });
}

/**
 * A visitor tapped a listed business's phone number or website link.
 * The same tap is also stored per business by trackDirectoryEvent; this copy
 * lets GA show which pages and traffic sources the taps come from.
 */
export function trackDirectoryClick(
  kind: 'phone' | 'website',
  businessId: string,
  industrySlug: string,
): void {
  if (typeof window === 'undefined') return;
  track(kind === 'phone' ? 'directory_phone_click' : 'directory_website_click', {
    business_id: businessId,
    industry: industrySlug,
    page_path: window.location.pathname,
  });
}

/**
 * A visitor tapped Hilton Ahead's own email address or phone number.
 * `location` says where the link sits, e.g. "contact_page" or "footer".
 */
export function trackContactClick(method: 'email' | 'phone', location: string): void {
  if (typeof window === 'undefined') return;
  track(method === 'email' ? 'contact_email_click' : 'contact_phone_click', {
    link_location: location,
    page_path: window.location.pathname,
  });
}

export function trackNewsletterSignup(source: string): void {
  track('sign_up', {
    event_category: 'engagement',
    value: 1.0,
    method: 'newsletter',
    signup_source: source,
  });
}

export function trackPurchase(opts: {
  value: number;
  currency: string;
  transactionId: string;
  tier?: string;
}): void {
  track('purchase', {
    value: opts.value,
    currency: opts.currency,
    transaction_id: opts.transactionId,
    items: opts.tier
      ? [{ item_id: opts.tier, item_name: opts.tier, quantity: 1, price: opts.value }]
      : undefined,
  });
}
