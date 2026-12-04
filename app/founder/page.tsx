import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/sections/Header';
import Footer from '@/components/sections/Footer';
import FinalCta from '@/components/sections/FinalCta';
import { SectionHead, Divider } from '@/components/ui/Ornament';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import {
  generatePageMetadata,
  getBreadcrumbSchema,
  getPersonSchema,
} from '@/app/lib/metadata';
import { founder } from '@/data/founder';
import { brand } from '@/data/brand';
import RelatedLinks from '@/components/ui/RelatedLinks';

export const metadata: Metadata = generatePageMetadata({
  title: 'Founder: William Griffith — Hilton Ahead Travel Co.',
  description:
    'Hilton Ahead is run by William Griffith, a Hilton Head Island local who plans every trip himself. No call centers, no franchise, no scripts.',
  path: '/founder',
  keywords: [
    'Hilton Ahead founder',
    'William Griffith Hilton Head',
    'Hilton Head local guide',
  ],
});

export default function FounderPage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Founder', path: '/founder' },
  ]);
  const person = getPersonSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />

      <div className="mx-auto max-w-[1280px] px-5">
        <Header />

        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'Founder', path: '/founder' },
          ]}
          className="mt-12"
        />

        {founder.imagePath && (
          <figure className="mx-auto mt-10 w-[132px] md:mt-12 md:w-[168px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md shadow-[0_30px_80px_-20px_rgba(10,41,48,0.4)]">
              <Image
                src={founder.imagePath}
                alt={`${founder.name}, founder of Hilton Ahead`}
                fill
                priority
                sizes="(max-width: 768px) 132px, 168px"
                className="object-cover"
              />
            </div>
            <figcaption className="eyebrow mt-4 text-center text-ink-soft">
              {founder.name}
            </figcaption>
          </figure>
        )}

        <section className="mt-10 md:mt-12">
          <SectionHead
            as="h1"
            number="№ 01"
            eyebrow="Bio"
            plain={`${founder.name},`}
            italic={`founder of ${brand.name}.`}
          />
        </section>

        <div className="mt-14 max-w-[680px]">
          <p className="dropcap text-[17px] leading-[1.75] text-ink-soft md:text-[18px]">
            William Griffith is the founder of Hilton Ahead, an independent
            travel guide to Hilton Head, written to help travelers
            experience the island to the fullest. I live on Hilton Head Island
            full-time, drive past the villas before I recommend them, and
            keep a working list of which restaurants will hold a seven
            o&rsquo;clock table for somebody I vouch for. The point of this
            practice isn&rsquo;t to look like a booking site. It&rsquo;s to
            give you the honest local read on a place I actually know.
          </p>

          <p className="mt-6 text-[15px] leading-[1.75] text-ink-soft md:text-[16px]">
            I started{' '}
            <Link
              href="/"
              className="link-underline text-ink hover:text-sunset"
            >
              hiltonahead.com
            </Link>{' '}
            because the information gap on this island is lighthouse-level
            glaring. Even searching for reliable, local guidance is met with
            mixed messaging, bloated Google search results with 10K ads,
            loops reading the same TripAdvisor pages you could read
            yourself, you name it. There is just no way to know which Sea
            Pines bike path floods after an August storm or which Skull
            Creek table catches the last ten minutes of sunset in late
            July.
          </p>

          {/* Topics and contact come from data/founder.ts. */}
          <h2 className="display mt-12 text-[24px] leading-[1.15] text-ink md:text-[30px]">
            What I cover on Hilton Head
          </h2>
          <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-2 text-[15px] leading-[1.65] text-ink-soft sm:grid-cols-2 md:text-[16px]">
            {founder.knowsAbout.map((topic) => (
              <li key={topic} className="border-b border-ink/10 pb-2">
                {topic}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[15px] leading-[1.75] text-ink-soft md:text-[16px]">
            Questions, corrections, or a tip about something that changed on
            the island? Write me at{' '}
            <a
              href={`mailto:${founder.email}`}
              className="link-underline text-ink hover:text-sunset"
            >
              {founder.email}
            </a>
            .
          </p>

          <Divider ornament="palmetto" className="my-12 text-gold" />
        </div>

        <RelatedLinks
          path="/founder"
          heading="More about the guide"
          className="mb-20 md:mb-24"
        />
      </div>

      <FinalCta />
      <Footer />
    </>
  );
}
