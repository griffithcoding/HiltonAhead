import type { EnquiryInterest } from '@/data/forBusiness';
import { sponsorshipTiers } from '@/data/partners';
import { AD_TIERS, B2B_TIERS, type Tier } from '@/data/pricing';

/**
 * The three paid options shown on `/for-business`, each with its lowest
 * current price.
 *
 * Kept apart from `data/forBusiness.ts` on purpose: that module is imported
 * by browser components (the claim search, the enquiry form), and this one
 * pulls in the full pricing tables, which only the server needs.
 */

export type BusinessOffer = {
  key: Exclude<EnquiryInterest, 'unsure'>;
  name: string;
  summary: string;
  /** "From $600/yr": the lowest price among the option's tiers. */
  fromPrice: string;
  href: string;
};

function cheapest(tiers: Tier[]): Tier {
  return [...tiers].sort(
    (a, b) => (a.priceUsd ?? Infinity) - (b.priceUsd ?? Infinity),
  )[0];
}

/**
 * The paid options, in display order. Each "from" price is read from the
 * pricing data, so it follows a price change without an edit here.
 */
export function getOffers(): ReadonlyArray<BusinessOffer> {
  const sponsorship = [...sponsorshipTiers].sort((a, b) => a.price - b.price)[0];
  const sponsorshipCadence = sponsorship.cadence === 'event' ? ' one-time' : '/yr';

  return [
    {
      key: 'directory-listing',
      name: 'Directory placement',
      summary:
        'A paid place in the local directory, up to the top of your category page with editorial inclusion.',
      fromPrice: `From ${cheapest(B2B_TIERS).priceDisplay}`,
      href: '/local/get-featured',
    },
    {
      key: 'ad-slot',
      name: 'Ad slots',
      summary:
        'A sponsored card or display slot on one page: a directory category, a story or a topical guide.',
      fromPrice: `From ${cheapest(AD_TIERS).priceDisplay}`,
      href: '/advertise',
    },
    {
      key: 'sponsorship',
      name: 'Sponsorships',
      summary:
        'Partner packages with a capped number of slots per tier, including one built around RBC Heritage week.',
      fromPrice: `From $${sponsorship.price.toLocaleString('en-US')}${sponsorshipCadence}`,
      href: '/sponsorships',
    },
  ];
}
