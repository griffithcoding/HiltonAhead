# Photo-glass redesign for business leads — design

Date: 2026-12-04
Branch: `glass-b2b-redesign`
Status: awaiting owner approval

## Intent

Hilton Ahead is starting to position itself to local businesses as well as travelers. The redesign exists to produce more business leads. It is a means to that end: a page that looks better but brings no more leads has failed.

The site's value to a business is its traveler audience. So travelers stay the first audience on every page, and the business path is added alongside, not in place of, the travel guide.

## What the owner decided

| Question | Decision |
|---|---|
| Who does the homepage speak to first? | Travelers. Businesses get a clear path: a header button, a band on the homepage, a hub page. |
| What do we ask a business owner to do first? | Claim (or add) their directory listing. |
| What is the second ask? | Ask about pricing, through a short enquiry form on the offer pages. |
| Which glass look? | "Photo glass": a photograph fills the hero, tinted glass panels float over it, light frosted glass below. |
| Which pages are in scope? | The homepage, the pages that sell to businesses, and the highest-performing SEO pages. |
| How are the top SEO pages chosen? | Later, from Search Console data the owner will supply. Work starts now on the homepage and business pages. |
| What does the free claim promise? | Claiming is free, and so are the stats: a verified owner sees the calls, website clicks and enquiries the site sends them. Paid tiers are sold on placement and visibility. |
| Where do leads show up? | Notification emails are enough for launch. No admin list is built in this project. |

One question the owner has not answered: how claims are confirmed. See "Claim confirmation" below.

The mockup the owner chose is saved at `.superpowers/brainstorm/1100-1796400910/content/glass-directions.html` (option C). It is a sketch for direction, not a layout to copy.

## Goals

1. More business leads, counted as the monthly total of listing claim requests, new-business applications and pricing enquiries, compared with the month before launch.
2. One obvious path for a business owner from any page: header button → hub → find my listing → claim.
3. A consistent photo-glass look on every in-scope page.
4. No loss of traveler search performance on any page touched.

## Non-goals

- Redesigning any page outside the scope list below. Their layout and styling stay as they are.
- Changing prices, tiers, Stripe products or checkout behaviour.
- Rewriting traveler-facing copy. Hero text, headings and body copy on existing pages stay word for word unless this document says otherwise.
- New admin or CRM screens. Leads land in the tables and admin views that already exist.
- A privacy or terms page. The site has none; that is a known gap, tracked separately.

## Anti-goals

These would make the work a failure even if it ships:

- Traveler rankings or click-through fall because a title, description, H1, heading order, structured data block or internal link was changed or dropped.
- Any number shown to a business that is not true. No invented reach, traffic or conversion figures. Counts come from the site's own data at build time or are left out.
- Glass that costs legibility: text over a photo or a blur that fails WCAG AA contrast (4.5:1 for body text, 3:1 for large text).
- A hero image that makes the page slow to show its main content.
- The Fraunces typeface anywhere. The site uses Instrument Sans only.

## Constraints

- Project rules in `CLAUDE.md` apply. In particular: brand values only from `data/brand.ts`; content in `data/` modules, not inline in JSX; schema through the helpers in `app/lib/metadata.ts`; `public/llms.txt` and `public/llms-full.txt` are re-synced by hand when a public page is added; palette tokens, not raw hex, in components.
- Speakable selectors must keep matching real elements: `.faq-answer`, `.cluster-summary`, `.tldr-block`.
- Images load only from the hosts already allowed in `next.config.ts` (Unsplash, Pexels). Photos come from `data/photos.ts`.
- The CI job runs the Playwright suite on three browsers, including an axe contrast scan. It must stay green.
- One typeface, loaded in `app/layout.tsx`. Headings read `--font-display`, which points at the same font.

## Approaches considered

1. **A shared glass layer (chosen).** Add glass styles to `app/globals.css` and a small set of reusable components. In-scope pages swap their hero and call-to-action sections for these. Nothing else on the site changes. Trade-off: each in-scope page is edited by hand, so the look spreads only as far as we take it. That is what the scope rule asks for.
2. **A separate layout for redesigned pages** (a route group with its own layout). Clean isolation, but it means moving page files and keeping two headers and footers in step. More churn for no visible gain.
3. **A site-wide theme switched on per page.** Least code, but glass styles could leak into pages the owner said not to touch, and a mistake would show up site-wide.

The owner talked in outcomes and left the method to the builder; approach 1 was stated as the builder's pick and not objected to.

## Scope

### Phase 1 (now)

| Page | What changes |
|---|---|
| `/` (homepage) | Photo-glass hero, a "Plan today" tools card, a business band, light glass surfaces on the lower sections |
| `/for-business` (new) | The business hub: claim search, proof, how it works, the three offers, pricing enquiry form, FAQ |
| `/local/get-featured` | Photo-glass hero, glass tier cards, claim button, pricing enquiry form |
| `/advertise` | Same treatment |
| `/sponsorships` | Same treatment |
| `/sponsor/heritage-2027` | Hero and enquiry-form panel only; the rest of the page keeps its own design |
| `/business/apply` | Glass form panel and photo hero, so the path feels like one journey |
| `/business/claim/[slug]` | Glass panel around the existing claim form (page stays noindex) |
| Header, every page | One new button, "List your business". This is the only change outside the scope list and the owner was told about it. |

`/partners` and `/press` are traveler-facing trust pages and stay as they are.

### Phase 2 (when Search Console data arrives)

Apply the photo-glass hero and a compact business band to the top pages by clicks. The number of pages is the owner's call once the data is in; plan for five to eight. Phase 1 must leave the hero and the band reusable enough that each of these is a small change per page.

## The glass system

Two glass surfaces, defined once in `app/globals.css`:

- **Light glass**, for panels on the page body: a translucent white surface, a bright hairline border, a soft ink shadow, a background blur. Used for cards, bands, forms.
- **Tinted glass**, for anything over a photograph: a translucent ink surface with a pale border and the same blur. Text on it is white or near-white.

Rules:

- Body sections sit on the existing sand background with soft washes of `ocean`, `coral` and `gold` behind glass panels, so the blur has colour to work with. Washes are decorative only and carry no content.
- Blur is used on a handful of elements per screen (header, hero panels, a band, cards in view). It is not applied to long lists or to elements that animate while scrolling.
- Where the browser has no `backdrop-filter`, or the visitor asks for reduced transparency, the surfaces fall back to a near-opaque fill with the same border. Content must read correctly in the fallback.
- Every photo hero has a dark gradient scrim under the tinted glass, so contrast does not depend on which photo is used.
- Corner radii, borders and shadows come from shared tokens, not per-component values.
- Existing type classes (`.display`, `.display-italic`, `.eyebrow`) are reused. `.eyebrow` is unlayered and beats Tailwind colour utilities; colour variants follow the existing `.eyebrow-cream` pattern.

## Components

New, reusable (names are suggestions):

- **PhotoHero** — full-width photograph with scrim; slots for a tinted-glass copy panel and an optional side card. The image is the page's largest element, so it loads with priority, at responsive sizes, through `next/image`. Takes the heading level and heading content from the page, so each page keeps its exact H1.
- **GlassPanel** — the light or tinted surface as a wrapper, so pages do not repeat the styles.
- **BusinessBand** — the "For Hilton Head businesses" band: a line with the live listing count, one sentence of benefit, the claim search, and a "See pricing" link to the hub. A compact variant exists for Phase 2 pages.
- **ClaimListingSearch** — a text field that matches what the owner types against the directory's business names. A match links to that business's claim page (`/business/claim/[slug]`, where the slug is `Business.id`). No match offers "Add your business", linking to `/business/apply` with the typed name carried over. Works with the keyboard and announces results to screen readers. It matches in the browser against a short list of names and ids passed from the server: the site search index (`app/lib/search/corpus.ts`) holds no businesses, and the page must work with no database (see Testing).
- **Header glass variant** — the existing header, drawn as a tinted-glass bar when it sits over a photo hero. The default header is unchanged on every other page. Today the header renders inside each page's padded 1280px wrapper under a masthead ribbon, so every in-scope page's wrapper is restructured to let the hero run full width.

Reused, with the small changes noted:

- Claim flow: `/business/claim/[slug]`, `ClaimRequestForm`, `startBusinessClaim` / `verifyBusinessClaim` in `app/business/claim/actions.ts`. No change to behaviour.
- Apply flow: `/business/apply`, `BusinessApplyForm`, `submitBusinessApplication`. The form gains one optional input, the business name to prefill, because it takes no props today.
- Pricing enquiry: `components/local/BusinessInquiryForm.tsx`, which posts to `/api/business-inquiry`. It is mounted on no page today. It needs two changes: interest options that match the three offers (its current options are standard, exclusive, unsure), and a way for a page to preselect its own offer. `tier_interest` is free text in the route and in migration `002`, so no migration is needed. Its industry field is required; keep that.
- Tier data: `B2B_TIERS` and `AD_TIERS` in `data/pricing.ts`, `sponsorshipTiers` in `data/partners.ts`. Checkout and Calendly buttons stay where they are.

## Page designs

### Homepage

Order of sections, top to bottom:

1. Header (glass variant) over the hero photo.
2. **Photo hero.** The existing hero copy from `data/hero.ts`, unchanged, in a tinted-glass panel. The H1 text stays exactly as it is today. Beside it, a tinted-glass "Plan today" card linking to three live tools: tide charts, beach day planner, tee times.
3. Island flyover, photo rail, insider proof, latest posts — content unchanged; cards take the light glass surface.
4. Local directory preview — unchanged content, light glass cards.
5. **Business band**, directly after the directory preview. (Builder's call: the sketch showed it under the hero, but travelers are the first audience and a business owner who has just seen the directory is the right reader for it. The header button covers the top of the page.)
6. FAQ, newsletter signup, footer — unchanged content.

The homepage also renders a packing-list aside and `FinalCta` (which shows nothing while trip planning is off). Both stay exactly as they are.

The current three-photo hero collage is replaced by the single hero photograph. The hero's buttons keep their current behaviour, including the feature-flag checks. The H1 keeps its current structure: one screen-reader heading with the visible lines marked as decorative.

### `/for-business` (new)

1. Photo hero with the main ask in it: a heading that says what the business gets, one supporting sentence, and the claim search.
2. Proof strip: number of businesses listed and number of categories, both computed from `data/localBusinesses.ts`, plus a statement that calls, website clicks and enquiries are tracked per listing. No other figures.
3. How it works, three steps: find your listing, tell us it is yours, see what the site sends you. The second step must describe what really happens (see "Claim confirmation").
4. The three offers as glass cards — directory listings, ad slots, sponsorships — each with its "from" price read from the data modules and a link to its page.
5. Pricing enquiry form.
6. Short FAQ, with FAQPage structured data and `.faq-answer` on each answer.
7. Breadcrumbs, visible and in structured data.

Page copy lives in a new data module. The page gets a title of 60 characters or fewer and a description of 120–160 characters through `generatePageMetadata`, and is added to the sitemap, the header's business menu, the footer, and both `llms` files.

### Offer pages (`/local/get-featured`, `/advertise`, `/sponsorships`)

- The current hero becomes a photo hero. Heading text, title and description do not change.
- Tier cards take the light glass surface. Prices, inclusions and checkout buttons do not change.
- The primary button in the hero is "Claim your listing", going to the hub's claim search. `/local/get-featured` has no hero button today, so this is new there. `/sponsorships` has a Calendly button in its hero; it stays as the second button.
- A pricing enquiry form is added above the FAQ, with that page's offer preselected. The existing email link stays as a fallback.
- Existing FAQ blocks, structured data and related-link rails stay.

### `/sponsor/heritage-2027`, `/business/apply`, `/business/claim/[slug]`

Surface changes only, as listed in the scope table. Fields and server actions are untouched; the only form change is the optional name prefill on the application form.

### Header button

A "List your business" button linking to `/for-business`, in the slot the trip-planning button used before that feature was switched off. Label and link live in `data/nav.ts`. The existing "Business Login" link stays. The mobile menu gets the same entry. If trip planning is switched back on, both buttons must fit; the business button then takes the quieter style.

## Claim confirmation

How claims work today, from the code:

- No business in `data/localBusinesses.ts` has an owner or routing email set. So `startBusinessClaim` never takes its automatic email-verification path: every claim goes to the owner for manual review, and the claim page already tells the visitor that.
- If the production `businesses` table has not been seeded (`scripts/seed-businesses.ts`), a claim is written to `business_applications` instead. Either way the owner gets a notification email.

The owner was asked whether to launch on manual review with a stated turnaround or to add owner emails first, and did not answer. Until they do, this is the builder's call:

- Launch on manual review, with no prerequisite work.
- All copy describes manual review and promises no turnaround: "We review each claim and email you when it is confirmed." Nothing says the claim is instant or verified by email.
- If the owner later names a turnaround, it is a one-line copy change in the hub's data module.

## Free and paid

- The site already states that a baseline listing is free (`app/business/apply/page.tsx`, and the "Standard Listing — Free" option in the enquiry form), and the portal shows stats to any verified owner. The claim pitch matches that: claim free, see your stats free.
- The directory offer card shows the paid tiers from `B2B_TIERS`, starting at Listed, sold on placement and visibility.
- The Listed tier's inclusions in `data/pricing.ts` still name a verified listing and basic analytics, which now overlap with what is free. Do not edit pricing data in this project. Raise the overlap with the owner in the pull request so they can reword it.

## Measuring leads

- Leads reach the owner as notification emails. No admin screen reads `business_claim_requests`, `business_applications` or `business_inquiries`, and none is added here.
- Baseline before launch: the number of rows created in the previous 30 days in each of those three tables. The builder has no access to the production database, so the builder supplies one query and the owner runs it in Supabase. The three numbers go in the pull request. Expect the enquiry count to be near zero: only the Heritage form posts to that endpoint today.
- After launch: the same query, 30 days on.
- Analytics events (GA4 is already on every page) for: header button click, claim search used, claim search match chosen, "add your business" chosen, enquiry submitted. Each carries the page it happened on, so we can see which pages produce leads.

## Protecting search performance

- On every existing page touched: title, description, canonical, H1 text, heading order, structured data, related-link rails and FAQ content are unchanged. The check is a before/after comparison of the rendered HTML for these fields on each page.
- The `seo-before-after` scorecard is run before and after; no dimension may drop.
- Hero images: one per page, served at responsive sizes, with a fixed aspect so the layout does not shift.

## Accessibility and speed

- WCAG AA contrast on all text, checked by axe on the homepage and `/for-business` in the test suite, and by eye on each photo hero.
- Visible keyboard focus on glass surfaces.
- Reduced-transparency and reduced-motion preferences respected.
- The homepage's largest element should render within 2.5 seconds on a mid-range phone connection. If the hero photo cannot meet that, the photo gets smaller before the design gets heavier.

## Testing

- A new Playwright spec for the business path: the header button is on the homepage and leads to the hub; searching a known business name offers its claim page; a name that matches nothing offers the application page with the name carried over; the hub passes the axe scan.
- The homepage is added to the axe scan. Axe runs only inside `tests/packing-list.spec.ts` today (WCAG A and AA, critical and serious findings, `aria-hidden` excluded); reuse those settings so all scanned pages are held to one standard.
- The suite runs against a local production build with no Supabase settings, in CI and locally. The hub, the claim search and every in-scope page must render fully without a database.
- The existing suite stays green on all three browsers.
- No test submits a form against the live site.

## Left to the builder

- Exact token values (opacity, blur radius, radii, shadows), tuned for contrast and for how the chosen photos look.
- Which photo from `data/photos.ts` goes on which page.
- Component names and file layout.
- Wording of new copy on `/for-business`, the business band and the pricing form headings, in the site's existing voice. The owner reviews it in the pull request.
- The order of work within Phase 1.

## Open inputs from the owner

- How claims should be confirmed: manual review with a stated turnaround, or owner emails added to listings first so claims verify by email.
- The Search Console pages export that starts Phase 2.
- Any true audience figures (monthly visitors, newsletter subscribers) the owner wants shown on the hub. Without them the hub shows only the directory counts.
