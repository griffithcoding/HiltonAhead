# Site Brief — Hilton Ahead

> Read by: keyword-fanout-map · seo-content-writer · onpage-optimizer ·
> internal-link-architect · ai-visibility-checker
>
> Anything marked ⚠️ verify was inferred from the website and needs a human to
> confirm it. Anything marked ⚠️ NEEDS INPUT could not be determined at all.
>
> Last updated: 2026-12-01

---

## Part 1 — Business

- **Business name:** Hilton Ahead (legal name: Hilton Ahead Travel Co.)
- **Domain:** hiltonahead.com
- **Industry / niche:** Independent, single-author destination travel guide for
  Hilton Head Island, SC. Monetised by affiliate bookings and a paid local
  business directory — **not** by selling trips.
- **What they actually sell (one sentence):** Nothing to the reader — the site
  earns from affiliate commissions when readers book lodging and gear through it,
  and from local businesses paying for directory listings and ad placements.
- **Price positioning:** No consumer price point. B2B directory is mid-market:
  Listed $600/yr, Featured $1,800/yr, Signature $4,800/yr.

> **Posture note, load-bearing for every skill.** `data/features.ts` turns the
> consumer business off: `consumerProductsEnabled = false`, `servicesEnabled =
> false`, `tripPlanningEnabled = false`. `/services` and `/itinerary` return 307
> redirects and are excluded from the sitemap; `/api/checkout` rejects B2C tiers
> server-side. Do not write copy that offers trip planning, itineraries,
> consulting or concierge service. The site is a guide, not an agency.

### Services or products

1. Travel guides — lodging/villas, golf, beaches, dining, timing and weather
2. Local business directory (`/local/[industry]`) — the paid B2B product
3. Comparison and decision pages — island vs island, resort vs resort

**Money pages** (internal links should be prioritised towards these):
- `/cost-of-hilton-head-trip` — Stay22 affiliate, high commercial intent
- `/hilton-head-packing-list` — 36-product Amazon grid
- `/vacation-rentals/*` (6 pages) — Stay22 lodging, the consolidated booking funnel
- `/hilton-head-tee-times`, `/hilton-head-golf-courses` — GolfNow affiliate
- `/local/*` — the pages the directory subscription is sold against

### Service area

- **Primary location(s):** Hilton Head Island, South Carolina
- **Towns / suburbs / regions that matter:** Sea Pines, Palmetto Dunes, Forest
  Beach, Shelter Cove, Port Royal, Mid-Island, Harbour Town, Bluffton, Palmetto
  Bluff, Daufuskie Island
- **Country for search data:** United States (`location_code` 2840) — confirmed
  working against the Keywords Data API on 2026-12-01
- **Language for search data:** English (`en`)

### Competitors

Verified against live US-desktop DataForSEO SERP pulls, 2026-12-02. Full
evidence in `reports/Hilton Head SEO competitor domains.md`.

1. **hiltonheadisland.com** — the timing monopoly. Organic #1 on "best time to
   visit hilton head", the "island" variant *and* "cheapest time to visit hilton
   head", all three from one URL (`/best-time-year-visit-hilton-head-island/`).
   Absent from all three comparison SERPs.
2. **hiltonheadisland.org** — broadest footprint. #2 on both advisory stay
   queries, #1 on "hilton head weather by month", #6–7 on timing, #13 on
   "hilton head villas". Also the gatekeeper of transactional golf. Ranks on
   none of the comparison queries.
3. **reddit.com** — hardest competitor on our best queries. Organic #1 on "best
   places to stay hilton head", #3 "where to stay", and #1 on *both* "hilton head
   vs charleston" and "hilton head vs kiawah". Page one on 6 of 7 timing and
   comparison queries. A platform, not a business rival — but it holds the slots
   our comparison pages compete for, and better prose will not displace it.

**Near-misses:** `travel.usnews.com` (only large publisher with a durable
foothold — #2 on all three timing queries) and `facebook.com` Groups (page one
on 6 of 7, positions #2–6).

**Structural peer worth studying:** `insidehhi.com` — an independent Hilton Head
guide ranking ~#7 on "best golf courses hilton head" off a single `/golf-guide/`
URL. And `travellemming.com` is the proof the model works: organic #5 and #6 on
the two advisory stay queries, above Expedia, TripAdvisor and US News.

> ⚠️ **Do not call any of these "the DMO" yet.** Four Hilton Head domains present
> as official — hiltonheadisland.org, hiltonheadisland.com, hiltonhead.com
> (whose own title claims "The Official Travel & Tourism…") and hhi.com — plus a
> fifth lookalike, hiltonheadsc.org. Outbound fetches to all of them failed with
> `getaddrinfo ENOTFOUND`; they are outside this session's network allow-list, so
> every classification is inferred from SERP metadata alone. Needs allowlisting
> and on-site confirmation before publication.

**Corrected negatives** — named as candidates, rank nowhere on page one (bounded
by depth: top-10 timing/comparison, top-20 lodging): `wanderlog.com`,
`gogaffl.com`, `yopki.com`, `southernliving.com`, `travelandleisure.com`,
`hiltonheadvacation.com`, `explorehiltonhead.com`, `destinationhiltonhead.com`
(the real operator is `destinationvacationhhi.com`). `vacasa.com` is a
rental-query competitor only — nowhere on timing or comparison intent.

### Cluster reality, load-bearing for content decisions

- **Transactional lodging is structurally closed.** 0 of 40 editorial results
  across four page-one rental SERPs. Page one is property managers and booking
  engines; the #1 is whoever owns the place. Write this off for organic capture —
  the paid directory, not the affiliate guide, is the instrument there.
- **Advisory and comparison queries are open.** Comparison is the softest field in
  the dataset: no major travel publisher ranks on any of the three, UGC takes 13
  of 30 page-one slots, and much of it is stale — a TripAdvisor thread from 2013,
  a Fodor's thread from 2002.
- **Our own baseline:** organic #4 "hilton head vs charleston", #4 "vs kiawah",
  #9 "vs myrtle beach" — page one on three of three. ~#9 on "hilton head golf
  courses". AI-cited on 2 of 6 queries, more than the presumptive DMO. Absent
  from the top 20 of all eight lodging SERPs.
- **Known defect:** the Charleston position is won by the `/hilton-head-vs-kiawah`
  URL, not the dedicated Charleston page. Google is conflating the entities.

### Goals

- **Primary goal:** Affiliate booking clicks (lodging first), then directory
  subscriptions. Secondary and strategic: being cited by ChatGPT / Claude /
  Gemini / Perplexity for Hilton Head queries — the site is deliberately
  engineered for this (crawler allow-list in `app/robots.ts`, hand-maintained
  `llms.txt` / `llms-full.txt`, Speakable schema, TLDR and QuickFact blocks).
- **What a customer is worth, roughly:** Directory: $600–$1,800/yr recurring.
  Affiliate per-booking value ⚠️ NEEDS INPUT — no EPC data yet; tracking IDs were
  only configured in late November 2026.
- **What this business will NOT do:** Sell trip planning, itineraries, consulting
  or concierge service (switched off deliberately). Run display advertising —
  rejected because it degrades the crawlable, citable page structure the LLM-SEO
  strategy depends on, and undercuts the brand.

### Proof and assets

- **Real numbers the business can claim:** Full-time Hilton Head Island residency.
  **Nothing else.** Earlier tenure and volume claims ("255+ trips advised",
  years-on-island) were deliberately removed from `data/hero.ts` and
  `data/founder.ts` during the pivot — do not reintroduce them.
- **Case studies / results that actually exist:** None. `/stories/*` are labelled
  sample itineraries, not client work. Do not present them as case studies.
- **Certifications, awards, associations, memberships:** ⚠️ NEEDS INPUT — none
  published on the site.
- **Years in business / team size:** One person, writing by hand. Years in
  business ⚠️ NEEDS INPUT — deliberately unstated since the pivot.

### Author identity (for author bios and E-E-A-T)

- **Who is credited as author:** William Griffith
- **Their credentials, in one line:** Founder & Editor; full-time Hilton Head
  Island resident who drives past the villas before recommending them
- **Author page URL:** https://www.hiltonahead.com/founder

### The call to action

- **Primary CTA:** The free **2027 RBC Heritage Survival Kit** guide, plus the
  monthly newsletter ("Know the best weeks first"). ⚠️ verify — inferred, see note.
- **Where it points:** `/guides/2027-rbc-heritage` and the newsletter form
- **What happens after the click:** Guide download / newsletter subscription.
  There is no paid conversion step for readers any more.
- **Phone:** None published (`brand.contact.phone` is empty)
- **Address (exactly as it should appear everywhere):** Hilton Head Island, SC —
  no street address published

> ⚠️ **Inconsistency to resolve.** `data/brand.ts` still declares
> `cta.label = 'Plan my trip'` pointing at `/itinerary`, but
> `tripPlanningEnabled = false` gates that button out of the Hero, header, mobile
> menu and final CTA band, and `/itinerary` 307s to the homepage. The declared
> primary CTA is therefore one the site no longer shows. Confirm what the real
> primary CTA now is before any skill writes a CTA.

---

## Part 2 — Voice

> Codified in `docs/brand/voice-audit-2026-05-21.md`. This section is observed,
> not inferred.

### Tone in three words

Editorial-casual, quietly expert, sensory.

### The reader

- **Who is reading:** A US traveller planning a Hilton Head trip — first-timers
  deciding when to come and where to stay, golfers, families on a school
  calendar, couples, and Heritage-week attendees. ⚠️ verify on relative weighting.
- **Reading level:** Flesch-Kincaid ~64 on the live best-time page — plain words,
  long-form magazine register.
- **What they are afraid of:** Booking the wrong villa — the canal-facing unit
  marketed as "oceanfront", the resort mid-renovation, the week that turns out to
  be peak-crowded or peak-priced. Paying the tourist research tax.
- **What would make them trust this business:** Specificity only a resident could
  have — which bike path floods, which table catches the last light, which
  building to ask for.

### Say / don't say

| Always | Never |
|--------|-------|
| salt, slow, late, oak, light, marsh, quiet, barefoot, pluff, glassy, hard-packed, sun-bleached, "the one with…" | best, top, premier, ultimate, world-class |
| Plain words and specific nouns — "hard-packed sand", not "premier beachfront" | expert, exclusive, luxury, paradise, dream |
| A time of day: "first light", "7:14 p.m., late June" | **curated** — every Hilton Head site says it |
| Two senses, not just sight — sound, warmth, salt, pluff mud at low tide | unforgettable, amazing, stunning |
| "travel guide", "booking site" | "travel agency", "trip planning", "concierge" (switched off) |

### Sentence style

- **Person:** First person singular or the editorial "we" for the site; since the
  pivot the homepage says "This site lays it out…" rather than "We plan it…".
  Avoid service-provider "we" that implies doing the trip for the reader.
- **Contractions:** Yes.
- **Humour:** Dry, occasional, never goofy. The aside, not the punchline.
- **Sentence length:** Varied, magazine rhythm. Exclamation marks almost never.
- **Anything structural to always do or never do:** Put the reader's body in the
  scene. Imply the story rather than narrate it — the reader does half the work.
  Lead a guide page with the direct answer in sentence one, then the atmosphere.

### Words from the business's own mouth

> "The island is twelve miles long and you have seven days. Somewhere in there is
> the villa with the porch facing the right way, the 7 p.m. table at Skull Creek
> (the one that was somehow fully booked when you called), and the tee time at
> Harbour Town that opens up two Tuesdays before your trip if you know to ask."

> "A 47-year-old island local with a New Yorker subscription and salt in their
> hair. Hosts the table you want to be at. Doesn't try to sell you the island —
> knows the island already sold itself the second you saw it from the bridge."

> "Villas chosen by porch and shade. Tee times sequenced by tide. Dinner tables
> that catch the last ten minutes of light."

---

## Hard content rules

Things no skill may ever do on this site:

- Never describe Hilton Ahead as a travel agency, or offer trip planning,
  itineraries, consulting or concierge service. The consumer products are
  switched off in `data/features.ts` on purpose.
- Never reintroduce removed proof claims — trip counts, years on the island, team
  size, testimonials or review aggregates. The pivot stripped them deliberately.
- Never take a brand-surface value (name, domain, colour, CTA target, contact
  email, social links) from anywhere but `data/brand.ts`; never hardcode one.
- Never add a `Disallow` for any LLM crawler in `app/robots.ts` — the allow-list
  there is the whole GEO strategy.
- Never invent statistics, results, reviews or credentials.
- Never cite a source that was not fetched and confirmed in that run.
