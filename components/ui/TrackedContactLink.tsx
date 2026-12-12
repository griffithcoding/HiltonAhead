'use client';

import { trackContactClick } from '@/app/lib/analytics';

/**
 * A mailto: or tel: link to Hilton Ahead's own contact details that reports
 * the tap to GA. `value` comes from data/brand.ts; `location` says where the
 * link sits ("contact_page", "footer").
 */
export default function TrackedContactLink({
  method,
  value,
  location,
  className,
  children,
}: {
  method: 'email' | 'phone';
  value: string;
  location: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const href =
    method === 'email' ? `mailto:${value}` : `tel:${value.replace(/[^\d+]/g, '')}`;
  return (
    <a
      href={href}
      className={className}
      onClick={() => trackContactClick(method, location)}
    >
      {children ?? value}
    </a>
  );
}
