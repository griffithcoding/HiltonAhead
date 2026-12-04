'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { trackBusinessPath } from '@/app/lib/analytics';

type BusinessCtaLinkProps = {
  href: string;
  /** Where the button sits. Reported with the click so placements can be compared. */
  location: 'header' | 'mobile_menu' | 'business_band' | 'offer_hero' | 'hub';
  /** `primary`: filled pill. `quiet`: outline pill that takes the surrounding text colour. */
  variant?: 'primary' | 'quiet';
  className?: string;
  onClick?: () => void;
  children: ReactNode;
};

const BASE =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.12em] transition';

const VARIANT: Record<NonNullable<BusinessCtaLinkProps['variant']>, string> = {
  primary:
    'border-ocean-mid bg-ocean-mid text-ink hover:border-ocean-deep hover:bg-ocean-deep hover:text-cream',
  quiet: 'border-current hover:bg-ocean-mid hover:border-ocean-mid hover:text-ink',
};

/**
 * A link into the business path ("List your business", "Claim your
 * listing") that reports its click as `business_cta_click`.
 */
export default function BusinessCtaLink({
  href,
  location,
  variant = 'primary',
  className = '',
  onClick,
  children,
}: BusinessCtaLinkProps) {
  return (
    <Link
      href={href}
      data-business-cta={location}
      className={`${BASE} ${VARIANT[variant]} ${className}`.trim()}
      onClick={() => {
        trackBusinessPath('business_cta_click', { cta_location: location });
        onClick?.();
      }}
    >
      {children}
    </Link>
  );
}
