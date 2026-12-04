import Link from 'next/link';
import { tripPlanningEnabled } from '@/data/features';
import { brand } from '@/data/brand';
import { nav } from '@/data/nav';
import { hero } from '@/data/hero';
import AdminNavLink from '@/components/AdminNavLink';
import BusinessCtaLink from '@/components/business/BusinessCtaLink';
import MobileMenu from '@/components/MobileMenu';
import SearchBar from '@/components/search/SearchBar';

/**
 * Editorial masthead header.
 * Top strip: dispatch number + place + cadence (magazine conceit).
 * Main row: wordmark on left, nav on right, CTA as editorial button.
 *
 * Mobile (<md): hamburger drawer (MobileMenu). Desktop nav is hidden.
 * Desktop (md+): inline nav with links + AdminNavLink + Business Login + CTA.
 *
 * `variant="glass"` is for a header that sits on a photograph (PhotoHero):
 * the main row becomes a tinted glass bar with light text. Dropdown panels,
 * search results and the mobile drawer stay solid.
 */
export default function Header({
  variant = 'default',
}: {
  variant?: 'default' | 'glass';
}) {
  const glass = variant === 'glass';

  return (
    <>
      {/* ——— Masthead ribbon ——— */}
      <div className="masthead-rule bleed border-b border-cream/10">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-2.5 text-[10px] sm:text-[11px]">
          <span className="font-medium">{hero.masthead.dispatch}</span>
          <span className="hidden sm:inline text-cream/70">
            {hero.masthead.place}
          </span>
          <span className="font-medium">{hero.masthead.cadence}</span>
        </div>
      </div>

      {/* ——— Main header row ——— */}
      <header
        data-site-header
        className={
          glass
            ? 'on-photo relative mt-4 flex flex-row items-center justify-between gap-4 px-4 py-4 lg:px-6'
            : 'flex flex-row items-center justify-between gap-4 border-b border-ink/10 py-5'
        }
      >
        {/* The tint is a layer of its own, not a style on <header>: backdrop
            blur on an ancestor would trap the mobile drawer (position: fixed)
            inside the bar. */}
        {glass && (
          <span
            aria-hidden="true"
            className="glass-tint pointer-events-none absolute inset-0"
          />
        )}
        <Link
          href="/"
          // Keep a space before every `${…}` in these class strings: Tailwind
          // reads the source text, and a class glued to an expression
          // (`sm:block${…}`) is never generated.
          className={`group flex min-w-0 flex-col gap-0 -my-1 transition ${glass ? 'relative' : ''}`}
        >
          <span
            className={
              glass
                ? 'display whitespace-nowrap text-[22px] leading-none tracking-[-0.02em] sm:text-[26px] md:whitespace-normal md:text-[22px] lg:whitespace-nowrap lg:text-[26px]'
                : 'display text-[22px] leading-none tracking-[-0.02em] text-ink sm:text-[26px] md:text-[30px]'
            }
          >
            {brand.name}
          </span>
          {/* On the glass bar the tagline has no room beside the nav. */}
          <span
            className={`eyebrow mt-1.5 hidden text-ink-soft sm:block ${glass ? 'md:hidden' : ''}`}
          >
            Independent travel guide · Hilton Head Island
          </span>
        </Link>

        {/* Desktop nav (md+). The glass bar is padded, so it has less room
            than the plain header: at xl, where both pills show, its gaps and
            wordmark are a step smaller. */}
        <nav
          className={`hidden items-center gap-6 whitespace-nowrap text-[13px] md:flex lg:gap-8 [&:has([data-trip-cta])]:xl:gap-4 ${glass ? 'relative xl:gap-5' : 'xl:gap-6'}`}
        >
          {nav.links.map((link) =>
            link.children && link.children.length > 0 ? (
              <div
                key={link.href}
                className="group relative"
              >
                <Link
                  href={link.href}
                  className="link-underline inline-flex items-center gap-1.5 text-ink/85 hover:text-ink"
                  aria-haspopup="true"
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="text-[8px] leading-none opacity-60 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                  >
                    ▼
                  </span>
                </Link>
                <div
                  role="menu"
                  aria-label={`${link.label} submenu`}
                  className={`invisible absolute left-1/2 top-full z-40 mt-3 min-w-[180px] -translate-x-1/2 rounded-md border border-ink/10 bg-cream p-1.5 opacity-0 shadow-[0_12px_32px_-16px_rgba(11,42,53,0.25)] transition-[opacity,visibility] duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 ${glass ? 'on-solid' : ''}`}
                >
                  {link.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      role="menuitem"
                      className={`block rounded-sm px-3 py-2 text-[13px] text-ink/85 transition-colors hover:bg-ink/[0.04] hover:text-ink ${
                        child.href === nav.businessPortal.href
                          ? 'xl:hidden [nav:has([data-trip-cta])_&]:block'
                          : ''
                      }`}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="link-underline text-ink/85 hover:text-ink"
              >
                {link.label}
              </Link>
            ),
          )}
          <AdminNavLink />
          <SearchBar />
          {/* xl+: top-level pill. md–xl: lives in the Businesses dropdown
              (the pill would wrap the wordmark at those widths). When the
              trip-planning button is in the row there is no room for three
              pills at any width, so this one stays in the dropdown and the
              row closes up a step. Those rules key off the button itself
              (`data-trip-cta`), so they hold however it gets there. */}
          <Link
            href={nav.businessPortal.href}
            className={`hidden rounded-full border px-3 py-2 text-[11px] font-medium uppercase tracking-[0.12em] transition xl:inline-flex [nav:has([data-trip-cta])_&]:hidden ${
              glass
                ? 'border-sand/45 text-sand hover:border-sand hover:bg-sand hover:text-ink'
                : 'border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-cream'
            }`}
          >
            {nav.businessPortal.label}
          </Link>
          {/* xl+: the way into /for-business. Below xl it would push the nav
              over the wordmark, so the Businesses dropdown and the mobile
              menu carry the same link there. Filled unless the trip-planning
              button is on, which is then the one filled button. */}
          <span className="hidden xl:inline-flex">
            <BusinessCtaLink
              href={nav.businessCta.href}
              location="header"
              size="compact"
              variant={tripPlanningEnabled ? 'quiet' : 'primary'}
            >
              {nav.businessCta.label}
            </BusinessCtaLink>
          </span>
          {tripPlanningEnabled && (
          <Link
            href={brand.cta.bookingPagePath}
            data-trip-cta
            className="group inline-flex items-center gap-2 rounded-full border border-ocean-mid bg-ocean-mid px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.12em] text-ink transition hover:bg-ocean-deep hover:border-ocean-deep hover:text-cream"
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
        </nav>

        {/* Mobile hamburger (md:hidden, owned by the component) */}
        <MobileMenu tone={glass ? 'light' : 'ink'} />
      </header>
    </>
  );
}
