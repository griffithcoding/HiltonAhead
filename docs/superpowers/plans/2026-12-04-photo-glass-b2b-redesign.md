# Photo-Glass B2B Redesign (Phase 1) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give the homepage and the business-facing pages a photo-glass look and one obvious path for a business owner (header button → hub → find my listing → claim), so the site produces more business leads without costing traveler search performance.

**Architecture:** A shared glass layer: tokens and three surface classes in `app/globals.css`, plus a few reusable components (`GlassPanel`, `PhotoHero`, `ClaimListingSearch`, `BusinessBand`, `BusinessEnquirySection`). In-scope pages swap their hero and call-to-action sections for these by hand; no other page changes. All new copy lives in one data module, `data/forBusiness.ts`. A rendered-HTML guard (`tests/seo-fields.spec.ts`) is recorded before any change and must keep passing.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript strict, Tailwind 4 (CSS config in `app/globals.css`), `next/image`, Playwright 1.59 with `@axe-core/playwright`. No unit-test runner: pure functions are tested from Playwright specs that import them directly.

**Spec:** `docs/superpowers/specs/2026-12-04-photo-glass-b2b-redesign-design.md` — read it before starting any task.

## Global Constraints

- Work on branch `glass-b2b-redesign` in the main checkout. Do not use git worktrees.
- Stage files by name. Never `git add -A` or `git add .`: `docs/superpowers/specs/2026-11-05-noble-harbor-crm-design.md` is untracked, belongs to other work, and must not be committed. Do not push or open a pull request; the owner asks for that separately.
- End every commit message with `Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>`.
- Typeface: Instrument Sans only. Never Fraunces, never a serif or monospace face on a public page.
- Brand values (name, domain, contact email, scheduling links) only from `data/brand.ts`. Content in `data/` modules, not inline in JSX. Palette tokens, not raw hex, in components; raw colour values are allowed only in `app/globals.css` token definitions.
- Schema only through helpers in `app/lib/metadata.ts`. Speakable selectors `.faq-answer`, `.cluster-summary`, `.tldr-block` must keep matching real elements.
- On every existing page touched: title, description, canonical, H1 text, heading order, structured data, related-link rails and FAQ content are unchanged. Traveler-facing copy stays word for word.
- Do not edit `data/pricing.ts`, `data/partners.ts`, Stripe products, checkout or Calendly behaviour, server actions, or the `/api/business-inquiry` route. No migration.
- No number shown to a business unless it is computed from the site's own data at build time. No invented reach, traffic or conversion figures.
- Claim copy describes manual review and promises no turnaround. The fixed sentence is: "We review each claim and email you when it is confirmed." Nothing says a claim is instant or verified by email.
- Fixed labels: header button "List your business" → `/for-business`; hero button "Claim your listing" → `/for-business#claim`; band link "See pricing" → `/for-business#offers`; no-match link "Add your business" → `/business/apply?name=<typed name>`.
- Text over a photo sits inside a tinted glass surface and meets WCAG AA (4.5:1 body, 3:1 large) whatever the photo.
- Blur (`backdrop-filter`) only on the header, hero panels, the band and form panels. Repeated cards in grids use the no-blur card surface.
- Images only from hosts already allowed in `next.config.ts`; photos from `data/photos.ts`. Do not pass `quality` to `next/image` (Next 16 rejects values outside its configured list).
- Every in-scope page renders fully with no Supabase settings. No test submits a form to a real endpoint: stub the request with `page.route`.
- `public/llms.txt` and `public/llms-full.txt` are edited by hand when `/for-business` is added.

## Running tests

- One spec, fast loop: `npx playwright test tests/<file>.spec.ts --project=chromium --reporter=line`, with `SITE_OFFLINE=false`, `NODE_OPTIONS=--max-old-space-size=4096` and `PLAYWRIGHT_HTML_OPEN=never` set. Playwright reuses whatever is already serving `http://localhost:3000`; with nothing running it builds and starts the production app first (several minutes).
- For a quick loop start the dev server through the preview tool (`.claude/launch.json`), never through a shell. Stop it before the full run in Task 8, which must hit a production build.
- If `npm run dev` panics on Windows, delete any stray file named `nul` in the repo root and clear `.next`.

## Review Focus

Failure modes the spec implies that are most likely to reach a real person, each pinned to a test in the task that owns the code:

1. **A bright photo behind hero text** (white sand, pale sky). Expected: text still reads at AA. Pinned in Task 2, "hero text passes AA against a white photo".
2. **A business name typed the way owners type it**: missing "The", apostrophes, `&` for "and", accents, stray punctuation, regex characters, or a business that appears in two categories. Expected: one sensible match per business, never a crash. Pinned in Task 3, the `matchListings` tests and "claim listings are unique".
3. **A hostile or oversized `?name=` on `/business/apply`** (300 characters, repeated parameter, markup). Expected: first value, cut to 120 characters, shown as plain text. Pinned in Task 7.
4. **A browser with no `backdrop-filter`, or a visitor who asks for reduced transparency.** Expected: near-opaque surfaces, same content, readable. Pinned in Task 2, "reduced transparency falls back to solid surfaces"; Firefox and WebKit run every page test.
5. **Narrow and in-between widths** (375, 768, 1024). Expected: the extra header button never pushes the header off-screen or wraps the wordmark; hero panels stay inside the viewport. Pinned in Task 2 ("hero fits a 375px screen") and Task 5 ("header fits at every width").

## File map

| File | Responsibility | Task |
|---|---|---|
| `tests/seo-fields.spec.ts`, `tests/fixtures/seo-baseline.json` | Rendered SEO fields of the seven existing in-scope pages must not regress | 1 |
| `tests/helpers/axe.ts`, `tests/helpers/analytics.ts` | The one axe standard for every scanned page; reading analytics events without sending them | 3 |
| `app/globals.css` | Glass tokens, `.glass`, `.glass-tint`, `.glass-card`, `.on-photo`, `.glass-wash`, fallbacks | 2 |
| `components/glass/GlassPanel.tsx` | Glass surface wrapper | 2 |
| `components/glass/PhotoHero.tsx` | Full-width photo, scrim, glass header, copy panel, optional side card | 2 |
| `components/sections/Header.tsx`, `components/MobileMenu.tsx` | `variant` prop (2); "List your business" button (5) | 2, 5 |
| `components/sections/Hero.tsx`, `components/sections/PlanTodayCard.tsx`, `data/hero.ts` | Homepage hero on `PhotoHero`; "Plan today" card | 2 |
| `app/lib/claimSearch.ts` | Pure, client-safe name matching | 3 |
| `app/lib/claimListings.ts` | Server-side list of `{id, name, category}` and directory counts | 3 |
| `app/lib/analytics.ts` | `trackBusinessPath` | 3 |
| `data/forBusiness.ts` | All new business copy, enquiry interest options, offers | 3, 4 |
| `components/business/ClaimListingSearch.tsx`, `BusinessCtaLink.tsx`, `BusinessBand.tsx` | Claim search, tracked CTA link, the band | 3 |
| `components/local/BusinessInquiryForm.tsx`, `components/business/BusinessEnquirySection.tsx` | Enquiry form options, preselect, labels; section wrapper | 4 |
| `app/for-business/page.tsx`, `app/sitemap.ts`, `data/footerLinks.ts`, `data/nav.ts`, `public/llms*.txt` | The hub and its inbound links | 4, 5 |
| `app/local/get-featured/page.tsx`, `app/advertise/page.tsx`, `app/sponsorships/page.tsx`, `components/pricing/PricingTiers.tsx` | Offer pages | 6 |
| `app/business/apply/page.tsx`, `components/business/BusinessApplyForm.tsx`, `app/business/claim/[slug]/page.tsx`, `app/sponsor/heritage-2027/page.tsx` | Surface changes; name prefill | 7 |
| `scripts/lead-counts-30d.sql` | The baseline query the owner runs | 8 |

---

### Task 1: Record the SEO baseline guard

Runs on untouched code. Everything after this task must keep it green.

**Files:**
- Create: `tests/seo-fields.spec.ts`
- Create: `tests/fixtures/seo-baseline.json` (generated)
- Commit also: `docs/superpowers/specs/2026-12-04-photo-glass-b2b-redesign-design.md`, `docs/superpowers/plans/2026-12-04-photo-glass-b2b-redesign.md`

**Interfaces:**
- Produces: `tests/seo-fields.spec.ts`, which every later task runs. Fixture shape, keyed by path:
  `{ status: number; title: string; description: string | null; canonical: string | null; robots: string | null; h1: string[]; headings: { level: 2 | 3; text: string }[]; jsonLd: unknown[]; internalLinks: string[] }`. Text is whitespace-collapsed; `internalLinks` is the sorted unique set of `a[href]` values starting with `/` in the whole document; `jsonLd` is every `script[type="application/ld+json"]` parsed, in document order.

- [ ] **Step 1: Write the spec**

```ts
const PAGES = ['/', '/local/get-featured', '/advertise', '/sponsorships',
  '/sponsor/heritage-2027', '/business/apply', '/business/claim/salty-dog-cafe'];
const UPDATE = process.env.UPDATE_SEO_BASELINE === '1';

for (const path of PAGES) {
  test(`SEO fields unchanged on ${path}`, async ({ page }) => {
    const now = await readSeoFields(page, path);      // goto + extract, shape above
    expect(now.status).toBe(200);
    if (UPDATE) { saveBaseline(path, now); return; }  // chromium only: skip other projects in update mode
    const was = loadBaseline(path);
    expect(now.title).toBe(was.title);
    expect(now.description).toBe(was.description);
    expect(now.canonical).toBe(was.canonical);
    expect(now.robots).toBe(was.robots);
    expect(now.h1).toEqual(was.h1);
    expect(now.jsonLd).toEqual(was.jsonLd);
    // headings may be added, never removed or reordered
    expect(isOrderedSubsequence(was.headings, now.headings)).toBe(true);
    // internal links may be added, never dropped
    expect(was.internalLinks.filter((h) => !now.internalLinks.includes(h))).toEqual([]);
  });
}
```

- [ ] **Step 2: Generate the baseline from untouched code**

Run: `UPDATE_SEO_BASELINE=1 npx playwright test tests/seo-fields.spec.ts --project=chromium --reporter=line`
Expected: 7 passed, and `tests/fixtures/seo-baseline.json` has seven keys, each with `status: 200`. If a page is not 200 in a build with no Supabase settings, stop and report: the spec assumes all seven render without a database.

- [ ] **Step 3: Run it in compare mode, twice, to prove it is stable**

Run: `npx playwright test tests/seo-fields.spec.ts --reporter=line`
Expected: 21 passed (7 pages × 3 browsers). If a JSON-LD value differs between runs (a build timestamp, for example), strip only that key in `readSeoFields`, name it in a comment, regenerate, rerun.

- [ ] **Step 4: Take the local "before" scorecard**

With a production build of the untouched code serving `http://localhost:3000`, run: `node ~/.claude/skills/seo-before-after/scripts/audit.js --url http://localhost:3000 --codebase . --label glass-before --out ~/.claude/skills/seo-before-after/snapshots/hiltonahead.com/2026-12-04-glass-before-local.json`
Expected: a JSON snapshot is written. Task 8 compares against it.

- [ ] **Step 5: Commit**

```bash
git add tests/seo-fields.spec.ts tests/fixtures/seo-baseline.json docs/superpowers/specs/2026-12-04-photo-glass-b2b-redesign-design.md docs/superpowers/plans/2026-12-04-photo-glass-b2b-redesign.md
git commit -m "test: guard rendered SEO fields on pages the glass redesign touches"
```

---

### Task 2: Glass foundation and the homepage hero

**Files:**
- Modify: `app/globals.css` (tokens inside `:root` after line 64; classes after the `.eyebrow-cream` rule near line 158)
- Create: `components/glass/GlassPanel.tsx`, `components/glass/PhotoHero.tsx`, `components/sections/PlanTodayCard.tsx`
- Modify: `components/sections/Header.tsx`, `components/MobileMenu.tsx`, `components/sections/Hero.tsx`, `data/hero.ts`, `app/page.tsx:52-55`
- Test: `tests/glass.spec.ts`

**Interfaces:**
- Produces, CSS tokens (unitless numbers, read by the tests): `--glass-tint-alpha: 0.55`, `--hero-scrim-min: 0.30`, `--on-photo-soft-alpha: 0.9`. Also `--glass-radius`, `--glass-blur` (`blur(20px) saturate(150%)`), `--glass-light-bg` (white at 62%), `--glass-light-border`, `--glass-light-shadow`, `--glass-tint-bg` (`color-mix` of `--ink` at the tint alpha), `--glass-tint-border`, solid fallbacks `--glass-light-bg-solid` and `--glass-tint-bg-solid` (alpha ≥ 0.94), `--on-photo` (white), `--on-photo-soft`. These are starting values; tune them by eye, the token-guard test is the limit.
- Produces, classes: `.glass` (light, blur), `.glass-tint` (tinted, blur, also sets on-photo text), `.glass-card` (light surface, no blur), `.on-photo` (unlayered: sets `color` on itself and on descendant `.display` to `--on-photo`, on descendant `.eyebrow` to `--on-photo-soft`; needed because `.display` and `.eyebrow` are unlayered and beat Tailwind colour utilities), `.glass-wash` (decorative ocean/coral/gold radial washes on a `::before`, no content), `.photo-hero-scrim` (ink gradient whose lightest stop is `--hero-scrim-min`). `:focus-visible` inside any glass surface shows an outline at least 2px wide.
- Produces, fallbacks: under `@supports not (backdrop-filter: blur(1px))` and under `@media (prefers-reduced-transparency: reduce)`, `.glass` and `.glass-tint` use the solid fills and `backdrop-filter: none`.
- Produces: `GlassPanel({ tone?: 'light' | 'tint'; surface?: 'panel' | 'card'; as?: React.ElementType; className?: string; children: React.ReactNode } & React.HTMLAttributes<HTMLElement>)`, default `tone="light"`, `surface="panel"`, `as="div"`.
- Produces: `PhotoHero({ photo: { src: string; alt: string }; children: React.ReactNode; aside?: React.ReactNode; size?: 'tall' | 'compact'; labelledBy?: string })`. Renders `<section data-photo-hero>` with a fixed minimum height per size (no layout shift); the photo through `next/image` with `fill`, `priority`, `sizes="100vw"`, inside its own clipped layer (the section itself must not clip, or the header's dropdown and search results are cut off); the scrim (`aria-hidden`); then a `max-w-[1280px] px-5` wrapper holding `<Header variant="glass" />`, `children` inside a tinted `GlassPanel` marked `data-hero-panel`, and `aside`. The page supplies its own H1 inside `children`. No entrance animation on the photo; new components add no animation of their own (the existing `.rise` already stops under reduced motion).
- Rule for anything placed in a tinted panel: no ink-coloured text utility (`text-ink`, `text-ink-soft`, `text-ocean-deep`) may remain on text that sits directly on the tint. Switch those classes to `text-sand` / `text-sand/85`; `SectionHead` takes `tone="cream"`. Filled buttons and solid dropdowns keep their own colours.
- Produces: `Header({ variant?: 'default' | 'glass' })`. `default` renders exactly today's markup and classes, plus the attribute `data-site-header` on its `<header>` (pages contain other `<header>` elements, from `SectionHead`). `glass` keeps the masthead ribbon and draws the main row as a `.glass-tint` bar with on-photo text; dropdown panels and search results stay solid. `MobileMenu({ tone?: 'ink' | 'light' })` colours the hamburger only.
- Produces, in `tests/glass.spec.ts`: `PHOTO_HERO_PAGES`, the list of paths with a photo hero, starting as `['/']`. Tasks 4, 6 and 7 append their pages to it.
- Produces: `hero.planToday` in `data/hero.ts`: `{ heading: 'Plan today'; links: [{ href: '/hilton-head-tides', label, note }, { href: '/hilton-head-beach-day-planner', label, note }, { href: '/hilton-head-tee-times', label, note }] }`.

- [ ] **Step 1: Write the failing tests** (`tests/glass.spec.ts`)

```ts
test('homepage hero keeps its H1 and sits on a photo hero', async ({ page }) => {
  await page.goto('/');
  const h1 = page.getByRole('heading', { level: 1 });
  await expect(h1).toHaveCount(1);
  await expect(h1).toHaveText('The Hilton Head the locals keep to themselves.');
  await expect(page.locator('[data-photo-hero] h1')).toHaveCount(1);
  await expect(page.locator('[data-photo-hero] [data-site-header]')).toBeVisible();
});

const PHOTO_HERO_PAGES = ['/'];
for (const path of PHOTO_HERO_PAGES) {
  test(`no dark text on tinted glass on ${path}`, async ({ page }) => {
    await page.goto(path);
    expect(await darkTextOnTint(page)).toEqual([]);
  });
}

test('hero photo is the priority image', async ({ page }) => {
  await page.goto('/');
  const img = page.locator('[data-photo-hero] img').first();
  await expect(img).not.toHaveAttribute('loading', 'lazy');
  await expect(img).toHaveAttribute('sizes', '100vw');
  expect(await page.locator('link[rel="preload"][as="image"]').count()).toBeGreaterThan(0);
});

test('hero text passes AA against a white photo', async ({ page }) => {
  await page.goto('/');
  const t = await readTokens(page, ['--glass-tint-alpha', '--hero-scrim-min', '--on-photo-soft-alpha']);
  const ink = [14, 42, 56], white = [255, 255, 255];
  const bg = over(ink, t['--glass-tint-alpha'], over(ink, t['--hero-scrim-min'], white));
  expect(contrast(white, bg)).toBeGreaterThanOrEqual(4.5);
  expect(contrast(over(white, t['--on-photo-soft-alpha'], bg), bg)).toBeGreaterThanOrEqual(4.5);
});

test('display and eyebrow text turn light on a photo', async ({ page }) => {
  await page.goto('/');
  const color = (sel: string) => page.locator(sel).first().evaluate((el) => getComputedStyle(el).color);
  expect(await color('[data-site-header] .display')).toBe('rgb(255, 255, 255)');
  expect(await color('[data-hero-panel] .eyebrow')).not.toBe('rgb(74, 92, 102)'); // ink-soft
});

test('Plan today card links to the three live tools', async ({ page }) => {
  await page.goto('/');
  const card = page.locator('[data-plan-today]');
  for (const href of ['/hilton-head-tides', '/hilton-head-beach-day-planner', '/hilton-head-tee-times'])
    await expect(card.locator(`a[href="${href}"]`)).toBeVisible();
});

test('hero fits a 375px screen', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  for (const sel of ['[data-hero-panel]', '[data-plan-today]']) {
    const box = await page.locator(sel).boundingBox();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(375);
  }
});

test('reduced transparency falls back to solid surfaces', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'media feature is emulated through CDP');
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-transparency', value: 'reduce' }] });
  await page.goto('/');
  const s = await page.locator('[data-hero-panel]').evaluate((el) => {
    const c = getComputedStyle(el); return { filter: c.backdropFilter, bg: c.backgroundColor };
  });
  expect(s.filter).toBe('none');
  expect(alphaOf(s.bg)).toBeGreaterThanOrEqual(0.9);
});

test('focus is visible on glass', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', 'script focus does not set :focus-visible in WebKit');
  await page.goto('/');
  const link = page.locator('[data-site-header] a').first();
  await link.focus();
  const o = await link.evaluate((el) => { const c = getComputedStyle(el); return { style: c.outlineStyle, width: parseFloat(c.outlineWidth) }; });
  expect(o.style).not.toBe('none');
  expect(o.width).toBeGreaterThanOrEqual(2);
});
```

`over(fg, alpha, bg)` is straight alpha compositing per channel; `contrast(a, b)` is the WCAG 2 relative-luminance ratio; `alphaOf` parses the alpha from an `rgb()`/`rgba()`/`color()` string (1 when absent). `darkTextOnTint(page)` returns the text of every visible element inside `[data-photo-hero] .glass-tint` that has a non-empty text node of its own, has no background with alpha above 0.5 on itself or any ancestor up to the tinted surface, and whose colour has a relative luminance below 0.4.

- [ ] **Step 2: Run to verify they fail**

Run: `npx playwright test tests/glass.spec.ts --project=chromium --reporter=line`
Expected: FAIL (no `[data-photo-hero]`, tokens empty).

- [ ] **Step 3: Add the tokens, classes and fallbacks to `app/globals.css`** as listed under Interfaces.

- [ ] **Step 4: Create `GlassPanel` and `PhotoHero`; add `variant` to `Header` and `tone` to `MobileMenu`**

In the glass header the search field and hamburger must stay readable on the tinted bar; check both by eye at 375px and 1280px.

- [ ] **Step 5: Rebuild `components/sections/Hero.tsx` on `PhotoHero` and add `PlanTodayCard`**

Photo: `photos.hero`. Keep, unchanged in text and behaviour: the stamp and eyebrow row, the `sr-only` `<h1 id="hero-title">` with the three `aria-hidden` display lines, the lede, all three buttons with their `tripPlanningEnabled` and `hero.tertiaryCta` checks, the proof line. Remove the three-photo collage and its ticket captions. `PlanTodayCard` goes in `aside` as a tinted panel with `data-plan-today`, heading as an `<h2>`. In `app/page.tsx` replace the wrapper at lines 52–55 with `<Hero />` alone (the header now comes from `PhotoHero`).

- [ ] **Step 6: Run the tests and the SEO guard**

Run: `npx playwright test tests/glass.spec.ts tests/seo-fields.spec.ts --project=chromium --reporter=line`
Expected: PASS. Then look at `/` in the browser at 375, 768 and 1280: photo visible, panels legible, no clipped dropdown.

- [ ] **Step 7: Commit**

```bash
git add app/globals.css components/glass components/sections/Header.tsx components/MobileMenu.tsx components/sections/Hero.tsx components/sections/PlanTodayCard.tsx data/hero.ts app/page.tsx tests/glass.spec.ts
git commit -m "feat(glass): glass surfaces, photo hero and the homepage hero"
```

---

### Task 3: Claim search, the business band, and the rest of the homepage

**Files:**
- Create: `app/lib/claimSearch.ts`, `app/lib/claimListings.ts`, `data/forBusiness.ts`, `components/business/ClaimListingSearch.tsx`, `components/business/BusinessCtaLink.tsx`, `components/business/BusinessBand.tsx`, `tests/helpers/axe.ts`, `tests/helpers/analytics.ts`
- Modify: `app/lib/analytics.ts` (after `trackLead`), `app/page.tsx:83-88`, `components/sections/LocalDirectoryPreview.tsx:44`, `tests/packing-list.spec.ts:98-116`
- Test: `tests/claim-search.spec.ts`, `tests/business-path.spec.ts`

**Interfaces:**
- Consumes: `GlassPanel`, `.glass-card`, `.glass-wash` (Task 2).
- Produces, `app/lib/claimSearch.ts` (no data imports, safe in the browser):
  - `type ClaimListing = { id: string; name: string; category: string }`
  - `const CLAIM_SEARCH_MIN_CHARS = 2`, `const BUSINESS_NAME_MAX = 120`
  - `normalizeBusinessName(value: string): string` — lowercase; strip accents (NFD); `&` → `and`; drop apostrophes, straight and curly; every other non-alphanumeric → space; collapse spaces; trim; drop a leading `the `.
  - `matchListings(query: string, listings: ReadonlyArray<ClaimListing>, limit = 6): ClaimListing[]` — empty below the minimum length after normalising. A listing matches when its normalised name contains the normalised query, or every query word is a prefix of some word in the name. Names that start with the query come first, then alphabetical. Plain string operations only: the query is never used as a regular expression.
  - `applyHrefForName(name: string): string` — `/business/apply` when the trimmed name is empty, else `/business/apply?name=` + `encodeURIComponent(trimmed.slice(0, BUSINESS_NAME_MAX))`.
- Produces, `app/lib/claimListings.ts` (server): `getClaimListings(): ClaimListing[]` from `allBusinesses`, de-duplicated by `id` keeping the first (six ids appear twice; the claim page also takes the first), `category` = the industry's `name`, sorted by name. `getDirectoryCounts(): { businesses: number; categories: number }` = unique ids and `industries.length`.
- Produces, `app/lib/analytics.ts`: `type BusinessPathEvent = 'business_cta_click' | 'claim_search_used' | 'claim_search_match_selected' | 'claim_search_add_business'`; `trackBusinessPath(event: BusinessPathEvent, params?: Record<string, string | number>): void`, which adds `page_path: window.location.pathname`. Typed text is never sent.
- Produces, `data/forBusiness.ts`: `type EnquiryInterest = 'directory-listing' | 'ad-slot' | 'sponsorship' | 'unsure'`; `forBusiness` with `path: '/for-business'`, `claimHref: '/for-business#claim'`, `pricingHref: '/for-business#offers'`, `cta: { list: 'List your business', claim: 'Claim your listing', pricing: 'See pricing', add: 'Add your business' }`, `claimReview: 'We review each claim and email you when it is confirmed.'`, `search: { label, placeholder, hint, add: string }`, `band: { eyebrow: 'For Hilton Head businesses', heading, benefit }`. Task 4 adds the hub fields to the same object.
- Produces: `ClaimListingSearch({ listings: ReadonlyArray<ClaimListing>; location: string })`, client. DOM contract: a `<form role="search">` with a visible `<label>` tied to `<input type="search" data-testid="claim-search-input">`; `<p role="status" aria-live="polite" data-testid="claim-search-status">` saying how many listings match; `<ul data-testid="claim-search-results">` of `next/link` links to `/business/claim/{id}` showing name and category; a link `data-testid="claim-search-add"` to `applyHrefForName(query)` that is rendered from the start (so it works before hydration) and becomes the main action when nothing matches. Enter moves focus to the first result, or to the add link. Fires `claim_search_used` once per page view, `claim_search_match_selected` with `listing_id`, `claim_search_add_business`; each with `search_location: location`.
- Produces: `BusinessCtaLink({ href: string; location: 'header' | 'mobile_menu' | 'business_band' | 'offer_hero' | 'hub'; variant?: 'primary' | 'quiet'; className?: string; onClick?: () => void; children: React.ReactNode })`, client; fires `business_cta_click` with `cta_location`. `primary` is a filled `ocean-mid` pill with ink text; `quiet` is an outline pill.
- Produces: `BusinessBand({ variant?: 'full' | 'compact' })`, server. `<section id="for-business-band">` in a light `GlassPanel` over a `.glass-wash`: eyebrow, `<h2>`, a count line built from `getDirectoryCounts()`, the benefit sentence, then `full`: `ClaimListingSearch` with `location="business_band"` and a "See pricing" link; `compact` (for Phase 2): a `BusinessCtaLink` to `forBusiness.claimHref` and no listings payload.
- Produces: `tests/helpers/axe.ts`: `expectNoSeriousA11yViolations(page: Page): Promise<void>` — `wcag2a` + `wcag2aa`, excludes `[aria-hidden="true"]`, fails on `critical` or `serious`.
- Produces: `tests/helpers/analytics.ts`: `blockAnalyticsNetwork(page: Page): Promise<void>` aborts requests to `googletagmanager.com` and `google-analytics.com` (the inline `gtag` still fills `window.dataLayer`, so tests send nothing to Google); `events(page: Page): Promise<{ name: string; params: Record<string, unknown> }[]>` reads `window.dataLayer` and keeps the entries whose first item is `'event'`.

- [ ] **Step 1: Write the failing tests for the pure functions** (`tests/claim-search.spec.ts`, no page)

```ts
const L = [
  { id: 'salty-dog-cafe', name: 'The Salty Dog Cafe', category: 'Restaurants & Dining' },
  { id: 'hudsons', name: "Hudson's Seafood House on the Docks", category: 'Restaurants & Dining' },
  { id: 'cafe-ole', name: 'Café Olé', category: 'Restaurants & Dining' },
  { id: 'bw', name: 'Black & White Charters', category: 'Fishing Charters' },
  { id: 'salt', name: 'Salt Marsh Outfitters', category: 'Water Activities & Tours' },
];
test('finds a business without "The"', () => expect(matchListings('salty dog', L)[0].id).toBe('salty-dog-cafe'));
test('apostrophes are optional', () => {
  expect(matchListings('hudsons', L).map((x) => x.id)).toContain('hudsons');
  expect(matchListings('hudson’s seafood', L).map((x) => x.id)).toContain('hudsons');
});
test('accents and "&" are optional', () => {
  expect(matchListings('cafe ole', L)[0].id).toBe('cafe-ole');
  expect(matchListings('black and white', L)[0].id).toBe('bw');
});
test('prefix of each word matches', () => expect(matchListings('sal mar', L)[0].id).toBe('salt'));
test('names starting with the query come first', () => expect(matchListings('salt', L).map((x) => x.id)).toEqual(['salt', 'salty-dog-cafe']));
test('too short, blank, unknown and regex-like input return nothing', () => {
  for (const q of ['s', '   ', 'zzzz qqq', '(.*', '[a-', '\\'])
    expect(matchListings(q, L)).toEqual([]);
});
test('limit is respected', () => expect(matchListings('sa', L, 1)).toHaveLength(1));
test('apply link carries the name, encoded and cut to 120', () => {
  expect(applyHrefForName('  Joe & Sons #1 ')).toBe('/business/apply?name=Joe%20%26%20Sons%20%231');
  expect(applyHrefForName('   ')).toBe('/business/apply');
  expect(new URL(applyHrefForName('x'.repeat(300)), 'http://h').searchParams.get('name')).toHaveLength(120);
});
test('claim listings are unique and complete', () => {
  const list = getClaimListings();
  expect(new Set(list.map((x) => x.id)).size).toBe(list.length);
  expect(list.length).toBe(new Set(allBusinesses.map((b) => b.id)).size);
  expect(list.find((x) => x.id === 'salty-dog-cafe')).toBeTruthy();
  expect(getDirectoryCounts()).toEqual({ businesses: list.length, categories: industries.length });
});
```

- [ ] **Step 2: Run to verify they fail**

Run: `npx playwright test tests/claim-search.spec.ts --project=chromium --reporter=line`
Expected: FAIL, module not found.

- [ ] **Step 3: Implement `app/lib/claimSearch.ts` and `app/lib/claimListings.ts`; run again**

Expected: PASS.

- [ ] **Step 4: Write the failing homepage tests** (`tests/business-path.spec.ts`)

```ts
test.beforeEach(async ({ page }) => { await blockAnalyticsNetwork(page); });

test('business band follows the directory preview and shows true counts', async ({ page }) => {
  await page.goto('/');
  const { businesses, categories } = getDirectoryCounts();
  const band = page.locator('#for-business-band');
  await expect(band).toContainText(String(businesses));
  await expect(band).toContainText(String(categories));
  await expect(band.getByRole('link', { name: 'See pricing' })).toHaveAttribute('href', '/for-business#offers');
  expect(await page.evaluate(() => {
    const a = document.querySelector('#local-directory')!, b = document.querySelector('#for-business-band')!;
    return !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
  })).toBe(true);
  await expect(page.locator('#local-directory li a').first()).toHaveClass(/glass-card/);
});

test('searching a known business offers its claim page', async ({ page }) => {
  await page.goto('/');
  const band = page.locator('#for-business-band');
  await band.getByTestId('claim-search-input').fill('salty dog');
  await expect(band.getByTestId('claim-search-results').locator('a[href="/business/claim/salty-dog-cafe"]')).toBeVisible();
  await expect(band.getByTestId('claim-search-status')).not.toBeEmpty();
});

test('choosing a match, or "Add your business", is reported', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => typeof window.gtag === 'function');
  const band = page.locator('#for-business-band');
  await band.getByTestId('claim-search-input').fill('Zzyzx Test Bakery');
  await band.getByTestId('claim-search-add').click();
  await expect(page).toHaveURL(/\/business\/apply\?name=/);
  expect((await events(page)).some((e) => e.name === 'claim_search_add_business')).toBe(true);
  await page.goto('/');
  await page.waitForFunction(() => typeof window.gtag === 'function');
  await band.getByTestId('claim-search-input').fill('salty dog');
  await band.locator('a[href="/business/claim/salty-dog-cafe"]').click();
  await expect(page).toHaveURL(/\/business\/claim\/salty-dog-cafe$/);
  const picked = (await events(page)).find((e) => e.name === 'claim_search_match_selected');
  expect(picked!.params).toMatchObject({ listing_id: 'salty-dog-cafe', page_path: '/' });
});

test('a name that matches nothing offers the application page with the name', async ({ page }) => {
  await page.goto('/');
  const band = page.locator('#for-business-band');
  await band.getByTestId('claim-search-input').fill('Zzyzx Test Bakery');
  await expect(band.getByTestId('claim-search-results').locator('a')).toHaveCount(0);
  await expect(band.getByTestId('claim-search-add')).toHaveAttribute('href', '/business/apply?name=Zzyzx%20Test%20Bakery');
  await expect(band.getByTestId('claim-search-add')).toContainText('Add your business');
});

test('claim search reports use once, with the page and without the typed text', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => typeof window.gtag === 'function');
  const input = page.locator('#for-business-band').getByTestId('claim-search-input');
  await input.fill('salty'); await input.fill('salty dog');
  const used = (await events(page)).filter((e) => e.name === 'claim_search_used');
  expect(used).toHaveLength(1);
  expect(used[0].params).toMatchObject({ page_path: '/', search_location: 'business_band' });
  expect(JSON.stringify(used[0].params)).not.toContain('salty');
});

test('homepage passes the axe scan', async ({ page }) => {
  await page.goto('/');
  await expectNoSeriousA11yViolations(page);
});
```

- [ ] **Step 5: Run to verify they fail**

Expected: FAIL (no `#for-business-band`). The axe test may also fail on a finding that exists today; note which.

- [ ] **Step 6: Implement**

`trackBusinessPath`; `data/forBusiness.ts` (fields above); `ClaimListingSearch`; `BusinessCtaLink`; `BusinessBand`; `tests/helpers/axe.ts`, and switch `tests/packing-list.spec.ts` to the helper. In `app/page.tsx` put `<BusinessBand />` between `<LocalDirectoryPreview />` and `<Faq />`. In `LocalDirectoryPreview.tsx:44` replace `border border-ink/15 bg-cream/40` with `glass-card` and keep the hover classes. `InsiderProof` and `LatestPosts` have no card surfaces today (photo tiles and ruled lists), so they stay as they are; the packing-list aside, FAQ, newsletter card, `FinalCta` and footer are not touched.

If axe reports a serious finding on the homepage outside the new code, fix it with a class change only. If the fix needs different words or structure, stop and report it.

- [ ] **Step 7: Run the tests and the SEO guard**

Run: `npx playwright test tests/claim-search.spec.ts tests/business-path.spec.ts tests/glass.spec.ts tests/packing-list.spec.ts tests/seo-fields.spec.ts --project=chromium --reporter=line`
Expected: PASS.

- [ ] **Step 8: Commit**

```bash
git add app/lib/claimSearch.ts app/lib/claimListings.ts app/lib/analytics.ts data/forBusiness.ts components/business/ClaimListingSearch.tsx components/business/BusinessCtaLink.tsx components/business/BusinessBand.tsx components/sections/LocalDirectoryPreview.tsx app/page.tsx tests/helpers tests/claim-search.spec.ts tests/business-path.spec.ts tests/packing-list.spec.ts
git commit -m "feat(business): claim-listing search and the homepage business band"
```

---

### Task 4: The pricing enquiry form and the `/for-business` hub

**Files:**
- Modify: `components/local/BusinessInquiryForm.tsx`, `data/forBusiness.ts`, `app/sitemap.ts` (next to line 78), `data/footerLinks.ts:83`, `data/nav.ts:84`, `public/llms.txt` (Optional section), `public/llms-full.txt` (new section before "About This Site"), `tests/glass.spec.ts` (append `'/for-business'` to `PHOTO_HERO_PAGES`)
- Create: `components/business/BusinessEnquirySection.tsx`, `app/for-business/page.tsx`
- Test: `tests/for-business.spec.ts`

**Interfaces:**
- Consumes: `PhotoHero`, `GlassPanel` (Task 2); `ClaimListingSearch`, `BusinessCtaLink`, `getClaimListings`, `getDirectoryCounts`, `forBusiness`, `EnquiryInterest`, `expectNoSeriousA11yViolations` (Task 3).
- Produces, added to `data/forBusiness.ts`:
  - `enquiryInterests: ReadonlyArray<{ value: EnquiryInterest; label: string }>` in the order `directory-listing`, `ad-slot`, `sponsorship`, `unsure`.
  - `forBusiness.meta = { title: 'List Your Hilton Head Business', description }` — description 120–160 characters, built with `brand.name`; suggested: `Claim your free ${brand.name} directory listing, see the calls and clicks we send you, and compare paid placement, ad slots and sponsorships.`
  - `forBusiness.hero`, `.proof`, `.steps` (three: find your listing; tell us it is yours — its text includes `forBusiness.claimReview`; see what the site sends you), `.enquiry = { heading, intro, hint }`, `.faq: FaqItem[]` (at least four, covering: is claiming free, how a claim is confirmed, what the stats show, what paid placement adds).
  - `getOffers(): ReadonlyArray<{ key: Exclude<EnquiryInterest, 'unsure'>; name: string; summary: string; fromPrice: string; href: string }>` — directory → `/local/get-featured`, `fromPrice` = `From ` + `priceDisplay` of the `B2B_TIERS` entry with the lowest `priceUsd`; ad slots → `/advertise`, same rule over `AD_TIERS`; sponsorships → `/sponsorships`, `From $` + lowest `price` in `sponsorshipTiers` with thousands separator + `/yr` (or `one-time` when that tier's `cadence` is `event`).
- Produces: `BusinessInquiryForm({ preselectedIndustry?: IndustrySlug; preselectedInterest?: EnquiryInterest; source?: string })`. Interest radios come from `enquiryInterests` and sit in a `<fieldset>` with a `<legend>`; the hint text comes from `forBusiness.enquiry.hint`. Every input and the select get a real label (`htmlFor`/`id`): today the labels are not tied to their controls. The honeypot stays `aria-hidden`. The request body, endpoint, validation and success state are unchanged. On success: `trackLead('business_inquiry_form:' + (source ?? 'unknown'), 'business_inquiry')`.
- Produces: `BusinessEnquirySection({ interest?: EnquiryInterest; source: string })`, server: `<section id="pricing-enquiry">` with an `<h2>`, the intro, and the form inside a light `GlassPanel` over a `.glass-wash`.
- Produces: page `/for-business`, in this order: `PhotoHero size="tall"` (photo `photos.harborBoats`) with eyebrow, `<h1>`, one sentence and `<div id="claim">` holding `ClaimListingSearch location="hub_hero"`; visible `Breadcrumbs` (Home › For Businesses) and `getBreadcrumbSchema`; proof strip (the two counts plus the tracked-per-listing statement, nothing else); the three steps as an ordered list; `<section id="offers">` with three `.glass-card` cards from `getOffers()`; `BusinessEnquirySection source="for-business"`; FAQ as `<details>` with `.faq-answer` on each answer plus `getFaqSchema(forBusiness.faq)`; `Footer`. Metadata through `generatePageMetadata({ ...forBusiness.meta, path: '/for-business' })`.
- Produces: `nav` Businesses dropdown gains `{ href: '/for-business', label: 'For Businesses' }` above "Feature Your Business"; footer gains the same link above "Partner With Us"; sitemap gains `{ path: '/for-business', changeFrequency: 'monthly', priority: 0.7, lastModified: '2026-12-04' }`; both `llms` files gain a short factual entry (what the page is, that claiming and stats are free, the three paid routes, the URL).

- [ ] **Step 1: Write the failing tests** (`tests/for-business.spec.ts`)

```ts
test('hub has valid metadata, one H1 and breadcrumbs', async ({ page }) => {
  const res = await page.goto('/for-business');
  expect(res!.status()).toBe(200);
  expect((await page.title()).length).toBeLessThanOrEqual(60);
  const desc = await page.locator('meta[name="description"]').getAttribute('content');
  expect(desc!.length).toBeGreaterThanOrEqual(120); expect(desc!.length).toBeLessThanOrEqual(160);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/for-business$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page.getByRole('navigation', { name: /breadcrumb/i })).toBeVisible();
  const types = await jsonLdTypes(page);            // flattened @type values on the page
  expect(types).toEqual(expect.arrayContaining(['BreadcrumbList', 'FAQPage']));
});

test('hub claim search finds a listing', async ({ page }) => {
  await page.goto('/for-business');
  await page.locator('#claim').getByTestId('claim-search-input').fill('salty dog');
  await expect(page.locator('#claim a[href="/business/claim/salty-dog-cafe"]')).toBeVisible();
});

test('hub shows only true numbers and the three offers with data prices', async ({ page }) => {
  await page.goto('/for-business');
  const { businesses, categories } = getDirectoryCounts();
  await expect(page.locator('[data-proof-strip]')).toContainText(String(businesses));
  await expect(page.locator('[data-proof-strip]')).toContainText(String(categories));
  const offers = getOffers();
  expect(offers.map((o) => o.href)).toEqual(['/local/get-featured', '/advertise', '/sponsorships']);
  for (const o of offers) {
    const card = page.locator(`#offers a[href="${o.href}"]`).first();
    await expect(card).toBeVisible();
    await expect(page.locator('#offers')).toContainText(o.fromPrice);
  }
  const lowest = [...B2B_TIERS].sort((a, b) => (a.priceUsd ?? Infinity) - (b.priceUsd ?? Infinity))[0];
  expect(offers[0].fromPrice).toBe(`From ${lowest.priceDisplay}`);
});

test('hub describes manual review and promises no turnaround', async ({ page }) => {
  await page.goto('/for-business');
  const main = await page.locator('body').innerText();
  expect(main).toContain('We review each claim and email you when it is confirmed.');
  expect(main).not.toMatch(/\binstant(ly)?\b|verified by email|within \d+ (hours?|days?|weeks?)|same day/i);
});

test('hub FAQ answers carry the speakable class and match the schema', async ({ page }) => {
  await page.goto('/for-business');
  const answers = await page.locator('.faq-answer').count();
  expect(answers).toBeGreaterThanOrEqual(4);
  expect(await faqSchemaQuestionCount(page)).toBe(answers);
});

test('enquiry form sends the chosen interest and reports the lead', async ({ page }) => {
  await blockAnalyticsNetwork(page);
  let body: Record<string, string> = {};
  await page.route('**/api/business-inquiry', async (route) => {
    body = route.request().postDataJSON();
    await route.fulfill({ json: { ok: true } });
  });
  await page.goto('/for-business');
  await page.waitForFunction(() => typeof window.gtag === 'function');
  const form = page.locator('#pricing-enquiry form');
  await expect(form.locator('input[type="radio"]:checked')).toHaveCount(0);
  for (const v of ['directory-listing', 'ad-slot', 'sponsorship', 'unsure'])
    await expect(form.locator(`input[type="radio"][value="${v}"]`)).toHaveCount(1);
  await form.getByLabel('Business name').fill('Test Bakery');
  await form.getByLabel(/email/i).fill('owner@example.com');
  await form.getByLabel('Industry').selectOption({ index: 1 });
  await form.locator('input[type="radio"][value="ad-slot"]').check();
  await form.locator('button[type="submit"]').click();
  await expect(page.locator('#pricing-enquiry')).toContainText(/be in touch/i);
  expect(body.tierInterest).toBe('ad-slot');
  expect(body.businessName).toBe('Test Bakery');
  const lead = (await events(page)).find((e) => e.name === 'generate_lead');
  expect(lead!.params).toMatchObject({ lead_source: 'business_inquiry_form:for-business', lead_type: 'business_inquiry' });
});

test('hub passes the axe scan', async ({ page }) => {
  await page.goto('/for-business');
  await expectNoSeriousA11yViolations(page);
});

test('hub is linked from the sitemap, footer, business menu and llms files', async ({ page, request }) => {
  expect(await (await request.get('/sitemap.xml')).text()).toContain('/for-business');
  expect(await (await request.get('/llms.txt')).text()).toContain('/for-business');
  expect(await (await request.get('/llms-full.txt')).text()).toContain('/for-business');
  await page.goto('/faq');
  await expect(page.locator('footer a[href="/for-business"]')).toHaveCount(1);
  expect(await page.locator('[data-site-header] a[href="/for-business"]').count()).toBeGreaterThan(0);
});
```

- [ ] **Step 2: Run to verify they fail**

Run: `npx playwright test tests/for-business.spec.ts --project=chromium --reporter=line`
Expected: FAIL, 404 on `/for-business`.

- [ ] **Step 3: Extend `data/forBusiness.ts`**

Write the copy in the site's existing voice: plain, specific, no superlatives, no figures beyond the two counts and the prices read from data.

- [ ] **Step 4: Update `BusinessInquiryForm`, create `BusinessEnquirySection`**

- [ ] **Step 5: Create `app/for-business/page.tsx`; add the sitemap, footer, nav and `llms` entries**

- [ ] **Step 6: Run the tests and the SEO guard**

Run: `npx playwright test tests/for-business.spec.ts tests/business-path.spec.ts tests/seo-fields.spec.ts --project=chromium --reporter=line`
Expected: PASS. (The guard allows the new header and footer links: links may be added.)

- [ ] **Step 7: Commit**

```bash
git add components/local/BusinessInquiryForm.tsx components/business/BusinessEnquirySection.tsx app/for-business data/forBusiness.ts app/sitemap.ts data/footerLinks.ts data/nav.ts public/llms.txt public/llms-full.txt tests/for-business.spec.ts
git commit -m "feat(business): /for-business hub and pricing enquiry form"
```

---

### Task 5: The "List your business" header button

**Files:**
- Modify: `data/nav.ts` (type at line 17, value at line 94), `components/sections/Header.tsx:98-119`, `components/MobileMenu.tsx:136-154`
- Test: `tests/business-path.spec.ts`

**Interfaces:**
- Consumes: `BusinessCtaLink` (Task 3); `/for-business` (Task 4).
- Produces: `nav.businessCta: { href: '/for-business'; label: 'List your business' }` (added to the `Nav` type). In `Header`, a `BusinessCtaLink location="header"` after the Business Login pill, shown from `lg` up, `variant` = `tripPlanningEnabled ? 'quiet' : 'primary'`; the trip-planning button stays behind its flag, after it. Below `lg` the dropdown entry from Task 4 and the mobile menu carry the link. In `MobileMenu`, a `BusinessCtaLink location="mobile_menu"` directly above the Business Login button, closing the drawer on click. The Business Login link is unchanged.

- [ ] **Step 1: Write the failing tests** (append to `tests/business-path.spec.ts`)

```ts
test('header button is on the homepage and leads to the hub', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => typeof window.gtag === 'function');
  const cta = page.locator('[data-site-header]').getByRole('link', { name: 'List your business' });
  await expect(cta).toBeVisible();
  await expect(cta).toHaveAttribute('href', '/for-business');
  await expect(page.locator('[data-site-header]').getByRole('link', { name: 'Business Login' }).first()).toBeAttached();
  await cta.click();
  await expect(page).toHaveURL(/\/for-business$/);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  const click = (await events(page)).find((e) => e.name === 'business_cta_click');
  expect(click!.params).toMatchObject({ cta_location: 'header', page_path: '/' });
});

for (const width of [768, 1024, 1280, 1440]) for (const path of ['/', '/faq']) {
  test(`header fits at ${width}px on ${path}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(path);
    const m = await page.locator('[data-site-header]').evaluate((header) => {
      const mark = header.querySelector('.display')!;
      const items = [...header.querySelectorAll('nav > *')].filter((el) => (el as HTMLElement).offsetParent !== null);
      return {
        maxRight: Math.max(...items.map((el) => el.getBoundingClientRect().right)),
        markHeight: mark.getBoundingClientRect().height,
        markFont: parseFloat(getComputedStyle(mark).fontSize),
      };
    });
    expect(m.maxRight).toBeLessThanOrEqual(width);
    expect(m.markHeight).toBeLessThanOrEqual(m.markFont * 1.3);   // wordmark still on one line
  });
}

test('mobile menu carries the business link', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  const nav = page.getByRole('navigation', { name: 'Site navigation' });
  await expect(nav.getByRole('link', { name: 'List your business' })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Business Login' })).toBeVisible();
});
```

- [ ] **Step 2: Run to verify they fail**

Run: `npx playwright test tests/business-path.spec.ts --project=chromium --reporter=line -g "header|mobile menu"`
Expected: the button and mobile-menu tests FAIL; the width tests PASS (they are the regression guard for the change). If a width test already fails on the untouched header, do not repair the old layout: record that width's `maxRight` and wordmark height, and change the assertion for that width to "no worse than recorded".

- [ ] **Step 3: Implement the `nav` entry, the header button and the mobile-menu entry**

If the header does not fit at 1024 or 1280 with both pills, raise the breakpoint at which the new button appears before changing any existing element.

- [ ] **Step 4: Run the tests and the SEO guard**

Run: `npx playwright test tests/business-path.spec.ts tests/glass.spec.ts tests/seo-fields.spec.ts --project=chromium --reporter=line`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add data/nav.ts components/sections/Header.tsx components/MobileMenu.tsx tests/business-path.spec.ts
git commit -m "feat(header): List your business button on every page"
```

---

### Task 6: Offer pages

**Files:**
- Modify: `app/local/get-featured/page.tsx:90-113,153`, `app/advertise/page.tsx:105-119,172-178,223`, `app/sponsorships/page.tsx:52-82,209,320`, `components/pricing/PricingTiers.tsx`, `tests/glass.spec.ts` (append the three paths to `PHOTO_HERO_PAGES`)
- Test: `tests/offer-pages.spec.ts`

**Interfaces:**
- Consumes: `PhotoHero`, `.glass-card` (Task 2); `BusinessCtaLink`, `forBusiness` (Task 3); `BusinessEnquirySection` (Task 4).
- Produces: `PricingTiers({ tiers, applyHref, surface?: 'default' | 'glass' })`; `default` leaves today's cards untouched (consumer pricing pages use this component), `glass` puts `.glass-card` on each tier card.
- Produces, on each of the three pages: the hero becomes `PhotoHero size="compact"` holding the page's existing heading markup and paragraphs unchanged (`/local/get-featured`: `photos.lighthouse`; `/advertise`: `photos.coastalAerial`; `/sponsorships`: `photos.marinaDawn`); first hero button `BusinessCtaLink location="offer_hero"` to `forBusiness.claimHref` labelled `forBusiness.cta.claim`; tier cards on the glass card surface with prices, inclusions and buttons untouched; `BusinessEnquirySection` directly above the FAQ with `interest` and `source` set to `directory-listing` / `get-featured`, `ad-slot` / `advertise`, `sponsorship` / `sponsorships`; the attribute `data-faq` added to the existing FAQ `<section>`; the existing email link kept.
- `/sponsorships` keeps "Book a partner call" as the second hero button and "Or jump to the tiers" after it.
- `/advertise` renders no header or footer today. It gains the glass header through `PhotoHero`, and `Footer` at the end, so the business path works from it. Its eyebrow drops the `!text-black` override (the `.on-photo` scope colours it).

- [ ] **Step 1: Write the failing tests** (`tests/offer-pages.spec.ts`)

```ts
const OFFERS = [
  { path: '/local/get-featured', interest: 'directory-listing', source: 'get-featured' },
  { path: '/advertise', interest: 'ad-slot', source: 'advertise' },
  { path: '/sponsorships', interest: 'sponsorship', source: 'sponsorships' },
];
for (const { path, interest } of OFFERS) {
  test(`${path} has a photo hero with the claim button first`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('[data-photo-hero] h1')).toHaveCount(1);
    await expect(page.locator('[data-photo-hero] [data-site-header]')).toBeVisible();
    const first = page.locator('[data-photo-hero] [data-hero-actions] a, [data-photo-hero] [data-hero-actions] button').first();
    await expect(first).toHaveText(/Claim your listing/);
    await expect(first).toHaveAttribute('href', '/for-business#claim');
    await expect(page.locator('footer')).toBeVisible();
    await expect(page.locator('a[href^="mailto:"]').first()).toBeAttached();
  });

  test(`${path} has the enquiry form above the FAQ with its offer preselected`, async ({ page }) => {
    let body: Record<string, string> = {};
    await page.route('**/api/business-inquiry', async (route) => {
      body = route.request().postDataJSON(); await route.fulfill({ json: { ok: true } });
    });
    await page.goto(path);
    expect(await page.evaluate(() => {
      const form = document.querySelector('#pricing-enquiry')!, faq = document.querySelector('[data-faq]')!;
      return !!(form.compareDocumentPosition(faq) & Node.DOCUMENT_POSITION_FOLLOWING);
    })).toBe(true);
    const form = page.locator('#pricing-enquiry form');
    await expect(form.locator(`input[type="radio"][value="${interest}"]`)).toBeChecked();
    await form.getByLabel('Business name').fill('Test Bakery');
    await form.getByLabel(/email/i).fill('owner@example.com');
    await form.getByLabel('Industry').selectOption({ index: 1 });
    await form.locator('button[type="submit"]').click();
    await expect(page.locator('#pricing-enquiry')).toContainText(/be in touch/i);
    expect(body.tierInterest).toBe(interest);
  });

  test(`${path} tier cards use the glass card surface`, async ({ page }) => {
    await page.goto(path);
    expect(await page.locator('[data-tier-card].glass-card').count()).toBeGreaterThanOrEqual(3);
  });
}

test('/sponsorships keeps the partner-call button in its hero', async ({ page }) => {
  await page.goto('/sponsorships');
  await expect(page.locator('[data-photo-hero]').getByText('Book a partner call')).toBeVisible();
});
```

The implementation adds `data-hero-actions` to the hero button row and `data-tier-card` to each tier card on all three pages (attributes only).

- [ ] **Step 2: Run to verify they fail**

Run: `npx playwright test tests/offer-pages.spec.ts --project=chromium --reporter=line`
Expected: FAIL.

- [ ] **Step 3: Add `surface` to `PricingTiers`; convert `/local/get-featured`**

Move the hero section out of the 1280px wrapper into `PhotoHero`; the rest of the page stays inside the wrapper, without `<Header />`.

- [ ] **Step 4: Convert `/advertise`**

- [ ] **Step 5: Convert `/sponsorships`**

- [ ] **Step 6: Run the tests and the SEO guard**

Run: `npx playwright test tests/offer-pages.spec.ts tests/glass.spec.ts tests/seo-fields.spec.ts --project=chromium --reporter=line`
Expected: PASS. The guard proves each page's title, description, H1, JSON-LD and existing headings and links survived. Check each hero by eye at 375 and 1280.

- [ ] **Step 7: Commit**

```bash
git add app/local/get-featured/page.tsx app/advertise/page.tsx app/sponsorships/page.tsx components/pricing/PricingTiers.tsx tests/offer-pages.spec.ts tests/glass.spec.ts
git commit -m "feat(offers): photo-glass heroes, claim button and enquiry form on offer pages"
```

---

### Task 7: Apply, claim and Heritage pages

**Files:**
- Modify: `components/business/BusinessApplyForm.tsx:21,63,123-140`, `app/business/apply/page.tsx:23-67`, `app/business/claim/[slug]/page.tsx:50-90`, `app/sponsor/heritage-2027/page.tsx:57-136,245-265`, `tests/glass.spec.ts` (append `'/business/apply'` and `'/sponsor/heritage-2027'` to `PHOTO_HERO_PAGES`)
- Test: `tests/business-surfaces.spec.ts`

**Interfaces:**
- Consumes: `PhotoHero`, `GlassPanel` (Task 2); `BUSINESS_NAME_MAX` (Task 3).
- Produces: `BusinessApplyForm({ initialBusinessName?: string })`; the value is the business-name field's `defaultValue`. Nothing else in the form changes.
- Produces: `/business/apply` reads `searchParams: Promise<{ name?: string | string[] }>`, takes the first value, trims it, cuts it to `BUSINESS_NAME_MAX`, and passes it down. Hero becomes `PhotoHero size="compact"` (`photos.boardwalk`) holding the existing `SectionHead as="h1"` and paragraph; the form sits in a light `GlassPanel`. The side `<aside>` keeps its content.
- Produces: `/business/claim/[slug]`: default header (no photo); the section from the `SectionHead` to `ClaimRequestForm` is wrapped in a light `GlassPanel`. Copy, the masked-email box, the noindex and the form's props are unchanged.
- Produces: `/sponsor/heritage-2027`: the hero (breadcrumb nav, both columns) moves into `PhotoHero size="tall"` (`photos.golfFairway`), left column as `children`, the "window" card as `aside` restyled as a tinted panel; the enquiry form at `#inquiry` is wrapped in a light `GlassPanel`. Every other section keeps its design.

- [ ] **Step 1: Write the failing tests** (`tests/business-surfaces.spec.ts`)

```ts
test('application form is prefilled from the name parameter', async ({ page }) => {
  await page.goto('/business/apply?name=Joe%27s%20Crab%20Shack');
  await expect(page.locator('input[name="businessName"]')).toHaveValue("Joe's Crab Shack");
  await expect(page.locator('[data-photo-hero] h1')).toHaveCount(1);
  await expect(page.locator('.glass input[name="businessName"]')).toHaveCount(1);
});

test('application form handles a missing, repeated, oversized or hostile name', async ({ page }) => {
  let dialogs = 0; page.on('dialog', (d) => { dialogs++; void d.dismiss(); });
  await page.goto('/business/apply');
  await expect(page.locator('input[name="businessName"]')).toHaveValue('');
  await page.goto('/business/apply?name=First&name=Second');
  await expect(page.locator('input[name="businessName"]')).toHaveValue('First');
  await page.goto('/business/apply?name=' + 'x'.repeat(300));
  expect((await page.locator('input[name="businessName"]').inputValue()).length).toBe(120);
  const hostile = '"><script>alert(1)</script>';
  await page.goto('/business/apply?name=' + encodeURIComponent(hostile));
  await expect(page.locator('input[name="businessName"]')).toHaveValue(hostile);
  expect(dialogs).toBe(0);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/business\/apply$/);
});

test('claim page wraps its form in glass and stays noindex', async ({ page }) => {
  await page.goto('/business/claim/salty-dog-cafe');
  await expect(page.locator('.glass form')).toHaveCount(1);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  await expect(page.locator('[data-photo-hero]')).toHaveCount(0);
});

test('Heritage page has a photo hero and a glass enquiry panel', async ({ page }) => {
  await page.goto('/sponsor/heritage-2027');
  await expect(page.locator('[data-photo-hero] h1')).toContainText('Get in front of 2027 Heritage visitors.');
  await expect(page.locator('[data-photo-hero]').getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible();
  await expect(page.locator('#inquiry .glass form')).toHaveCount(1);
});
```

- [ ] **Step 2: Run to verify they fail**

Run: `npx playwright test tests/business-surfaces.spec.ts --project=chromium --reporter=line`
Expected: FAIL.

- [ ] **Step 3: Add `initialBusinessName` to the form and the `searchParams` read to the apply page; convert the apply page**

- [ ] **Step 4: Wrap the claim page section; convert the Heritage hero and enquiry panel**

- [ ] **Step 5: Run the tests and the SEO guard**

Run: `npx playwright test tests/business-surfaces.spec.ts tests/glass.spec.ts tests/seo-fields.spec.ts --project=chromium --reporter=line`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add components/business/BusinessApplyForm.tsx app/business/apply/page.tsx "app/business/claim/[slug]/page.tsx" app/sponsor/heritage-2027/page.tsx tests/business-surfaces.spec.ts tests/glass.spec.ts
git commit -m "feat(business): glass surfaces on apply, claim and Heritage pages; name prefill"
```

---

### Task 8: Whole-branch verification and the lead baseline query

**Files:**
- Create: `scripts/lead-counts-30d.sql`
- Modify: `tests/glass.spec.ts` (one opt-in test)

**Interfaces:**
- Consumes: everything above.
- Produces: `scripts/lead-counts-30d.sql`, one statement returning three rows `(source, leads_30d)` for `business_claim_requests`, `business_applications`, `business_inquiries`, counting rows with `created_at >= now() - interval '30 days'` (all three tables have `created_at`). Read-only.

- [ ] **Step 1: Add the opt-in speed test** to `tests/glass.spec.ts`

```ts
test('homepage LCP is within 2.5s on a throttled phone (opt-in)', async ({ page, browserName }) => {
  test.skip(!process.env.MEASURE_LCP || browserName !== 'chromium', 'run with MEASURE_LCP=1 against a production build');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');                                   // warm the image optimiser cache
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const samples: number[] = [];
  for (let i = 0; i < 3; i++) { await page.goto('/', { waitUntil: 'load' }); samples.push(await readLcp(page)); }
  samples.sort((a, b) => a - b);
  expect(samples[1]).toBeLessThanOrEqual(2500);            // median
});
```

`readLcp` resolves the last `largest-contentful-paint` entry's `startTime` from a buffered `PerformanceObserver`.

- [ ] **Step 2: Stop any dev server, then run the full suite on a production build, all three browsers**

Run: `npx playwright test --reporter=line` (in the background, output to a file)
Expected: every test passes on chromium, firefox and webkit; nothing skipped except the browser-specific skips written above and the opt-in speed test.

- [ ] **Step 3: Measure speed**

Run: `MEASURE_LCP=1 npx playwright test tests/glass.spec.ts --project=chromium -g "LCP" --reporter=line`
Expected: PASS. If it fails, make the photo cheaper (a shorter hero on phones so a narrower image is requested, or a lighter source photo from `data/photos.ts`) and rerun. Do not add effects to compensate.

- [ ] **Step 4: Lint, types, scorecard**

Run: `npm run lint` — expected 0 errors and no more than the 19 warnings on `main`.
Run: `npm run typecheck` — expected clean.
Run the scorecard against the same local build and compare:
`node ~/.claude/skills/seo-before-after/scripts/audit.js --url http://localhost:3000 --codebase . --label glass-after --out ~/.claude/skills/seo-before-after/snapshots/hiltonahead.com/2026-12-04-glass-after-local.json`, then `compare.js` with the Task 1 snapshot.
Expected: no dimension lower than before.

- [ ] **Step 5: Check by eye**

Each in-scope page at 375, 768 and 1280: every photo hero legible, no clipped dropdown or search results, focus ring visible when tabbing, the fallback readable with transparency reduced. Search the diff for `Fraunces`, raw hex in components, and any business-facing number not read from data: expected none.

- [ ] **Step 6: Write `scripts/lead-counts-30d.sql` and commit**

```bash
git add scripts/lead-counts-30d.sql tests/glass.spec.ts
git commit -m "chore: 30-day lead baseline query and opt-in homepage speed check"
```

---

## For the pull request (when the owner asks for one)

The description must tell the owner:

- The three baseline numbers are theirs to fill in: run `scripts/lead-counts-30d.sql` in Supabase now and again 30 days after launch.
- All new copy is in `data/forBusiness.ts` and `data/hero.ts` (`planToday`), for their review.
- The Listed tier in `data/pricing.ts` still lists a verified listing and basic analytics, which are now free. Pricing data was not edited; the wording is theirs to change.
- The claim page's opening paragraph still says a verification link goes to the email on file, while no listing has one. It was left as is (surface changes only) and should be reworded with the claim-confirmation decision.
- `/advertise` had no header or footer; it now has both.
- The tinted glass is darker than the mockup so text passes contrast over any photo.
- `InsiderProof` and `LatestPosts` on the homepage were left alone: they have no card surfaces to restyle.
- Open inputs: how claims are confirmed and any turnaround; the Search Console export that starts Phase 2; any true audience figures for the hub.
