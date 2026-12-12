import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/sections/Header';
import Footer from '@/components/sections/Footer';
import CalendlyButton from '@/components/CalendlyButton';
import { tripPlanningEnabled } from '@/data/features';
import ContactForm from '@/components/contact/ContactForm';
import TrackedContactLink from '@/components/ui/TrackedContactLink';
import { brand } from '@/data/brand';
import { founder } from '@/data/founder';
import { photos } from '@/data/photos';
import { SectionHead } from '@/components/ui/Ornament';
import RelatedLinks from '@/components/ui/RelatedLinks';
import {
  generatePageMetadata,
  getBreadcrumbSchema,
} from '@/app/lib/metadata';

export const metadata: Metadata = generatePageMetadata({
  title: 'Contact Hilton Ahead: Hilton Head Island Travel Guide',
  description:
    'Get in touch with Hilton Ahead, the independent travel guide based on Hilton Head Island, SC. Send a question or a tip; we respond within one business day.',
  path: '/contact',
  keywords: [
    'contact Hilton Ahead',
    'Hilton Head travel guide contact',
    'Hilton Head local travel tips',
    'Hilton Head travel questions',
  ],
});

export default function ContactPage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <div className="mx-auto max-w-[1280px] px-5">
        <Header />

        <section className="mt-16 md:mt-20">
          <SectionHead
            as="h1"
            number="№ 01"
            eyebrow="Contact"
            plain="Get in touch with"
            italic={`${brand.name}.`}
          />
        </section>

        <div className="mt-14 grid grid-cols-1 gap-14 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-20">
          <div>
            <p className="dropcap max-w-[560px] text-[17px] leading-[1.7] text-ink-soft md:text-[18px]">
              A question about the island, a correction, or a local business
              you think belongs in the directory: write it here and it goes
              straight to {founder.name}, who lives on Hilton Head and
              writes the guide.
            </p>

            <div className="mt-10 max-w-[560px]">
              <ContactForm />
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              {tripPlanningEnabled && (
              <Link
                href={brand.cta.bookingPagePath}
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-cream transition hover:bg-sunset"
              >
                {brand.cta.label}
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
              )}
              {tripPlanningEnabled && (
              <CalendlyButton
                url={brand.scheduling.calendly.url}
                variant="outline"
              >
                Book a call
              </CalendlyButton>
              )}
              {brand.contact.email ? (
                <p className="text-[14px] text-ink-soft">
                  Prefer email?{' '}
                  <TrackedContactLink
                    method="email"
                    value={brand.contact.email}
                    location="contact_page"
                    className="link-underline font-medium text-ink"
                  />
                </p>
              ) : null}
              {brand.contact.phone ? (
                <p className="text-[14px] text-ink-soft">
                  Or call{' '}
                  <TrackedContactLink
                    method="phone"
                    value={brand.contact.phone}
                    location="contact_page"
                    className="link-underline font-medium text-ink"
                  />
                </p>
              ) : null}
            </div>

            <div className="mt-14 grid grid-cols-1 gap-10 border-t border-ink/15 pt-10 sm:grid-cols-2">
              <div>
                <div className="eyebrow text-sunset">Where we work</div>
                <div className="mt-4 text-[15px] leading-[1.7] text-ink">
                  <div className="display text-[20px] text-ink">
                    {brand.legalName}
                  </div>
                  <div className="mt-1 text-ink-soft">
                    {brand.contact.location}
                  </div>
                </div>
              </div>
              <div>
                <div className="eyebrow text-sunset">Response time</div>
                <p className="mt-4 text-[14px] leading-[1.7] text-ink-soft">
                  One business day. If your trip is within a week, say so
                  in the message and it goes to the top of the list.
                </p>
              </div>
            </div>
          </div>

          <figure className="relative aspect-[3/4] overflow-hidden rounded-md">
            <Image
              src={photos.boardwalk.src}
              alt={photos.boardwalk.alt}
              fill
              sizes="(max-width: 768px) 100vw, 35vw"
              className="object-cover photo-warm"
            />
            <figcaption className="display-italic mt-3 text-[13px] text-ink-soft">
              Boardwalk to the beach, south end
            </figcaption>
          </figure>
        </div>

        <RelatedLinks
          path="/contact"
          heading="More about the guide"
          className="my-20 md:my-24"
        />
      </div>

      <Footer />
    </>
  );
}
