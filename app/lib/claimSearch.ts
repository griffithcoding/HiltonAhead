/**
 * Claim-listing search: find a directory business by the name its owner types.
 *
 * Pure functions with no data imports, so the same code runs in the browser
 * (ClaimListingSearch) and in tests. The list of businesses is passed in.
 */

export type ClaimListing = { id: string; name: string; category: string };

/** Shortest query, after normalising, that returns matches. */
export const CLAIM_SEARCH_MIN_CHARS = 2;

/** Longest business name carried to the application form. */
export const BUSINESS_NAME_MAX = 120;

/**
 * A business name reduced to what people actually type: lower case, no
 * accents, "&" as "and", no apostrophes, single spaces, no leading "the".
 */
export function normalizeBusinessName(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' and ')
    .replace(/['‘’ʼ`]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/^the /, '');
}

/**
 * Listings whose name matches the query, best first.
 *
 * A listing matches when its normalised name contains the normalised query,
 * or when every word of the query starts some word of the name ("sal mar"
 * finds "Salt Marsh Outfitters"). Names that start with the query come
 * first, then alphabetical. The query is only ever compared as a string.
 */
export function matchListings(
  query: string,
  listings: ReadonlyArray<ClaimListing>,
  limit = 6,
): ClaimListing[] {
  const q = normalizeBusinessName(query);
  if (q.length < CLAIM_SEARCH_MIN_CHARS) return [];
  const queryWords = q.split(' ');

  const matches: { listing: ClaimListing; name: string; leads: boolean }[] = [];
  for (const listing of listings) {
    const name = normalizeBusinessName(listing.name);
    const contains = name.includes(q);
    if (!contains) {
      const nameWords = name.split(' ');
      const everyWordStartsOne = queryWords.every((word) =>
        nameWords.some((nameWord) => nameWord.startsWith(word)),
      );
      if (!everyWordStartsOne) continue;
    }
    matches.push({ listing, name, leads: name.startsWith(q) });
  }

  matches.sort((a, b) => {
    if (a.leads !== b.leads) return a.leads ? -1 : 1;
    return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
  });

  return matches.slice(0, Math.max(0, limit)).map((m) => m.listing);
}

/** Cut to `max` UTF-16 units without leaving half of a surrogate pair. */
function truncate(value: string, max: number): string {
  if (value.length <= max) return value;
  const cut = value.slice(0, max);
  const last = cut.charCodeAt(cut.length - 1);
  return last >= 0xd800 && last <= 0xdbff ? cut.slice(0, -1) : cut;
}

/**
 * The business name carried in `/business/apply?name=…`, as one safe value:
 * the first one if the parameter repeats, control characters as spaces,
 * trimmed, and no longer than `BUSINESS_NAME_MAX`. It is only ever used as
 * the text of a form field.
 */
export function businessNameFromParam(value: string | string[] | undefined): string {
  const first = Array.isArray(value) ? value[0] : value;
  if (typeof first !== 'string') return '';
  const clean = first.replace(/\p{Cc}+/gu, ' ').trim();
  return truncate(clean, BUSINESS_NAME_MAX).trim();
}

/**
 * Link to the "add your business" application, carrying the typed name so
 * the owner does not type it twice.
 */
export function applyHrefForName(name: string): string {
  const trimmed = truncate(name.trim(), BUSINESS_NAME_MAX).trim();
  if (!trimmed) return '/business/apply';
  return `/business/apply?name=${encodeURIComponent(trimmed)}`;
}
