'use client';

import { trackDirectoryClick } from '@/app/lib/analytics';
import { trackDirectoryEvent } from '@/app/lib/directoryTracking';
import type { IndustrySlug } from '@/data/localBusinesses';

/**
 * Phone tel: link that fires a phone_click event before the dialer opens.
 * The tap is stored per business (directory_events) and also sent to GA.
 * Renders as a plain <a> so server-rendered styles (className) flow through.
 */
export default function TrackedPhoneLink({
  businessId,
  industrySlug,
  phone,
  className,
  ariaLabel,
  children,
}: {
  businessId: string;
  industrySlug: IndustrySlug;
  phone: string;
  className?: string;
  ariaLabel?: string;
  children: React.ReactNode;
}) {
  const tel = phone.replace(/\D/g, '');
  return (
    <a
      href={`tel:${tel}`}
      className={className}
      aria-label={ariaLabel}
      onClick={() => {
        trackDirectoryEvent(businessId, industrySlug, 'phone_click');
        trackDirectoryClick('phone', businessId, industrySlug);
      }}
    >
      {children}
    </a>
  );
}
