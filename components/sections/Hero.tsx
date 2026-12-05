import Link from 'next/link';
import { tripPlanningEnabled } from '@/data/features';
import { brand } from '@/data/brand';
import { hero } from '@/data/hero';
import { photos } from '@/data/photos';
import { CompassRose, PostcardStamp, Sailboat } from '@/components/ui/Ornament';
import PhotoHero from '@/components/glass/PhotoHero';
import PlanTodayCard from '@/components/sections/PlanTodayCard';

/**
 * Homepage hero — one full-width photograph, with the headline, lede and
 * calls to action on tinted glass and the "Plan today" tools card beside
 * them. The site header is drawn by PhotoHero, on the photograph.
 */
export default function Hero() {
  return (
    <PhotoHero
      photo={photos.hero}
      labelledBy="hero-title"
      aside={<PlanTodayCard />}
    >
      <div className="rise mb-6 flex flex-wrap items-center gap-4">
        <PostcardStamp>
          <span className="flex items-center gap-2">
            <Sailboat size={16} /> Est. 1956 · Atlantic
          </span>
        </PostcardStamp>
        <span className="eyebrow">{hero.eyebrow}</span>
      </div>

      <h1 id="hero-title" className="sr-only">
        {hero.title.lineOne} {hero.title.italic} {hero.title.lineTwo}
      </h1>

      <div aria-hidden="true" className="relative">
        <div className="rise">
          <span className="display block text-balance text-[40px] leading-[0.96] tracking-[-0.03em] sm:text-[52px] md:text-[64px] xl:text-[68px]">
            {hero.title.lineOne}
          </span>
        </div>
        <div className="rise rise-delay-1 mt-1">
          <span className="display-italic block text-balance text-[34px] leading-[1] tracking-[-0.02em] text-coral sm:text-[44px] md:text-[54px] xl:text-[58px]">
            {hero.title.italic}
          </span>
        </div>
        <div className="rise rise-delay-2 mt-1">
          <span className="display block text-balance text-[40px] leading-[0.96] tracking-[-0.03em] sm:text-[52px] md:text-[64px] xl:text-[68px]">
            {hero.title.lineTwo}
          </span>
        </div>
      </div>

      <div className="rise rise-delay-3 mt-8">
        <p className="dropcap on-photo-soft max-w-[620px] text-[16px] leading-[1.7] md:text-[18px]">
          {hero.lede}
        </p>
      </div>

      <div className="rise rise-delay-4 mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
        {tripPlanningEnabled && (
          <Link
            href={brand.cta.bookingPagePath}
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-ocean px-7 py-4 text-[12px] font-medium uppercase tracking-[0.22em] text-ink transition hover:bg-coral"
          >
            {hero.primaryCtaLabel}
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
        )}
        <a
          href={hero.secondaryCta.href}
          className="link-underline inline-flex items-center gap-2 px-2 py-2 text-[12px] font-medium uppercase tracking-[0.22em]"
        >
          {hero.secondaryCta.label}
          <span aria-hidden="true">↓</span>
        </a>
        {hero.tertiaryCta && (
          <Link
            href={hero.tertiaryCta.href}
            // No fill: a light wash here lifts the glass behind 11px text
            // and costs it AA over a bright photo.
            className="group inline-flex items-center gap-3 rounded-full border border-sand/40 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.22em] transition hover:border-sand"
          >
            <span className="rounded-full bg-coral px-2 py-0.5 text-[9px] tracking-[0.18em] text-ink">
              {hero.tertiaryCta.eyebrow}
            </span>
            <span>{hero.tertiaryCta.label}</span>
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
        )}
      </div>

      <div className="rise rise-delay-5 mt-8 flex flex-wrap items-center gap-3 gap-y-3">
        <span className="text-coral"><CompassRose size={22} /></span>
        {hero.proofLine.map((signal, i) => (
          <span key={signal} className="flex items-center gap-3">
            <span className="eyebrow">{signal}</span>
            {i < hero.proofLine.length - 1 && (
              <span aria-hidden="true" className="h-px w-6 bg-sand/40" />
            )}
          </span>
        ))}
      </div>
    </PhotoHero>
  );
}
