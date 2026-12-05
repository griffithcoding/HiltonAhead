'use client';

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import Link from 'next/link';
import { trackBusinessPath } from '@/app/lib/analytics';
import {
  BUSINESS_NAME_MAX,
  CLAIM_SEARCH_MIN_CHARS,
  applyHrefForName,
  matchListings,
  normalizeBusinessName,
  type ClaimListing,
} from '@/app/lib/claimSearch';
import { claimSearchStatus, forBusiness } from '@/data/forBusiness';

/** How many matches are listed at once. */
const SHOWN = 6;

type ClaimListingSearchProps = {
  /** Every directory business, from `getClaimListings()` on the server. */
  listings: ReadonlyArray<ClaimListing>;
  /** Where this search sits, reported with its analytics events. */
  location: string;
};

/**
 * "Find your business": type a name, pick your listing to claim it, or go
 * on to add a business that is not listed yet.
 *
 * The search runs in the browser over the list it was given; nothing is
 * requested while typing, and what is typed is never sent to analytics.
 * The "Add your business" link is in the HTML from the start, so the path
 * works before the page's scripts have loaded.
 */
export default function ClaimListingSearch({ listings, location }: ClaimListingSearchProps) {
  const [query, setQuery] = useState('');
  const inputId = useId();
  const hintId = useId();
  const reportedUse = useRef(false);
  const input = useRef<HTMLInputElement>(null);
  const firstResult = useRef<HTMLAnchorElement>(null);
  const addLink = useRef<HTMLAnchorElement>(null);

  const searching = normalizeBusinessName(query).length >= CLAIM_SEARCH_MIN_CHARS;
  const allMatches = useMemo(
    () => (searching ? matchListings(query, listings, listings.length) : []),
    [searching, query, listings],
  );
  const shown = allMatches.slice(0, SHOWN);
  const nothingFound = searching && allMatches.length === 0;

  const onQueryChange = useCallback(
    (value: string) => {
      setQuery(value);
      if (
        !reportedUse.current &&
        normalizeBusinessName(value).length >= CLAIM_SEARCH_MIN_CHARS
      ) {
        reportedUse.current = true;
        trackBusinessPath('claim_search_used', { search_location: location });
      }
    },
    [location],
  );

  // A name typed before the page's scripts loaded is in the field but was
  // never reported as a change. Pick it up once, when the scripts arrive.
  useEffect(() => {
    const typed = input.current?.value ?? '';
    if (typed) onQueryChange(typed);
  }, [onQueryChange]);

  // With scripts running, Enter does not submit: it moves to the first match,
  // or to the "Add your business" link when there is none. Without scripts
  // the form falls back to a plain GET to the application page, carrying the
  // typed name.
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    (firstResult.current ?? addLink.current)?.focus();
  }

  return (
    <div>
      <form role="search" onSubmit={onSubmit} action="/business/apply">
        <label htmlFor={inputId} className="block text-[14px] font-semibold text-ink">
          {forBusiness.search.label}
        </label>
        <input
          ref={input}
          id={inputId}
          type="search"
          name="name"
          maxLength={BUSINESS_NAME_MAX}
          data-testid="claim-search-input"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={forBusiness.search.placeholder}
          aria-describedby={hintId}
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="search"
          className="mt-2 h-12 w-full rounded-full border border-ink/25 bg-sand-soft px-5 text-[16px] text-ink placeholder:text-ink-soft"
        />
        <p id={hintId} className="mt-2 text-[13px] leading-snug text-ink-soft">
          {forBusiness.search.hint}
        </p>
      </form>

      <p
        role="status"
        aria-live="polite"
        data-testid="claim-search-status"
        className="mt-4 min-h-[20px] text-[13px] font-medium leading-snug text-ink"
      >
        {searching ? claimSearchStatus(allMatches.length, shown.length) : ''}
      </p>

      <ul data-testid="claim-search-results" className="mt-2 flex flex-col gap-2">
        {shown.map((listing, index) => (
          <li key={listing.id}>
            <Link
              ref={index === 0 ? firstResult : undefined}
              href={`/business/claim/${listing.id}`}
              onClick={() =>
                trackBusinessPath('claim_search_match_selected', {
                  search_location: location,
                  listing_id: listing.id,
                })
              }
              className="group flex items-center justify-between gap-4 rounded-2xl border border-ink/15 bg-sand-soft px-4 py-3 transition hover:border-ocean-deep"
            >
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-[15px] font-medium text-ink">{listing.name}</span>
                <span className="truncate text-[12px] text-ink-soft">{listing.category}</span>
              </span>
              <span className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.14em] text-ocean-deep">
                {forBusiness.search.claimAction}{' '}
                <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px] text-ink-soft">
        <span>{forBusiness.search.add}</span>
        <Link
          ref={addLink}
          href={applyHrefForName(query)}
          data-testid="claim-search-add"
          onClick={() =>
            trackBusinessPath('claim_search_add_business', { search_location: location })
          }
          className={
            nothingFound
              ? 'inline-flex items-center gap-2 rounded-full border border-ocean-mid bg-ocean-mid px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.12em] text-ink transition hover:border-ocean-deep hover:bg-ocean-deep hover:text-cream'
              : 'font-semibold text-ink underline underline-offset-4 hover:text-ocean-deep'
          }
        >
          {forBusiness.cta.add}
          <span aria-hidden="true">→</span>
        </Link>
      </p>
    </div>
  );
}
