import { consumerProductsEnabled, servicesEnabled, tripPlanningEnabled } from '@/data/features';

const baseFooterLinks = {
  tagline:
    'An independent, locally-run travel guide to Hilton Head Island. Villas, golf, dining, beaches.',
  locationTagline: 'Made on Hilton Head Island, SC',
  columns: [
    {
      label: 'Services',
      links: [
        { href: '/services#custom-itineraries', label: 'Custom Itineraries' },
        { href: '/services#villa-resort-booking', label: 'Villa & Resort Booking' },
        { href: '/services#group-family-trips', label: 'Group & Family Trips' },
        { href: '/services#on-island-concierge', label: 'On-Island Concierge' },
        { href: '/services#reservations-tee-times', label: 'Dining & Tee Times' },
      ],
    },
    {
      label: 'Plan Your Trip',
      links: [
        { href: '/hilton-head-packing-list', label: 'Packing List' },
        { href: '/guides/2027-rbc-heritage', label: '2027 Heritage Kit (free)' },
        { href: '/hilton-head-honeymoon', label: 'Honeymoon' },
        { href: '/hilton-head-weddings', label: 'Weddings' },
        { href: '/hilton-head-tee-times', label: 'Tee Times' },
        { href: '/hilton-head-golf-courses', label: 'Golf Courses' },
        { href: '/hilton-head-stay-and-play', label: 'Stay & Play' },
        { href: '/hilton-head-golf-packages', label: 'Golf Packages' },
        { href: '/hilton-head-family-trip-planner', label: 'Family Trips' },
        { href: '/hilton-head-beaches', label: 'Beach Vacation' },
        { href: '/hilton-head-oceanfront-villas', label: 'Oceanfront Villas' },
        { href: '/marriott-bonvoy-stays-hilton-head', label: 'Marriott Stays' },
        { href: '/hilton-honors-stays-hilton-head', label: 'Hilton Honors Stays' },
        { href: '/hilton-head-winter-rental', label: 'Winter Rental' },
        { href: '/hilton-head-weather', label: 'Weather by Month' },
        { href: '/hilton-head-tides', label: 'Tide Charts' },
        { href: '/hilton-head-beach-day-planner', label: 'Beach Day Planner' },
        { href: '/best-time-to-visit-hilton-head', label: 'Best Time to Visit' },
        { href: '/hilton-head-hurricane-season', label: 'Hurricane Season' },
        { href: '/southwest-airlines-to-hilton-head', label: 'Fly Southwest to HHI' },
        { href: '/events', label: 'Events Calendar' },
        { href: '/guides/2027-events', label: '2027 Events Guide' },
      ],
    },
    {
      label: 'Browse Local',
      links: [
        { href: '/local', label: 'All Categories' },
        { href: '/local/restaurants', label: 'Restaurants' },
        { href: '/local/golf', label: 'Golf Courses' },
        { href: '/local/water-activities', label: 'Water Activities' },
        { href: '/local/weddings', label: 'Wedding Venues' },
        { href: '/local/spas-wellness', label: 'Spas & Wellness' },
        { href: '/local/vacation-rentals', label: 'Vacation Rentals' },
        { href: '/local/family-activities', label: 'Family Activities' },
        { href: '/local/shopping', label: 'Shopping' },
      ],
    },
    {
      label: 'Vacation Rentals',
      links: [
        { href: '/vacation-rentals', label: 'All Rentals' },
        { href: '/vacation-rentals/sea-pines', label: 'Sea Pines' },
        { href: '/vacation-rentals/palmetto-dunes', label: 'Palmetto Dunes' },
        { href: '/vacation-rentals/forest-beach', label: 'Forest Beach' },
        { href: '/vacation-rentals/shelter-cove', label: 'Shelter Cove' },
        { href: '/vacation-rentals/port-royal', label: 'Port Royal' },
        { href: '/vacation-rentals/mid-island', label: 'Mid-Island' },
      ],
    },
    {
      label: 'Explore',
      links: [
        { href: '/about', label: 'About' },
        { href: '/founder', label: 'Founder' },
        { href: '/faq', label: 'FAQ' },
        { href: '/hilton-head-by-the-numbers', label: 'Hilton Head by the Numbers' },
        { href: '/blog', label: 'Local Guide' },
        { href: '/local', label: 'Business Directory' },
        { href: '/itinerary', label: 'Request Itinerary' },
        { href: '/insider-club', label: 'Insider Club' },
        { href: '/partners', label: 'Partners' },
        { href: '/for-business', label: 'For Businesses' },
        { href: '/sponsorships', label: 'Partner With Us' },
        { href: '/advertise', label: 'Advertise' },
        { href: '/press', label: 'Press' },
        { href: '/contact', label: 'Contact' },
      ],
    },
    {
      label: 'Living Here',
      links: [
        { href: '/move-to-hilton-head', label: 'Moving to Hilton Head' },
        { href: '/hilton-head-wedding-inquiry', label: 'Wedding Inquiry' },
      ],
    },
    {
      label: 'Compare',
      links: [
        { href: '/best-hilton-head-resort-comparison', label: 'Best HHI Resort' },
        { href: '/hilton-head-vs-charleston', label: 'HHI vs Charleston' },
        { href: '/hilton-head-vs-kiawah', label: 'HHI vs Kiawah' },
        { href: '/hilton-head-vs-myrtle-beach', label: 'HHI vs Myrtle Beach' },
        { href: '/sea-pines-vs-palmetto-dunes', label: 'Sea Pines vs Palmetto Dunes' },
        { href: '/westin-vs-omni-hilton-head', label: 'Westin vs Omni' },
      ],
    },
    {
      label: 'Itinerary Packs',
      links: [
        { href: '/itinerary-packs/couples-hilton-head', label: 'Couples Itinerary' },
        { href: '/itinerary-packs/golf-hilton-head', label: 'Golf Itinerary' },
      ],
    },
    {
      label: 'Island',
      links: [
        { href: '/hilton-head/sea-pines', label: 'Sea Pines' },
        { href: '/hilton-head/palmetto-dunes', label: 'Palmetto Dunes' },
        { href: '/hilton-head/forest-beach', label: 'Forest Beach' },
        { href: '/hilton-head/shelter-cove', label: 'Shelter Cove' },
        { href: '/hilton-head/port-royal', label: 'Port Royal' },
        { href: '/hilton-head/mid-island', label: 'Mid-Island' },
      ],
    },
  ],
} as const;

interface FooterLink {
  href: string;
  label: string;
}
interface FooterColumn {
  label: string;
  links: readonly FooterLink[];
}

// Consumer-product links (Insider Club, Itinerary Packs) are hidden while
// consumerProductsEnabled is false (data/features.ts).
const hiddenFooterHrefs = ['/insider-club', '/itinerary-packs/'];
const isHidden = (l: FooterLink) =>
  (!consumerProductsEnabled && hiddenFooterHrefs.some((h) => l.href.startsWith(h))) ||
  (!tripPlanningEnabled && l.href === '/itinerary');

const footerColumns: FooterColumn[] = (baseFooterLinks.columns as readonly FooterColumn[])
  .map((col) => ({ ...col, links: col.links.filter((l) => !isHidden(l)) }))
  .filter((col) => col.links.length > 0)
  // Whole "Services" column hidden while servicesEnabled is false.
  .filter((col) => servicesEnabled || col.label !== 'Services');

export const footerLinks = { ...baseFooterLinks, columns: footerColumns };
