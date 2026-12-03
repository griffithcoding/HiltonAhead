import type { MetadataRoute } from 'next'
import { brand } from '@/data/brand'
import { services } from '@/data/services'
import { posts } from '@/data/posts'
import { neighborhoods } from '@/data/neighborhoods'
import { tripTypes } from '@/data/tripTypes'
import { stories } from '@/data/stories'
import { months } from '@/data/months'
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

const STATIC_ROUTES: ReadonlyArray<{
  path: string
  changeFrequency: ChangeFrequency
  priority: number
}> = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/services', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/faq', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/itinerary', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/cost-of-hilton-head-trip', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/southwest-airlines-to-hilton-head', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/hilton-head-by-the-numbers', changeFrequency: 'monthly', priority: 0.95 },
  { path: '/marriott-bonvoy-stays-hilton-head', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/hilton-honors-stays-hilton-head', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/blog', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/stories', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/events', changeFrequency: 'weekly', priority: 0.85 },
  { path: '/hilton-head-weather', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/hilton-head-tides', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/hilton-head-beach-day-planner', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/hilton-head-tee-times', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/hilton-head-golf-courses', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/hilton-head-stay-and-play', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/hilton-head-hurricane-season', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/best-time-to-visit-hilton-head', changeFrequency: 'monthly', priority: 0.92 },
  { path: '/partners', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/sponsorships', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/founder', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/press', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/guides/2027-rbc-heritage', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/guides/2027-events', changeFrequency: 'weekly', priority: 0.85 },
  { path: '/hilton-head-packing-list', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/move-to-hilton-head', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/sell-or-rent-your-villa', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/vacation-rentals', changeFrequency: 'weekly', priority: 0.95 },
  { path: '/vacation-rentals/sea-pines', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/vacation-rentals/palmetto-dunes', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/vacation-rentals/forest-beach', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/vacation-rentals/shelter-cove', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/vacation-rentals/port-royal', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/vacation-rentals/mid-island', changeFrequency: 'weekly', priority: 0.9 },
  // Indexable lead and business pages that are linked from the header and
  // footer but were never listed here.
  { path: '/hilton-head-wedding-inquiry', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/advertise', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/local/get-featured', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/business/apply', changeFrequency: 'monthly', priority: 0.5 },
  { path: '/sponsor/heritage-2027', changeFrequency: 'monthly', priority: 0.5 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.filter(
    (r) =>
      (servicesEnabled || r.path !== '/services') &&
      (tripPlanningEnabled || r.path !== '/itinerary') &&
      (sellOrRentPageEnabled || r.path !== '/sell-or-rent-your-villa'),
  ).map((r) => ({
    url: `${BASE_URL}${r.path === '/' ? '' : r.path}`,
    lastModified: now,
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
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.95, // high — these are conversion-focused SEO landing pages
  }))

  const tripTypeEntries: MetadataRoute.Sitemap = tripTypes
    .filter((t) => golfPackagesPageEnabled || t.slug !== 'golf-packages')
    .map((t) => ({
    url: `${BASE_URL}${t.path}`,
    lastModified: now,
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
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const serviceEntries: MetadataRoute.Sitemap = servicesEnabled
    ? services.items.map((s) => ({
        url: `${BASE_URL}/services#${s.slug}`,
        lastModified: now,
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      }))
    : []

  // Local business directory
  const localIndexEntry: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/local`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    },
  ]

  const localIndustryEntries: MetadataRoute.Sitemap = industries.map((i) => ({
    url: `${BASE_URL}/local/${i.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.88, // high — commercial intent destination pages
  }))

  // Comparison pages — "X vs Y" content is the highest-converting SEO
  // format for travel buyers choosing between destinations or resorts.
  const comparisonEntries: MetadataRoute.Sitemap = COMPARISONS.map((c) => ({
    url: `${BASE_URL}/${c.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.92,
  }))

  // Paid digital products — the $49 itinerary packs. Direct-revenue pages
  // that were previously absent from the sitemap and thus under-indexed.
  // Omitted while consumer products are switched off (data/features.ts).
  const itineraryPackEntries: MetadataRoute.Sitemap = consumerProductsEnabled
    ? itineraryPacks.map((p) => ({
        url: `${BASE_URL}/itinerary-packs/${p.urlSlug}`,
        lastModified: now,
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
    ...serviceEntries,
    ...localIndexEntry,
    ...localIndustryEntries,
    ...comparisonEntries,
    ...itineraryPackEntries,
  ]
}
