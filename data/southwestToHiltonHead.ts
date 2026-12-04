/**
 * Content for /southwest-airlines-to-hilton-head.
 *
 * Per CLAUDE.md, page content lives in data/ modules, not inline in JSX.
 *
 * Monetization note: the Southwest affiliate (via Impact / Points.com) pays
 * commission on Rapid Rewards *points purchases*, not on flight bookings —
 * Southwest has no flight-booking affiliate. The page is therefore framed as
 * genuine "how to fly Southwest to Hilton Head" help (the traffic driver) with
 * a single honest Rapid Rewards points callout (the earning element). Keep any
 * factual claims here durable and verifiable — do not list specific seasonal
 * routes that churn.
 */

export const SOUTHWEST_HHI = {
  /** SAV is the practical airport for Hilton Head; HHH is on-island but limited. */
  airportCode: 'SAV',
  airportName: 'Savannah/Hilton Head International Airport',
  /** Southwest began SAV service March 2021 and continues to operate there. */
  serviceSince: 2021,
  driveMinutesToHhi: 45,
  driveMilesToHhi: 32,
} as const;

/**
 * Southwest's bag, seat, and fare rules. Southwest no longer checks two bags
 * free on every fare and no longer has open seating, so nothing on the page
 * may say otherwise. Every figure below was read from the two southwest.com
 * pages linked here on the `checkedOn` date. Fees change: re-read both pages
 * and update `checkedOn` whenever you touch this block.
 */
export const SOUTHWEST_POLICY = {
  checkedOn: 'December 2026',
  feesUrl: 'https://www.southwest.com/html/customer-service/travel-fees.html',
  faresUrl: 'https://www.southwest.com/fare-information/',
  /** Each way, on Basic, Choice, and Choice Preferred fares. */
  firstBagUsd: 45,
  secondBagUsd: 55,
} as const;

const { checkedOn, firstBagUsd, secondBagUsd } = SOUTHWEST_POLICY;

/** One checked bag each, both directions, for a family of four. */
const familyOfFourOneBagEachRoundTripUsd = firstBagUsd * 4 * 2;

export const SOUTHWEST_PERKS: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: 'Checked bags are no longer free on every fare',
    body: `Southwest used to check two bags free for everyone. It no longer does. As of ${checkedOn}, a first checked bag costs $${firstBagUsd} and a second costs $${secondBagUsd}, each way, on Basic, Choice, and Choice Preferred fares. Two checked bags are still included on Choice Extra fares and for A-List Preferred members, and A-List members and Rapid Rewards credit cardmembers get the first bag free. A carry-on and a personal item are free on every fare. For a beach week, price the bags before you compare fares: a family of four checking one bag each pays $${familyOfFourOneBagEachRoundTripUsd} round-trip.`,
  },
  {
    title: 'No cancellation fee on any fare',
    body: 'Plans shift. Southwest does not charge a cancellation fee on any fare if you cancel at least 10 minutes before departure. What comes back depends on the fare: Choice Preferred and Choice Extra refund to your original payment, while Basic and Choice return a flight credit (Basic credits expire six months after booking, Choice credits after twelve). That helps when a hurricane-season forecast wobbles or a wedding date moves. Pair it with travel insurance for non-refundable lodging.',
  },
  {
    title: 'Seats are assigned now, and the fare decides when you pick',
    body: 'Southwest has ended open seating. Choice, Choice Preferred, and Choice Extra fares let you choose a seat. Basic fares get a seat assigned at check-in and board last. If your group needs to sit together, compare Choice against Basic before you book the cheapest fare.',
  },
  {
    title: 'Nonstop into SAV from major hubs',
    body: "Southwest serves Savannah/Hilton Head International (SAV) nonstop from a rotating set of its hubs. Routes are seasonal — check southwest.com for current nonstops from your home city before defaulting to a connection.",
  },
];

export const SOUTHWEST_FAQS: ReadonlyArray<{ question: string; answer: string }> = [
  {
    question: 'Does Southwest fly to Hilton Head?',
    answer:
      'Not directly — Hilton Head Island Airport (HHH) is a small regional field. Southwest flies into Savannah/Hilton Head International (SAV), about 45 minutes and 32 miles from the island. SAV is the practical gateway for most Hilton Head trips, and Southwest has served it since 2021.',
  },
  {
    question: 'Which airport should I fly into for Hilton Head — SAV or HHH?',
    answer:
      'For Southwest and for most travelers, fly into Savannah/Hilton Head International (SAV). It has far more nonstop routes and lower fares than the on-island HHH field. The trade-off is a 45-minute drive to the island. HHH only makes sense if you find a convenient direct flight on a regional carrier and prize the shorter transfer.',
  },
  {
    question: 'How do I get from Savannah airport (SAV) to Hilton Head?',
    answer:
      'It is a straightforward 45-minute, ~32-mile drive up US-278. A rental car is the most flexible option — the island is 12 miles long and most beaches, restaurants, and golf courses are not walkable from a single base. Car services and rideshares also run the route if you would rather not drive.',
  },
  {
    question: 'Does Southwest still have free checked bags?',
    answer: `Not on every fare. As of ${checkedOn}, Southwest charges $${firstBagUsd} for a first checked bag and $${secondBagUsd} for a second, each way, on Basic, Choice, and Choice Preferred fares. Two checked bags are included on Choice Extra fares and for A-List Preferred members, and A-List members and Rapid Rewards credit cardmembers get the first bag free. A carry-on and a personal item are free on all fares. Confirm current fees on southwest.com before you book.`,
  },
  {
    question: 'Does Southwest still have open seating?',
    answer:
      'No. Southwest now assigns seats. Choice, Choice Preferred, and Choice Extra fares let you choose a seat, while Basic fares get a seat assigned at check-in and board last.',
  },
  {
    question: 'Can I use Rapid Rewards points to fly to Hilton Head?',
    answer:
      "Yes. Southwest award flights to SAV book through Rapid Rewards like any other route, with no blackout dates. If you're a little short on points for the award you want, you can buy, gift, or transfer Rapid Rewards points to top off your balance.",
  },
  {
    question: 'Is it cheaper to fly or drive to Hilton Head?',
    answer: `It depends on origin. From within the Southeast (Atlanta, Charlotte, Raleigh), driving usually wins on cost. From farther out, a Southwest fare into SAV plus a rental car is often competitive, but add checked-bag fees ($${firstBagUsd} and $${secondBagUsd} each way on most fares, as of ${checkedOn}) before you compare. See our full cost breakdown to model your trip.`,
  },
];
