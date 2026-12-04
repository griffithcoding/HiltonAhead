import { allBusinesses, industries } from '@/data/localBusinesses';
import type { ClaimListing } from '@/app/lib/claimSearch';

/**
 * The directory, reduced to what the claim search needs. Server-side: it
 * reads the whole directory, and only the small result is sent to the page.
 */

/** Directory businesses, one per id, each first occurrence kept. */
function uniqueBusinesses() {
  const seen = new Set<string>();
  return allBusinesses.filter((business) => {
    if (seen.has(business.id)) return false;
    seen.add(business.id);
    return true;
  });
}

/**
 * Every directory business as `{ id, name, category }`, sorted by name.
 * A few ids appear under two industries; the first is kept, which is also
 * the one `/business/claim/[id]` shows.
 */
export function getClaimListings(): ClaimListing[] {
  const categoryBySlug = new Map<string, string>(
    industries.map((industry) => [industry.slug, industry.name]),
  );

  return uniqueBusinesses()
    .map((business) => ({
      id: business.id,
      name: business.name,
      category: categoryBySlug.get(business.industrySlug) ?? '',
    }))
    .sort((a, b) => a.name.localeCompare(b.name, 'en'));
}

/** How many businesses and categories the directory lists. */
export function getDirectoryCounts(): { businesses: number; categories: number } {
  return {
    businesses: uniqueBusinesses().length,
    categories: industries.length,
  };
}
