import { servicesEnabled } from '@/data/features';
import { forBusiness } from '@/data/forBusiness';

type NavChild = {
  readonly href: string;
  readonly label: string;
};

type NavLink = {
  readonly href: string;
  readonly label: string;
  readonly children?: ReadonlyArray<NavChild>;
};

type Nav = {
  readonly links: ReadonlyArray<NavLink>;
  /** Always-visible entry to the business owner portal (/business). */
  readonly businessPortal: { readonly href: string; readonly label: string };
  /** "List your business": the header and mobile-menu button into /for-business. */
  readonly businessCta: { readonly href: string; readonly label: string };
  readonly statusPill: { readonly label: string };
};

const baseNav: Nav = {
  links: [
    {
      href: '/about',
      label: 'About',
      children: [
        { href: '/founder', label: 'Founder' },
        { href: '/press', label: 'Press' },
        { href: '/partners', label: 'Partners' },
        { href: '/sponsorships', label: 'Partner With Us' },
      ],
    },
    {
      href: '/services',
      label: 'Services',
      children: [
        { href: '/services#custom-itineraries', label: 'Custom Itineraries' },
        { href: '/services#villa-resort-booking', label: 'Villa & Resort Booking' },
        { href: '/services#group-family-trips', label: 'Group & Family Trips' },
        { href: '/services#on-island-concierge', label: 'On-Island Concierge' },
        { href: '/services#reservations-tee-times', label: 'Dining & Tee Times' },
        { href: '/hilton-head-packing-list', label: 'Packing List' },
        { href: '/itinerary', label: 'Request Itinerary' },
      ],
    },
    {
      href: '/blog',
      label: 'Local Guide',
      children: [
        { href: '/best-time-to-visit-hilton-head', label: 'Best Time to Visit' },
        { href: '/hilton-head-weather', label: 'Weather by Month' },
        { href: '/hilton-head-tides', label: 'Tide Charts' },
        { href: '/hilton-head-beach-day-planner', label: 'Beach Day Planner' },
        { href: '/hilton-head-hurricane-season', label: 'Hurricane Season' },
        { href: '/hilton-head-tee-times', label: 'Tee Times' },
        { href: '/guides/2027-rbc-heritage', label: '2027 Heritage Kit (free)' },
        { href: '/events', label: 'Events Calendar' },
        { href: '/guides/2027-events', label: '2027 Events Guide' },
        { href: '/stories', label: 'Sample Itineraries' },
      ],
    },
    {
      href: '/vacation-rentals',
      label: 'Vacation Rentals',
      children: [
        { href: '/vacation-rentals/sea-pines', label: 'Sea Pines' },
        { href: '/vacation-rentals/palmetto-dunes', label: 'Palmetto Dunes' },
        { href: '/vacation-rentals/forest-beach', label: 'Forest Beach' },
        { href: '/vacation-rentals/shelter-cove', label: 'Shelter Cove' },
        { href: '/vacation-rentals/port-royal', label: 'Port Royal' },
        { href: '/vacation-rentals/mid-island', label: 'Mid-Island' },
      ],
    },
    {
      href: '/local',
      label: 'Businesses',
      children: [
        { href: '/local/restaurants', label: 'Restaurants' },
        { href: '/local/golf', label: 'Golf Courses' },
        { href: '/local/water-activities', label: 'Water Activities' },
        { href: '/local/weddings', label: 'Wedding Venues' },
        { href: '/local/spas-wellness', label: 'Spas & Wellness' },
        { href: '/local/vacation-rentals', label: 'Vacation Rentals' },
        { href: '/for-business', label: 'For Businesses' },
        { href: '/local/get-featured', label: 'Feature Your Business' },
        // Same target as businessPortal below. Header shows this item only
        // below xl, where the top-level pill doesn't fit; MobileMenu skips it
        // because the drawer has its own button.
        { href: '/business', label: 'Business Login' },
      ],
    },
    { href: '/contact', label: 'Contact' },
  ],
  // /business redirects to /business/login when the visitor isn't signed in.
  businessPortal: { href: '/business', label: 'Business Login' },
  businessCta: { href: forBusiness.path, label: forBusiness.cta.list },
  statusPill: { label: 'Booking Summer 2027' },
};

// The "Services" category (and its dropdown, which also held Packing List and
// Request Itinerary) is hidden while servicesEnabled is false (data/features.ts).
export const nav: Nav = {
  ...baseNav,
  links: baseNav.links.filter((l) => servicesEnabled || l.href !== '/services'),
};
