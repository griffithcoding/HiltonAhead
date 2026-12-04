import Link from 'next/link';
import { getRelatedLinks, type RelatedLink } from '@/data/relatedLinks';

/**
 * End-of-page cross-link rail. Gives a page a few in-content links to its
 * closest neighbours so discovery doesn't rest on the header and footer alone.
 *
 * Pass `path` to look the links up in `data/relatedLinks.ts`, or `links` to
 * supply them directly from a dynamic template. Renders nothing when there
 * are no links.
 */
export default function RelatedLinks({
  path,
  links,
  heading = 'Keep planning',
  className = '',
}: {
  path?: string;
  links?: RelatedLink[];
  heading?: string;
  className?: string;
}) {
  const items = links ?? (path ? getRelatedLinks(path) : []);
  if (items.length === 0) return null;

  return (
    <section aria-label={heading} className={className}>
      <h2 className="eyebrow text-ink-soft">{heading}</h2>
      <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-ink/15 bg-cream/40 px-5 py-4 transition-colors hover:border-coral hover:bg-cream"
            >
              <span className="text-[14px] font-medium text-ink group-hover:text-coral">
                {link.label}
              </span>
              <span
                aria-hidden="true"
                className="text-[14px] text-ink-soft group-hover:text-coral"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
