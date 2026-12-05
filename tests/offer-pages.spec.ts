import { test, expect } from '@playwright/test';
import { blockAnalyticsNetwork, events } from './helpers/analytics';
import { expectNoSeriousA11yViolations } from './helpers/axe';

/**
 * The three pages that sell something to a business: directory placement,
 * ad slots, sponsorships. Each gets the photo hero, the claim button first,
 * glass tier cards and the pricing enquiry form above its FAQ.
 *
 * The enquiry form is never sent to the real endpoint; the test answers it.
 */

// `emailLink`: the page had a mailto link before the redesign and must keep it.
// /sponsorships never had one (its contact route is the partner call).
const OFFERS = [
  { path: '/local/get-featured', interest: 'directory-listing', source: 'get-featured', emailLink: true },
  { path: '/advertise', interest: 'ad-slot', source: 'advertise', emailLink: true },
  { path: '/sponsorships', interest: 'sponsorship', source: 'sponsorships', emailLink: false },
];

const gtagReady = () => typeof (window as unknown as { gtag?: unknown }).gtag === 'function';

test.beforeEach(async ({ page }) => {
  await blockAnalyticsNetwork(page);
});

for (const { path, interest, source, emailLink } of OFFERS) {
  test(`${path} has a photo hero with the claim button first`, async ({ page }) => {
    await page.goto(path);
    await page.waitForFunction(gtagReady);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.locator('[data-photo-hero] h1')).toHaveCount(1);
    await expect(page.locator('[data-photo-hero] [data-site-header]')).toBeVisible();
    const first = page
      .locator('[data-photo-hero] [data-hero-actions]')
      .locator('a, button')
      .first();
    await expect(first).toHaveText(/Claim your listing/);
    await expect(first).toHaveAttribute('href', '/for-business#claim');
    await expect(page.locator('footer')).toBeVisible();
    if (emailLink) await expect(page.locator('a[href^="mailto:"]').first()).toBeAttached();

    await first.click();
    await expect(page).toHaveURL(/\/for-business#claim$/);
    const click = (await events(page)).find((e) => e.name === 'business_cta_click');
    expect(click!.params).toMatchObject({ cta_location: 'offer_hero', page_path: path });
  });

  test(`${path} has the enquiry form above the FAQ with its offer preselected`, async ({ page }) => {
    let body: Record<string, string> = {};
    await page.route('**/api/business-inquiry', async (route) => {
      body = route.request().postDataJSON();
      await route.fulfill({ json: { ok: true } });
    });
    await page.goto(path);
    await page.waitForFunction(gtagReady);
    expect(
      await page.evaluate(() => {
        const form = document.querySelector('#pricing-enquiry')!;
        const faq = document.querySelector('[data-faq]')!;
        return !!(form.compareDocumentPosition(faq) & Node.DOCUMENT_POSITION_FOLLOWING);
      }),
    ).toBe(true);
    const form = page.locator('#pricing-enquiry form');
    await expect(form.locator(`input[type="radio"][value="${interest}"]`)).toBeChecked();
    await expect(form.locator('input[type="radio"]:checked')).toHaveCount(1);
    await form.getByLabel('Business name').fill('Test Bakery');
    await form.getByLabel('Your name').fill('Test Owner');
    await form.getByLabel(/email/i).fill('owner@example.com');
    await form.getByLabel('Industry').selectOption({ index: 1 });
    await form.locator('button[type="submit"]').click();
    await expect(page.locator('#pricing-enquiry')).toContainText(/be in touch/i);
    expect(body.tierInterest).toBe(interest);
    const lead = (await events(page)).find((e) => e.name === 'generate_lead');
    expect(lead!.params).toMatchObject({ lead_source: `business_inquiry_form:${source}` });
  });

  test(`${path} tier cards use the glass card surface`, async ({ page }) => {
    await page.goto(path);
    expect(await page.locator('[data-tier-card].glass-card').count()).toBeGreaterThanOrEqual(3);
    // A tier card still shows a price and a way to act on it.
    for (const card of await page.locator('[data-tier-card]').all()) {
      await expect(card).toContainText(/\$\d/);
      expect(await card.locator('a, button').count()).toBeGreaterThan(0);
    }
  });

  test(`${path} hero fits a 375px screen and the page does not scroll sideways`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(path);
    const box = await page.locator('[data-hero-panel]').boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(375);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ),
    ).toBeLessThanOrEqual(0);
  });

  test(`${path} hero and enquiry form pass the axe scan`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('#pricing-enquiry')).toBeVisible();
    await expectNoSeriousA11yViolations(page, ['[data-photo-hero]', '#pricing-enquiry']);
  });
}

test('/sponsorships keeps the partner-call button in its hero', async ({ page }) => {
  await page.goto('/sponsorships');
  const actions = page.locator('[data-photo-hero] [data-hero-actions]');
  await expect(actions.getByText('Book a partner call')).toBeVisible();
  await expect(actions.locator('a[href="#tiers"]')).toBeVisible();
});

test('/advertise has the site header and footer', async ({ page }) => {
  await page.goto('/advertise');
  await expect(page.locator('[data-site-header]')).toBeVisible();
  await expect(page.locator('footer')).toBeVisible();
  await expect(page.locator('footer a[href="/for-business"]')).toHaveCount(1);
});

test('consumer pricing cards keep their own surface', async ({ page }) => {
  // PricingTiers is shared with traveler pricing; only the offer pages opt into glass.
  await page.goto('/services');
  const cards = page.locator('[data-tier-card]');
  if ((await cards.count()) > 0) {
    await expect(page.locator('[data-tier-card].glass-card')).toHaveCount(0);
  }
});
