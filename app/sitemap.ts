import type { MetadataRoute } from 'next'
import { brand } from '@/data/brand'
import { posts } from '@/data/posts'
import { neighborhoods } from '@/data/neighborhoods'
import { tripTypes } from '@/data/tripTypes'
import { stories } from '@/data/stories'
import { months, MONTHS_UPDATED_AT } from '@/data/months'
import { industries } from '@/data/localBusinesses'
import { COMPARISONS } from '@/data/comparisons'
import { itineraryPacks } from '@/data/itineraryPacks'
import {
  consumerProductsEnabled,
  servicesEnabled,
  tripPlanningEnabled,
  sellOrRentPageEnabled,
  golfPackagesPageEnabled,
} from '@/data/features'

type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || brand.url

/**
 * About `lastModified`: search engines only trust lastmod when it tracks real
 * changes, so nothing in this file uses the build time (that stamped every
 * URL as "changed" on every deploy). Each date is the day the page last
 * changed in a way a reader or crawler would notice: copy, links, or
 * structured data. Bump the date when you make such a change.
 */
const STATIC_ROUTES: ReadonlyArray<{
  path: string
  changeFrequency: ChangeFrequency
  priority: number
  lastModified: string
}> = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0, lastModified: '2026-12-04' },
  { path: '/services', changeFrequency: 'monthly', priority: 0.9, lastModified: '2026-11-15' },
  { path: '/about', changeFrequency: 'monthly', priority: 0.8, lastModified: '2026-12-03' },
  { path: '/faq', changeFrequency: 'monthly', priority: 0.85, lastModified: '2026-12-03' },
  { path: '/itinerary', changeFrequency: 'monthly', priority: 0.9, lastModified: '2026-11-15' },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.8, lastModified: '2026-12-03' },
  { path: '/cost-of-hilton-head-trip', changeFrequency: 'monthly', priority: 0.9, lastModified: '2026-12-03' },
  { path: '/southwest-airlines-to-hilton-head', changeFrequency: 'monthly', priority: 0.8, lastModified: '2026-12-03' },
  { path: '/hilton-head-by-the-numbers', changeFrequency: 'monthly', priority: 0.95, lastModified: '2026-12-03' },
  { path: '/marriott-bonvoy-stays-hilton-head', changeFrequency: 'monthly', priority: 0.85, lastModified: '2026-12-03' },
  { path: '/hilton-honors-stays-hilton-head', changeFrequency: 'monthly', priority: 0.85, lastModified: '2026-12-03' },
  { path: '/blog', changeFrequency: 'weekly', priority: 0.8, lastModified: '2026-12-04' },
  { path: '/stories', changeFrequency: 'monthly', priority: 0.85, lastModified: '2026-12-03' },
  { path: '/events', changeFrequency: 'weekly', priority: 0.85, lastModified: '2026-12-04' },
  { path: '/hilton-head-weather', changeFrequency: 'monthly', priority: 0.85, lastModified: '2026-12-04' },
  { path: '/hilton-head-tides', changeFrequency: 'weekly', priority: 0.9, lastModified: '2026-12-03' },
  { path: '/hilton-head-beach-day-planner', changeFrequency: 'weekly', priority: 0.9, lastModified: '2026-12-03' },
  { path: '/hilton-head-tee-times', changeFrequency: 'weekly', priority: 0.9, lastModified: '2026-12-04' },
  { path: '/hilton-head-golf-courses', changeFrequency: 'monthly', priority: 0.9, lastModified: '2026-12-03' },
  { path: '/hilton-head-stay-and-play', changeFrequency: 'monthly', priority: 0.9, lastModified: '2026-12-04' },
  { path: '/hilton-head-hurricane-season', changeFrequency: 'monthly', priority: 0.85, lastModified: '2026-12-04' },
  { path: '/best-time-to-visit-hilton-head', changeFrequency: 'monthly', priority: 0.92, lastModified: '2026-12-04' },
  { path: '/partners', changeFrequency: 'monthly', priority: 0.7, lastModified: '2026-12-03' },
  { path: '/sponsorships', changeFrequency: 'monthly', priority: 0.7, lastModified: '2026-12-04' },
  { path: '/founder', changeFrequency: 'monthly', priority: 0.7, lastModified: '2026-12-03' },
  { path: '/press', changeFrequency: 'monthly', priority: 0.6, lastModified: '2026-12-03' },
  { path: '/guides/2027-rbc-heritage', changeFrequency: 'monthly', priority: 0.85, lastModified: '2026-12-04' },
  { path: '/guides/2027-events', changeFrequency: 'weekly', priority: 0.85, lastModified: '2026-12-04' },
  { path: '/hilton-head-packing-list', changeFrequency: 'monthly', priority: 0.9, lastModified: '2026-12-03' },
  { path: '/move-to-hilton-head', changeFrequency: 'monthly', priority: 0.8, lastModified: '2026-12-03' },
  { path: '/sell-or-rent-your-villa', changeFrequency: 'monthly', priority: 0.7, lastModified: '2026-11-15' },
  { path: '/vacation-rentals', changeFrequency: 'weekly', priority: 0.95, lastModified: '2026-12-03' },
  { path: '/vacation-rentals/sea-pines', changeFrequency: 'weekly', priority: 0.9, lastModified: '2026-12-03' },
  { path: '/vacation-rentals/palmetto-dunes', changeFrequency: 'weekly', priority: 0.9, lastModified: '2026-12-03' },
  { path: '/vacation-rentals/forest-beach', changeFrequency: 'weekly', priority: 0.9, lastModified: '2026-12-03' },
  { path: '/vacation-rentals/shelter-cove', changeFrequency: 'weekly', priority: 0.9, lastModified: '2026-12-03' },
  { path: '/vacation-rentals/port-royal', changeFrequency: 'weekly', priority: 0.9, lastModified: '2026-12-03' },
  { path: '/vacation-rentals/mid-island', changeFrequency: 'weekly', priority: 0.9, lastModified: '2026-12-03' },
  // Indexable lead and business pages that are linked from the header and
  // footer but were never listed here.
  { path: '/hilton-head-wedding-inquiry', changeFrequency: 'monthly', priority: 0.7, lastModified: '2026-12-04' },
  { path: '/for-business', changeFrequency: 'monthly', priority: 0.7, lastModified: '2026-12-04' },
  { path: '/advertise', changeFrequency: 'monthly', priority: 0.6, lastModified: '2026-12-03' },
  { path: '/local/get-featured', changeFrequency: 'monthly', priority: 0.6, lastModified: '2026-12-03' },
  { path: '/business/apply', changeFrequency: 'monthly', priority: 0.5, lastModified: '2026-12-03' },
  { path: '/sponsor/heritage-2027', changeFrequency: 'monthly', priority: 0.5, lastModified: '2026-12-03' },
]

/**
 * lastmod for pages generated from a data file: the day that file (or the
 * template that renders it) last changed. Same rule as above.
 */
const DATASET_UPDATED = {
  neighborhoods: '2026-12-03',
  tripTypes: '2026-12-04',
  months: MONTHS_UPDATED_AT,
  local: '2026-12-04',
  comparisons: '2026-12-04',
  itineraryPacks: '2026-05-25',
} as const

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.filter(
    (r) =>
      (servicesEnabled || r.path !== '/services') &&
      (tripPlanningEnabled || r.path !== '/itinerary') &&
      (sellOrRentPageEnabled || r.path !== '/sell-or-rent-your-villa'),
  ).map((r) => ({
    url: `${BASE_URL}${r.path === '/' ? '' : r.path}`,
    lastModified: new Date(r.lastModified),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }))

  // Exclude the deprecated /blog/best-time-to-visit-hilton-head — it 301s to
  // /best-time-to-visit-hilton-head (handled in next.config.ts). 301 URLs do
  // not belong in sitemaps; Google penalizes their inclusion.
  const postEntries: MetadataRoute.Sitemap = posts
    .filter((p) => p.slug !== 'best-time-to-visit-hilton-head')
    .map((p) => ({
      url: `${BASE_URL}/blog/${p.slug}`,
      lastModified: new Date(p.updatedAt || p.publishedAt),
      changeFrequency: 'monthly' as const,
      priority: p.featuredOrder <= 3 ? 0.9 : 0.7,
    }))

  const neighborhoodEntries: MetadataRoute.Sitemap = neighborhoods.map((n) => ({
    url: `${BASE_URL}/hilton-head/${n.slug}`,
    lastModified: new Date(DATASET_UPDATED.neighborhoods),
    changeFrequency: 'monthly' as const,
    priority: 0.95, // high — these are conversion-focused SEO landing pages
  }))

  const tripTypeEntries: MetadataRoute.Sitemap = tripTypes
    .filter((t) => golfPackagesPageEnabled || t.slug !== 'golf-packages')
    .map((t) => ({
    url: `${BASE_URL}${t.path}`,
    lastModified: new Date(DATASET_UPDATED.tripTypes),
    changeFrequency: 'monthly' as const,
    priority: 0.9, // keyword-rich trip-intent pages
  }))

  // Storied long-form pages — high editorial value, low churn.
  const storyEntries: MetadataRoute.Sitemap = stories.map((s) => ({
    url: `${BASE_URL}/stories/${s.slug}`,
    lastModified: new Date(s.updatedAt || s.publishedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  // Per-month weather/travel pages — distinct ranking signals for
  // queries like "Hilton Head weather October" vs head term.
  const monthEntries: MetadataRoute.Sitemap = months.map((m) => ({
    url: `${BASE_URL}/hilton-head-weather/${m.slug}`,
    lastModified: new Date(DATASET_UPDATED.months),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  // No per-service entries: they were `/services#slug` fragment URLs, which
  // search engines read as duplicates of /services (already listed above).

  // Local business directory
  const localIndexEntry: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/local`,
      lastModified: new Date(DATASET_UPDATED.local),
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    },
  ]

  const localIndustryEntries: MetadataRoute.Sitemap = industries.map((i) => ({
    url: `${BASE_URL}/local/${i.slug}`,
    lastModified: new Date(DATASET_UPDATED.local),
    changeFrequency: 'weekly' as const,
    priority: 0.88, // high — commercial intent destination pages
  }))

  // Comparison pages — "X vs Y" content is the highest-converting SEO
  // format for travel buyers choosing between destinations or resorts.
  const comparisonEntries: MetadataRoute.Sitemap = COMPARISONS.map((c) => ({
    url: `${BASE_URL}/${c.slug}`,
    lastModified: new Date(DATASET_UPDATED.comparisons),
    changeFrequency: 'monthly' as const,
    priority: 0.92,
  }))

  // Paid digital products — the $49 itinerary packs. Direct-revenue pages
  // that were previously absent from the sitemap and thus under-indexed.
  // Omitted while consumer products are switched off (data/features.ts).
  const itineraryPackEntries: MetadataRoute.Sitemap = consumerProductsEnabled
    ? itineraryPacks.map((p) => ({
        url: `${BASE_URL}/itinerary-packs/${p.urlSlug}`,
        lastModified: new Date(DATASET_UPDATED.itineraryPacks),
        changeFrequency: 'monthly' as const,
        priority: 0.85,
      }))
    : []

  return [
    ...staticEntries,
    ...postEntries,
    ...neighborhoodEntries,
    ...tripTypeEntries,
    ...storyEntries,
    ...monthEntries,
    ...localIndexEntry,
    ...localIndustryEntries,
    ...comparisonEntries,
    ...itineraryPackEntries,
  ]
}
