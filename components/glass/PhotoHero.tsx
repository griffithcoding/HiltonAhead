import Image from 'next/image';
import type { ReactNode } from 'react';
import Header from '@/components/sections/Header';
import GlassPanel from '@/components/glass/GlassPanel';

type PhotoHeroProps = {
  photo: { src: string; alt: string };
  /** The hero copy. The page supplies its own H1 in here. */
  children: ReactNode;
  /** Optional second panel, shown beside the copy on wide screens. */
  aside?: ReactNode;
  size?: 'tall' | 'compact';
  /** `id` of the heading that names this section. */
  labelledBy?: string;
};

/** A fixed minimum height per size, so the photo never shifts the layout. */
const MIN_HEIGHT: Record<NonNullable<PhotoHeroProps['size']>, string> = {
  tall: 'min-h-[720px] lg:min-h-[800px]',
  compact: 'min-h-[480px] lg:min-h-[540px]',
};

/**
 * Full-width photograph with the site header and the page's hero copy on
 * tinted glass. The photo is the page's priority image.
 *
 * The section itself does not clip and creates no stacking context: the
 * header's dropdown, search results and mobile drawer must be able to
 * extend past it and sit above the rest of the page.
 */
export default function PhotoHero({
  photo,
  children,
  aside,
  size = 'tall',
  labelledBy,
}: PhotoHeroProps) {
  return (
    <section
      data-photo-hero
      aria-labelledby={labelledBy}
      className={`relative flex flex-col ${MIN_HEIGHT[size]}`}
    >
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div aria-hidden="true" className="photo-hero-scrim absolute inset-0" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-5 pb-8 md:pb-12">
        <Header variant="glass" />

        <div
          className={`mt-8 grid flex-1 grid-cols-1 items-end gap-5 md:mt-10 ${
            aside ? 'lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:items-start lg:gap-6' : ''
          }`}
        >
          <GlassPanel
            tone="tint"
            data-hero-panel
            className={`p-6 sm:p-8 md:p-10 ${aside ? '' : 'max-w-[820px]'}`}
          >
            {children}
          </GlassPanel>
          {aside}
        </div>
      </div>
    </section>
  );
}
