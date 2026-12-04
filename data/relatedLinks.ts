import { brand } from './brand';

export interface RelatedLink {
  href: string;
  label: string;
}

/**
 * Link definitions shared by the end-of-page cross-link rails
 * (`components/ui/RelatedLinks.tsx`). One entry per destination keeps the
 * anchor text for a page consistent everywhere it is linked.
 */
const to = {
  // Planning guides and tools
  bestTime: { href: '/best-time-to-visit-hilton-head', label: 'Best time to visit Hilton Head' },
  cost: { href: '/cost-of-hilton-head-trip', label: 'What a Hilton Head trip costs' },
  weather: { href: '/hilton-head-weather', label: 'Hilton Head weather by month' },
  tides: { href: '/hilton-head-tides', label: 'Hilton Head tide chart' },
  hurricane: { href: '/hilton-head-hurricane-season', label: 'Hilton Head hurricane season' },
  packing: { href: '/hilton-head-packing-list', label: 'Hilton Head packing list' },
  beaches: { href: '/hilton-head-beaches', label: 'Hilton Head beaches: access and parking' },
  beachPlanner: { href: '/hilton-head-beach-day-planner', label: 'Hilton Head beach day planner' },
  numbers: { href: '/hilton-head-by-the-numbers', label: 'Hilton Head by the numbers' },
  faq: { href: '/faq', label: 'Hilton Head FAQ' },
  events: { href: '/events', label: 'Hilton Head events calendar' },
  events2027: { href: '/guides/2027-events', label: 'Hilton Head events in 2027' },
  heritage2027: { href: '/guides/2027-rbc-heritage', label: '2027 RBC Heritage survival kit' },

  // Lodging
  rentals: { href: '/vacation-rentals', label: 'Hilton Head vacation rentals by neighborhood' },
  rentalsSeaPines: { href: '/vacation-rentals/sea-pines', label: 'Sea Pines vacation rentals' },
  rentalsPalmettoDunes: { href: '/vacation-rentals/palmetto-dunes', label: 'Palmetto Dunes vacation rentals' },
  oceanfront: { href: '/hilton-head-oceanfront-villas', label: 'Hilton Head oceanfront villas' },
  harbourTown: { href: '/harbour-town-villas', label: 'Harbour Town villas' },
  winterRental: { href: '/hilton-head-winter-rental', label: 'Hilton Head winter and snowbird rentals' },
  bestPlaces: { href: '/blog/2026-best-places-to-stay-hilton-head', label: 'Best places to stay on Hilton Head' },
  bonvoy: { href: '/marriott-bonvoy-stays-hilton-head', label: 'Marriott Bonvoy stays on Hilton Head' },
  honors: { href: '/hilton-honors-stays-hilton-head', label: 'Hilton Honors stays on Hilton Head' },

  // Neighborhoods
  seaPines: { href: '/hilton-head/sea-pines', label: 'Sea Pines neighborhood guide' },
  palmettoDunes: { href: '/hilton-head/palmetto-dunes', label: 'Palmetto Dunes neighborhood guide' },
  portRoyal: { href: '/hilton-head/port-royal', label: 'Port Royal neighborhood guide' },

  // Golf
  golfCourses: { href: '/hilton-head-golf-courses', label: 'Hilton Head golf courses: map and quiz' },
  teeTimes: { href: '/hilton-head-tee-times', label: 'Hilton Head tee times' },
  golfPackages: { href: '/hilton-head-golf-packages', label: 'Hilton Head golf packages compared' },
  stayAndPlay: { href: '/hilton-head-stay-and-play', label: 'Stay-and-play cost estimator' },
  golfTrip: { href: '/blog/hilton-head-golf-trip', label: 'Planning a Hilton Head golf trip' },

  // Trip types
  weddings: { href: '/hilton-head-weddings', label: 'Hilton Head weddings: lodging and logistics' },
  weddingInquiry: { href: '/hilton-head-wedding-inquiry', label: 'Plan a Hilton Head wedding' },
  honeymoon: { href: '/hilton-head-honeymoon', label: 'Hilton Head honeymoon guide' },
  familyPlanner: { href: '/hilton-head-family-trip-planner', label: 'Hilton Head family vacation guide' },
  withKids: { href: '/blog/hilton-head-with-kids', label: 'Hilton Head with kids' },
  weddingStory: { href: '/stories/october-villa-wedding', label: 'Sample itinerary: an October villa wedding' },

  // Local directory
  local: { href: '/local', label: 'Hilton Head local business directory' },
  localWeddings: { href: '/local/weddings', label: 'Hilton Head wedding vendors' },
  localPhotographers: { href: '/local/photographers', label: 'Hilton Head photographers' },
  localRealEstate: { href: '/local/real-estate', label: 'Hilton Head real estate agents' },
  localHomeServices: { href: '/local/home-services', label: 'Hilton Head home services' },

  // About the guide
  about: { href: '/about', label: `About ${brand.name}` },
  founder: { href: '/founder', label: 'Meet the founder' },
  press: { href: '/press', label: 'Press and media' },
  contact: { href: '/contact', label: `Contact ${brand.name}` },
  blog: { href: '/blog', label: 'Hilton Head travel guides' },
  stories: { href: '/stories', label: 'Sample Hilton Head itineraries' },
  partners: { href: '/partners', label: 'Our Hilton Head partners' },

  // For businesses
  getFeatured: { href: '/local/get-featured', label: 'List your Hilton Head business' },
  businessApply: { href: '/business/apply', label: 'Apply for a directory listing' },
  advertise: { href: '/advertise', label: `Advertise on ${brand.name}` },
  sponsorships: { href: '/sponsorships', label: 'Sponsorship tiers' },
  heritageSponsor: { href: '/sponsor/heritage-2027', label: '2027 RBC Heritage partner package' },
} satisfies Record<string, RelatedLink>;

/** End-of-page cross-links, keyed by the page's path. */
const RELATED_LINKS: Record<string, RelatedLink[]> = {
  // Traveler pages
  '/faq': [to.bestTime, to.cost, to.rentals, to.golfCourses, to.beaches, to.numbers],
  '/events': [to.events2027, to.heritage2027, to.bestTime, to.weather, to.rentals],
  '/guides/2027-rbc-heritage': [to.teeTimes, to.golfCourses, to.seaPines, to.rentalsSeaPines, to.harbourTown, to.events2027],
  '/hilton-head-packing-list': [to.weather, to.bestTime, to.beaches, to.beachPlanner, to.tides, to.hurricane],
  '/move-to-hilton-head': [to.numbers, to.weather, to.hurricane, to.winterRental, to.localRealEstate, to.localHomeServices],
  '/hilton-head-wedding-inquiry': [to.weddings, to.weddingStory, to.honeymoon, to.localWeddings, to.localPhotographers, to.bestTime],

  // Sample itineraries
  '/stories/fall-golf-weekend': [to.golfPackages, to.stayAndPlay, to.teeTimes, to.golfCourses, to.golfTrip],
  '/stories/october-villa-wedding': [to.weddings, to.weddingInquiry, to.honeymoon, to.seaPines, to.localWeddings],
  '/stories/summer-family-week': [to.familyPlanner, to.palmettoDunes, to.rentalsPalmettoDunes, to.withKids, to.beaches],

  // Resort comparisons
  '/westin-vs-omni-hilton-head': [to.bonvoy, to.portRoyal, to.palmettoDunes, to.bestPlaces, to.oceanfront],
  '/best-hilton-head-resort-comparison': [to.bonvoy, to.honors, to.palmettoDunes, to.bestPlaces, to.oceanfront],

  // About the guide
  '/contact': [to.faq, to.about, to.founder, to.press, to.getFeatured, to.advertise],
  '/founder': [to.about, to.blog, to.stories, to.numbers, to.press, to.contact],
  '/press': [to.about, to.founder, to.numbers, to.partners, to.contact],
  '/partners': [to.local, to.getFeatured, to.sponsorships, to.advertise],

  // For businesses
  '/sponsorships': [to.advertise, to.getFeatured, to.heritageSponsor, to.businessApply, to.numbers, to.press],
  '/advertise': [to.sponsorships, to.getFeatured, to.businessApply, to.heritageSponsor, to.local, to.numbers],
  '/local/get-featured': [to.local, to.businessApply, to.advertise, to.sponsorships, to.partners],
  '/business/apply': [to.local, to.getFeatured, to.advertise, to.sponsorships],
  '/sponsor/heritage-2027': [to.heritage2027, to.sponsorships, to.advertise, to.getFeatured, to.numbers],
};

/** Cross-links for a page path. Returns an empty list when none are defined. */
export function getRelatedLinks(path: string): RelatedLink[] {
  return RELATED_LINKS[path] ?? [];
}

/** Cross-links for a vacation-rentals neighborhood page. */
export function getRentalAreaLinks(area: { slug: string; name: string }): RelatedLink[] {
  return [
    { href: `/hilton-head/${area.slug}`, label: `${area.name} neighborhood guide` },
    to.oceanfront,
    to.cost,
    to.bestTime,
  ];
}
