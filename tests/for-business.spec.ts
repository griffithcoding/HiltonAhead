import { test, expect, type Page } from '@playwright/test';
import { allBusinesses, industries } from '@/data/localBusinesses';
import { AD_TIERS, B2B_TIERS } from '@/data/pricing';
import { sponsorshipTiers } from '@/data/partners';
import { getOffers } from '@/data/forBusinessOffers';
import { blockAnalyticsNetwork, events } from './helpers/analytics';
import { expectNoSeriousA11yViolations } from './helpers/axe';

/**
 * `/for-business`: the hub a business owner lands on. The enquiry form is
 * never sent to the real endpoint here; the request is answered by the test.
 */

const PATH = '/for-business';

// Counted from the raw directory data, not from the helper the page uses.
const BUSINESS_COUNT = new Set(allBusinesses.map((b) => b.id)).size;
const CATEGORY_COUNT = industries.length;

const gtagReady = () => typeof (window as unknown as { gtag?: unknown }).gtag === 'function';

/** Every JSON-LD object on the page, with `@graph` members flattened in. */
async function jsonLd(page: Page): Promise<Record<string, unknown>[]> {
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  const out: Record<string, unknown>[] = [];
  for (const block of blocks) {
    const parsed = JSON.parse(block) as unknown;
    for (const node of Array.isArray(parsed) ? parsed : [parsed]) {
      const obj = node as Record<string, unknown>;
      out.push(obj);
      if (Array.isArray(obj['@graph'])) out.push(...(obj['@graph'] as Record<string, unknown>[]));
    }
  }
  return out;
}

// Nothing in this file is sent to Google: page views and the claim search's
// `claim_search_used` would otherwise land in the real analytics property.
test.beforeEach(async ({ page }) => {
  await blockAnalyticsNetwork(page);
});

test('hub has valid metadata, one H1 and breadcrumbs', async ({ page }) => {
  const res = await page.goto(PATH);
  expect(res!.status()).toBe(200);
  const title = await page.title();
  expect(title).toContain('List Your Hilton Head Business');
  expect(title.length).toBeLessThanOrEqual(60);
  const desc = await page.locator('meta[name="description"]').getAttribute('content');
  expect(desc!.length).toBeGreaterThanOrEqual(120);
  expect(desc!.length).toBeLessThanOrEqual(160);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/for-business$/);
  expect(await page.locator('meta[name="robots"][content*="noindex"]').count()).toBe(0);
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page.getByRole('navigation', { name: /breadcrumb/i })).toBeVisible();
  const types = (await jsonLd(page)).map((node) => node['@type']);
  expect(types).toEqual(expect.arrayContaining(['BreadcrumbList', 'FAQPage']));
});

test('hub claim search finds a listing', async ({ page }) => {
  await page.goto(PATH);
  await page.locator('#claim').getByTestId('claim-search-input').fill('salty dog');
  await expect(page.locator('#claim a[href="/business/claim/salty-dog-cafe"]')).toBeVisible();
});

test('a name typed before the scripts load still finds the listing', async ({ page }) => {
  // Hold every script back, as on a slow connection, and type meanwhile.
  let release!: () => void;
  const held = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route('**/_next/static/**/*.js', async (route) => {
    await held;
    await route.continue();
  });
  await page.goto(PATH, { waitUntil: 'commit' });
  await page.locator('#claim').getByTestId('claim-search-input').fill('salty dog');
  release();
  await expect(page.locator('#claim a[href="/business/claim/salty-dog-cafe"]')).toBeVisible();
});

test('nothing on the hub reaches Google while under test', async ({ page }) => {
  // Typing in the claim search reports `claim_search_used`. From a test that
  // would be a phantom lead signal in the real analytics property.
  const reached: string[] = [];
  page.on('requestfinished', (request) => {
    if (/googletagmanager\.com|google-analytics\.com/.test(request.url())) {
      reached.push(request.url());
    }
  });
  await page.goto(PATH, { waitUntil: 'networkidle' });
  expect(reached).toEqual([]);
});

/** A stretch of directory guide text that minifying leaves as it is. */
function guideTextMarker(): string {
  for (const industry of industries) {
    for (const faq of industry.faqs) {
      const plain = faq.answer.match(/[A-Za-z ]{40,}/);
      if (plain) return plain[0];
    }
  }
  throw new Error('no plain stretch of guide text to look for');
}

test('the hub does not send the directory guides to the browser', async ({ request }) => {
  // The enquiry form's category menu needs each category's name, not its
  // guide: titles, descriptions and FAQs belong to the /local pages.
  const html = await (await request.get(PATH)).text();
  const chunks = [...new Set(html.match(/static\/chunks\/[^"'\\\s<>]+?\.js/g) ?? [])];
  expect(chunks.length).toBeGreaterThan(0);
  const marker = guideTextMarker();
  for (const chunk of chunks) {
    const script = await (await request.get(`/_next/${chunk}`)).text();
    expect(script.includes(marker), `${chunk} carries directory guide text`).toBe(false);
  }
});

test('hub promises nothing about what a claim will cost later', async ({ page }) => {
  await page.goto(PATH);
  const text = (await page.locator('body').textContent()) ?? '';
  expect(text).toMatch(/free/i);
  expect(text).not.toMatch(/stays? free|always free|free forever|forever free/i);
});

test('hub shows only true numbers and the three offers with data prices', async ({ page }) => {
  await page.goto(PATH);
  const proof = page.locator('[data-proof-strip]');
  await expect(proof).toContainText(String(BUSINESS_COUNT));
  await expect(proof).toContainText(String(CATEGORY_COUNT));
  // The proof strip carries the two directory counts and no other figure.
  const numbers = (await proof.innerText()).match(/\d[\d,.]*/g) ?? [];
  expect(numbers.sort()).toEqual([String(BUSINESS_COUNT), String(CATEGORY_COUNT)].sort());

  const offers = getOffers();
  expect(offers.map((o) => o.href)).toEqual(['/local/get-featured', '/advertise', '/sponsorships']);
  for (const offer of offers) {
    await expect(page.locator(`#offers a[href="${offer.href}"]`).first()).toBeVisible();
    await expect(page.locator('#offers')).toContainText(offer.fromPrice);
  }

  // Prices worked out here from the pricing data, independently of getOffers().
  const lowestOf = <T,>(tiers: T[], price: (t: T) => number | null) =>
    [...tiers].sort((a, b) => (price(a) ?? Infinity) - (price(b) ?? Infinity))[0];
  expect(offers[0].fromPrice).toBe(`From ${lowestOf(B2B_TIERS, (t) => t.priceUsd).priceDisplay}`);
  expect(offers[1].fromPrice).toBe(`From ${lowestOf(AD_TIERS, (t) => t.priceUsd).priceDisplay}`);
  const sponsor = lowestOf(sponsorshipTiers, (t) => t.price);
  expect(offers[2].fromPrice).toBe(
    `From $${sponsor.price.toLocaleString('en-US')}${sponsor.cadence === 'event' ? ' one-time' : '/yr'}`,
  );
});

test('hub describes manual review and promises no turnaround', async ({ page }) => {
  await page.goto(PATH);
  const text = await page.locator('body').innerText();
  expect(text).toContain('We review each claim and email you when it is confirmed.');
  expect(text).not.toMatch(
    /\binstant(ly)?\b|verified by email|within [\d–-]+ (business )?(hours?|days?|weeks?)|same day/i,
  );
});

test('hub FAQ answers carry the speakable class and match the schema', async ({ page }) => {
  await page.goto(PATH);
  // textContent, not innerText: the answers sit in closed <details>, which render no text.
  const answers = await page.locator('.faq-answer').allTextContents();
  expect(answers.length).toBeGreaterThanOrEqual(4);
  const faqPage = (await jsonLd(page)).find((node) => node['@type'] === 'FAQPage');
  const schemaAnswers = (
    faqPage!.mainEntity as { acceptedAnswer: { text: string } }[]
  ).map((q) => q.acceptedAnswer.text);
  expect(schemaAnswers).toEqual(answers.map((a) => a.trim()));
});

test('enquiry form fields are labelled and no interest is chosen for the visitor', async ({ page }) => {
  await page.goto(PATH);
  const form = page.locator('#pricing-enquiry form');
  await expect(form.locator('input[type="radio"]:checked')).toHaveCount(0);
  for (const value of ['directory-listing', 'ad-slot', 'sponsorship', 'unsure']) {
    await expect(form.locator(`input[type="radio"][value="${value}"]`)).toHaveCount(1);
  }
  await expect(form.locator('fieldset legend')).toHaveCount(1);
  // Every visible control has a label tied to it.
  const unlabelled = await form
    .locator('input:not([type="radio"]):not([aria-hidden="true"]), select, textarea')
    .evaluateAll((controls) =>
      controls
        .filter((c) => !c.id || !document.querySelector(`label[for="${CSS.escape(c.id)}"]`))
        .map((c) => c.getAttribute('name')),
    );
  expect(unlabelled).toEqual([]);
});

test('enquiry form sends the chosen interest and reports the lead', async ({ page }) => {
  let body: Record<string, string> = {};
  let posts = 0;
  await page.route('**/api/business-inquiry', async (route) => {
    posts += 1;
    body = route.request().postDataJSON();
    await route.fulfill({ json: { ok: true } });
  });
  await page.goto(PATH);
  await page.waitForFunction(gtagReady);
  const form = page.locator('#pricing-enquiry form');
  await form.getByLabel('Business name').fill('Test Bakery');
  await form.getByLabel('Your name').fill('Test Owner');
  await form.getByLabel(/email/i).fill('owner@example.com');
  await form.getByLabel('Industry').selectOption({ index: 1 });
  await form.locator('input[type="radio"][value="ad-slot"]').check();
  await form.locator('button[type="submit"]').click();
  await expect(page.locator('#pricing-enquiry')).toContainText(/be in touch/i);
  expect(posts).toBe(1);
  expect(body.tierInterest).toBe('ad-slot');
  expect(body.businessName).toBe('Test Bakery');
  const lead = (await events(page)).find((e) => e.name === 'generate_lead');
  expect(lead!.params).toMatchObject({
    lead_source: 'business_inquiry_form:for-business',
    lead_type: 'business_inquiry',
  });
});

test('enquiry form shows the server error and keeps what was typed', async ({ page }) => {
  await page.route('**/api/business-inquiry', (route) =>
    route.fulfill({ status: 500, json: { ok: false, error: 'Could not save your enquiry.' } }),
  );
  await page.goto(PATH);
  await page.waitForFunction(gtagReady);
  const form = page.locator('#pricing-enquiry form');
  await form.getByLabel('Business name').fill('Test Bakery');
  await form.getByLabel('Your name').fill('Test Owner');
  await form.getByLabel(/email/i).fill('owner@example.com');
  await form.getByLabel('Industry').selectOption({ index: 1 });
  await form.locator('button[type="submit"]').click();
  await expect(form.getByRole('alert')).toContainText('Could not save your enquiry.');
  await expect(form.getByLabel('Business name')).toHaveValue('Test Bakery');
  expect((await events(page)).some((e) => e.name === 'generate_lead')).toBe(false);
});

test('hub passes the axe scan', async ({ page }) => {
  await page.goto(PATH);
  await expect(page.locator('#pricing-enquiry')).toBeVisible();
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
