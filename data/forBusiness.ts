import { brand } from '@/data/brand';
import type { FaqItem } from '@/data/faq';

/**
 * Copy and links for the business path: the `/for-business` hub, the
 * homepage band, the claim search, the pricing enquiry form, and the
 * buttons that lead to them.
 *
 * Nothing here states a figure of its own. Directory counts come from
 * `getDirectoryCounts()`; the paid options and their prices come from
 * `getOffers()` in `data/forBusinessOffers.ts`.
 *
 * Browser components import this module, so keep it free of large data
 * imports.
 */

/** What a business is asking about on the pricing enquiry form. */
export type EnquiryInterest = 'directory-listing' | 'ad-slot' | 'sponsorship' | 'unsure';

/** The interest choices on the enquiry form, in display order. */
export const enquiryInterests: ReadonlyArray<{ value: EnquiryInterest; label: string }> = [
  { value: 'directory-listing', label: 'Directory placement' },
  { value: 'ad-slot', label: 'An ad slot on a page' },
  { value: 'sponsorship', label: 'A sponsorship' },
  { value: 'unsure', label: 'Not sure yet' },
];

/** Shown wherever a claim can be started. No turnaround time is promised. */
const claimReview = 'We review each claim and email you when it is confirmed.';

export const forBusiness = {
  path: '/for-business',
  claimHref: '/for-business#claim',
  pricingHref: '/for-business#offers',

  meta: {
    title: 'List Your Hilton Head Business',
    description: `Claim your free ${brand.name} directory listing, see the calls and clicks we send you, and compare paid placement, ad slots and sponsorships.`,
  },

  /** Button and link labels. The same words everywhere they appear. */
  cta: {
    list: 'List your business',
    claim: 'Claim your listing',
    pricing: 'See pricing',
    add: 'Add your business',
  },

  claimReview,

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

  /** `/for-business` hero. */
  hero: {
    eyebrow: 'For Hilton Head businesses',
    heading: 'List your Hilton Head business',
    lede: 'Find your business in our local directory and claim it for free. If it is not there yet, add it.',
  },

  /** Proof strip under the hero: the two directory counts and this sentence, nothing else. */
  proof: {
    businessesLabel: 'local businesses listed',
    categoriesLabel: 'directory categories',
    tracked:
      'Phone taps, website clicks and enquiries are counted for every listing, and each owner sees their own numbers.',
  },

  /** How claiming works, in order. */
  stepsHeading: 'How claiming works',
  steps: [
    {
      title: 'Find your listing',
      body: 'Search for your business by name. If it is in the directory, open its claim page. If it is not, add it.',
    },
    {
      title: 'Tell us it is yours',
      body: `Fill in the short claim form. ${claimReview}`,
    },
    {
      title: 'See what the site sends you',
      body: 'Sign in to the business portal to correct your details and to see monthly counts of calls, website clicks and enquiries from your listing.',
    },
  ],

  /** Paid options section. Names and prices come from `getOffers()`. */
  offers: {
    heading: 'Paid options',
    intro:
      'Claiming a listing is free and stays free. These are the paid ways to reach more visitors. Each page lists what is included and the current prices.',
    action: 'See what is included',
  },

  /** Pricing enquiry section, on the hub and on each offer page. */
  enquiry: {
    heading: 'Ask about pricing',
    intro:
      'Tell us about your business and which option you are weighing. We reply by email with what fits and what it costs.',
    interestLegend: 'What would you like prices for?',
    hint: 'Claiming a listing and seeing its stats are free. Choose the paid option you want prices for, or tell us you are not sure yet.',
    submit: 'Send enquiry',
    note: 'We read every enquiry and reply by email. No mailing list, no automatic sign-up.',
    successHeading: "Got it. We'll be in touch.",
    successBody: 'We read every enquiry and reply by email. Our answer will go to',
  },

  faqHeading: 'Questions from business owners',
  faq: [
    {
      question: 'Is it free to claim my listing?',
      answer:
        'Yes. Claiming your listing and seeing its monthly stats are free. Paid placement, ad slots and sponsorships are separate and optional.',
    },
    {
      question: 'How is a claim confirmed?',
      answer: `${claimReview} Until then the listing stays as it is.`,
    },
    {
      question: 'What do the listing stats show?',
      answer:
        'For each listing you own, the business portal shows how many visitors tapped your phone number, clicked through to your website or sent an enquiry from your listing, month by month.',
    },
    {
      question: 'What does paid placement add?',
      answer:
        'Paid options put your business in front of more visitors: a higher position on your category page, a sponsored slot on a single page, or a sponsorship across the site. Current prices are on each option’s page.',
    },
    {
      question: 'My business is not in the directory. Can I add it?',
      answer:
        'Yes. Choose "Add your business" and send us the details. We review each application before a listing goes live.',
    },
  ] satisfies FaqItem[],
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
