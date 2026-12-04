/**
 * Copy and links for the business path: the homepage band, the claim
 * search and the buttons that lead to `/for-business`.
 *
 * The site name is not written here; components read it from `data/brand.ts`.
 */

/** What a business is asking about on the pricing enquiry form. */
export type EnquiryInterest = 'directory-listing' | 'ad-slot' | 'sponsorship' | 'unsure';

export const forBusiness = {
  path: '/for-business',
  claimHref: '/for-business#claim',
  pricingHref: '/for-business#offers',

  /** Button and link labels. The same words everywhere they appear. */
  cta: {
    list: 'List your business',
    claim: 'Claim your listing',
    pricing: 'See pricing',
    add: 'Add your business',
  },

  /** Shown wherever a claim can be started. No turnaround time is promised. */
  claimReview: 'We review each claim and email you when it is confirmed.',

  /** The claim search field. */
  search: {
    label: 'Find your business',
    placeholder: 'Start typing your business name',
    hint: 'Type two or more letters. Claiming a listing is free.',
    /** Lead-in before the "Add your business" link. */
    add: 'Not in the directory yet?',
    /** Result link suffix, after the business name and category. */
    claimAction: 'Claim',
    none: 'No listing matches that name yet. You can add your business below.',
  },

  /** The band on the homepage (and, later, on top guide pages). */
  band: {
    eyebrow: 'For Hilton Head businesses',
    heading: 'Is your business already in our local directory?',
    benefit:
      'Claim your listing for free to keep your hours, phone number and website correct, and to see how many visitors call you or click through to your site each month.',
  },
} as const;

/** "158 local businesses in 16 categories are listed today." */
export function directoryCountLine(businesses: number, categories: number): string {
  return `${businesses} local businesses in ${categories} categories are listed today.`;
}

/** What the search says after each keystroke, for sighted and screen-reader users alike. */
export function claimSearchStatus(total: number, shown: number): string {
  if (total === 0) return forBusiness.search.none;
  if (total === 1) return '1 listing matches. Choose it to claim it.';
  if (total > shown) {
    return `${total} listings match. Showing the first ${shown}; keep typing to narrow them down.`;
  }
  return `${total} listings match. Choose yours to claim it.`;
}
