import Link from 'next/link';
import { getClaimListings, getDirectoryCounts } from '@/app/lib/claimListings';
import { directoryCountLine, forBusiness } from '@/data/forBusiness';
import GlassPanel from '@/components/glass/GlassPanel';
import BusinessCtaLink from '@/components/business/BusinessCtaLink';
import ClaimListingSearch from '@/components/business/ClaimListingSearch';

/**
 * "For Hilton Head businesses" — the one place on a traveler page that
 * speaks to business owners.
 *
 * `full` carries the claim search (and the list of directory names it
 * searches). `compact` is a heading and one button, with no list sent to
 * the page; it is meant for guide pages.
 */
export default function BusinessBand({ variant = 'full' }: { variant?: 'full' | 'compact' }) {
  const { businesses, categories } = getDirectoryCounts();

  return (
    <section
      id="for-business-band"
      aria-labelledby="for-business-band-title"
      className="glass-wash mt-28 md:mt-36"
    >
      <GlassPanel className="grid grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14 lg:p-12">
        <div>
          <p className="eyebrow">{forBusiness.band.eyebrow}</p>
          <h2
            id="for-business-band-title"
            className="display mt-4 text-balance text-[30px] leading-[1.05] md:text-[42px]"
          >
            {forBusiness.band.heading}
          </h2>
          <p className="mt-5 text-[15px] font-semibold text-ink">
            {directoryCountLine(businesses, categories)}
          </p>
          <p className="mt-3 max-w-[520px] text-[15px] leading-[1.7] text-ink-soft">
            {forBusiness.band.benefit}
          </p>
          {variant === 'full' && (
            <Link
              href={forBusiness.pricingHref}
              className="link-underline mt-6 text-[12px] font-medium uppercase tracking-[0.18em]"
            >
              {forBusiness.cta.pricing}
            </Link>
          )}
        </div>

        <div>
          {variant === 'full' ? (
            <>
              <ClaimListingSearch listings={getClaimListings()} location="business_band" />
              <p className="mt-5 text-[13px] leading-snug text-ink-soft">
                {forBusiness.claimReview}
              </p>
            </>
          ) : (
            <BusinessCtaLink href={forBusiness.claimHref} location="business_band">
              {forBusiness.cta.claim}
            </BusinessCtaLink>
          )}
        </div>
      </GlassPanel>
    </section>
  );
}
