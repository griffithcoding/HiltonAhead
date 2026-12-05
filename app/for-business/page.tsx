import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/sections/Footer';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import PhotoHero from '@/components/glass/PhotoHero';
import BusinessEnquirySection from '@/components/business/BusinessEnquirySection';
import ClaimListingSearch from '@/components/business/ClaimListingSearch';
import { getClaimListings, getDirectoryCounts } from '@/app/lib/claimListings';
import {
  generatePageMetadata,
  getBreadcrumbSchema,
  getFaqSchema,
} from '@/app/lib/metadata';
import { forBusiness } from '@/data/forBusiness';
import { getOffers } from '@/data/forBusinessOffers';
import { photos } from '@/data/photos';

export const metadata: Metadata = generatePageMetadata({
  ...forBusiness.meta,
  path: forBusiness.path,
});

const BREADCRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'For Businesses', path: forBusiness.path },
];

/**
 * `/for-business` — where a business owner starts: claim a listing for
 * free, see how claiming works, compare the paid options, ask about pricing.
 */
export default function ForBusinessPage() {
  const { businesses, categories } = getDirectoryCounts();
  const offers = getOffers();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getBreadcrumbSchema(BREADCRUMBS)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getFaqSchema(forBusiness.faq)) }}
      />

      <PhotoHero photo={photos.harborBoats} size="tall" labelledBy="for-business-title">
        <p className="eyebrow">{forBusiness.hero.eyebrow}</p>
        <h1
          id="for-business-title"
          className="display mt-4 text-balance text-[38px] leading-[1] tracking-[-0.03em] sm:text-[48px] md:text-[60px]"
        >
          {forBusiness.hero.heading}
        </h1>
        <p className="on-photo-soft mt-5 max-w-[560px] text-[16px] leading-[1.7] md:text-[18px]">
          {forBusiness.hero.lede}
        </p>

        {/* A solid card on the tinted panel: the search is drawn for a light surface. */}
        <div id="claim" className="on-solid mt-8 scroll-mt-6 rounded-2xl bg-sand-soft p-5 sm:p-6">
          <ClaimListingSearch listings={getClaimListings()} location="hub_hero" />
          <p className="mt-5 text-[13px] leading-snug text-ink-soft">{forBusiness.claimReview}</p>
        </div>
      </PhotoHero>

      <div className="mx-auto max-w-[1280px] px-5 pb-24 md:pb-32">
        <Breadcrumbs items={BREADCRUMBS} className="mt-10" />

        {/* Proof strip: the two directory counts and one statement of fact. */}
        <section
          data-proof-strip
          aria-label="The directory today"
          className="mt-10 grid grid-cols-1 gap-6 border-y border-ink/15 py-8 md:grid-cols-[auto_auto_1fr] md:items-center md:gap-12"
        >
          <p className="flex items-baseline gap-3">
            <span className="display text-[44px] leading-none md:text-[56px]">{businesses}</span>
            <span className="eyebrow">{forBusiness.proof.businessesLabel}</span>
          </p>
          <p className="flex items-baseline gap-3">
            <span className="display text-[44px] leading-none md:text-[56px]">{categories}</span>
            <span className="eyebrow">{forBusiness.proof.categoriesLabel}</span>
          </p>
          <p className="max-w-[520px] text-[15px] leading-[1.7] text-ink-soft">
            {forBusiness.proof.tracked}
          </p>
        </section>

        <section aria-labelledby="claim-steps-title" className="mt-24 md:mt-32">
          <h2
            id="claim-steps-title"
            className="display text-balance text-[30px] leading-[1.05] md:text-[42px]"
          >
            {forBusiness.stepsHeading}
          </h2>
          <ol className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {forBusiness.steps.map((step, index) => (
              <li key={step.title} className="glass-card p-6 sm:p-7">
                <span aria-hidden="true" className="section-number text-[28px]">
                  {index + 1}
                </span>
                <h3 className="display mt-4 text-[22px] leading-[1.2]">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-ink-soft">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section
          id="offers"
          aria-labelledby="offers-title"
          className="glass-wash mt-24 scroll-mt-8 md:mt-32"
        >
          <h2
            id="offers-title"
            className="display text-balance text-[30px] leading-[1.05] md:text-[42px]"
          >
            {forBusiness.offers.heading}
          </h2>
          <p className="mt-5 max-w-[640px] text-[15px] leading-[1.7] text-ink-soft">
            {forBusiness.offers.intro}
          </p>
          <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {offers.map((offer) => (
              <li key={offer.key}>
                <Link
                  href={offer.href}
                  className="glass-card group flex h-full flex-col p-6 transition hover:-translate-y-0.5 hover:border-ocean-deep sm:p-7"
                >
                  <h3 className="display text-[24px] leading-[1.15]">{offer.name}</h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-ink-soft">{offer.summary}</p>
                  <p className="mt-6 text-[20px] font-semibold text-ink">{offer.fromPrice}</p>
                  <span className="mt-auto pt-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-ocean-deep">
                    {forBusiness.offers.action}{' '}
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <BusinessEnquirySection source="for-business" />

        <section aria-labelledby="business-faq-title" className="mt-24 md:mt-32">
          <h2
            id="business-faq-title"
            className="display text-balance text-[30px] leading-[1.05] md:text-[42px]"
          >
            {forBusiness.faqHeading}
          </h2>
          <div className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
            {forBusiness.faq.map((item) => (
              <details
                key={item.question}
                className="group py-6 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6">
                  <span className="display text-[19px] leading-[1.25] md:text-[22px]">
                    {item.question}
                  </span>
                  <span aria-hidden="true" className="relative h-[14px] w-[14px] shrink-0">
                    <span className="absolute left-0 top-[6px] h-[1px] w-full bg-ink" />
                    <span className="absolute left-[6px] top-0 h-full w-[1px] bg-ink transition-transform group-open:rotate-90 group-open:opacity-0" />
                  </span>
                </summary>
                <p className="faq-answer mt-5 max-w-[680px] text-[15px] leading-[1.75] text-ink-soft">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}
