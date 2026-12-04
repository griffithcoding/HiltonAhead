import { forBusiness, type EnquiryInterest } from '@/data/forBusiness';
import GlassPanel from '@/components/glass/GlassPanel';
import BusinessInquiryForm from '@/components/local/BusinessInquiryForm';

/**
 * "Ask about pricing": the enquiry form on light glass. Used on the
 * `/for-business` hub and on each offer page.
 *
 * `interest` pre-selects the option an offer page is about. `source` names
 * the page and is reported with the lead, so enquiries can be traced to the
 * page that produced them.
 */
export default function BusinessEnquirySection({
  interest,
  source,
}: {
  interest?: EnquiryInterest;
  source: string;
}) {
  return (
    <section
      id="pricing-enquiry"
      aria-labelledby="pricing-enquiry-title"
      className="glass-wash mt-24 scroll-mt-8 md:mt-32"
    >
      <GlassPanel className="grid grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14 lg:p-12">
        <div>
          <h2
            id="pricing-enquiry-title"
            className="display text-balance text-[30px] leading-[1.05] md:text-[42px]"
          >
            {forBusiness.enquiry.heading}
          </h2>
          <p className="mt-5 max-w-[440px] text-[15px] leading-[1.7] text-ink-soft">
            {forBusiness.enquiry.intro}
          </p>
        </div>
        <BusinessInquiryForm preselectedInterest={interest} source={source} />
      </GlassPanel>
    </section>
  );
}
