import { test, expect } from '@playwright/test';
import { brand } from '@/data/brand';
import { allBusinesses, industries } from '@/data/localBusinesses';
import { nav } from '@/data/nav';
import { blockAnalyticsNetwork, events } from './helpers/analytics';
import { expectNoSeriousA11yViolations } from './helpers/axe';
import { openMobileMenu } from './helpers/mobileMenu';

/**
 * The path a business owner takes from the homepage: the "for businesses"
 * band, the claim search inside it, and what gets reported to analytics.
 * No form is submitted here and nothing is sent to Google.
 */

// Counted from the raw directory data, not from the helper the page uses.
const BUSINESS_COUNT = new Set(allBusinesses.map((b) => b.id)).size;
const CATEGORY_COUNT = industries.length;

const gtagReady = () => typeof (window as unknown as { gtag?: unknown }).gtag === 'function';

test.beforeEach(async ({ page }) => {
  await blockAnalyticsNetwork(page);
});

test('business band follows the directory preview and shows true counts', async ({ page }) => {
  await page.goto('/');
  const band = page.locator('#for-business-band');
  await expect(band).toContainText(String(BUSINESS_COUNT));
  await expect(band).toContainText(String(CATEGORY_COUNT));
  await expect(band.getByRole('heading', { level: 2 })).toHaveCount(1);
  await expect(band.getByRole('link', { name: 'See pricing' })).toHaveAttribute(
    'href',
    '/for-business#offers',
  );
  expect(
    await page.evaluate(() => {
      const a = document.querySelector('#local-directory')!;
      const b = document.querySelector('#for-business-band')!;
      return !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    }),
  ).toBe(true);
  await expect(page.locator('#local-directory li a').first()).toHaveClass(/glass-card/);
});

test('searching a known business offers its claim page', async ({ page }) => {
  await page.goto('/');
  const band = page.locator('#for-business-band');
  await band.getByTestId('claim-search-input').fill('salty dog');
  await expect(
    band.getByTestId('claim-search-results').locator('a[href="/business/claim/salty-dog-cafe"]'),
  ).toBeVisible();
  await expect(band.getByTestId('claim-search-status')).not.toBeEmpty();
});

test('the search field has a visible label', async ({ page }) => {
  await page.goto('/');
  const band = page.locator('#for-business-band');
  const input = band.getByTestId('claim-search-input');
  const id = await input.getAttribute('id');
  expect(id).toBeTruthy();
  await expect(band.locator(`label[for="${id}"]`)).toBeVisible();
  await expect(band.getByRole('search')).toHaveCount(1);
});

test('choosing a match, or "Add your business", is reported', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(gtagReady);
  const band = page.locator('#for-business-band');
  await band.getByTestId('claim-search-input').fill('Zzyzx Test Bakery');
  await band.getByTestId('claim-search-add').click();
  await expect(page).toHaveURL(/\/business\/apply\?name=/);
  expect((await events(page)).some((e) => e.name === 'claim_search_add_business')).toBe(true);

  await page.goto('/');
  await page.waitForFunction(gtagReady);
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
  await expect(band.getByTestId('claim-search-add')).toHaveAttribute(
    'href',
    '/business/apply?name=Zzyzx%20Test%20Bakery',
  );
  await expect(band.getByTestId('claim-search-add')).toContainText('Add your business');
});

test('Enter moves focus to the first result, or to the add link', async ({ page }) => {
  await page.goto('/');
  const band = page.locator('#for-business-band');
  const input = band.getByTestId('claim-search-input');

  await input.fill('salty dog');
  await expect(band.getByTestId('claim-search-results').locator('a').first()).toBeVisible();
  await input.press('Enter');
  await expect(page).toHaveURL(/\/$/); // Enter does not submit or leave the page
  await expect(band.getByTestId('claim-search-results').locator('a').first()).toBeFocused();

  await input.fill('Zzyzx Test Bakery');
  await expect(band.getByTestId('claim-search-results').locator('a')).toHaveCount(0);
  await input.press('Enter');
  await expect(band.getByTestId('claim-search-add')).toBeFocused();
});

test('claim search reports use once, with the page and without the typed text', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(gtagReady);
  const input = page.locator('#for-business-band').getByTestId('claim-search-input');
  await input.fill('salty');
  await input.fill('salty dog');
  const used = (await events(page)).filter((e) => e.name === 'claim_search_used');
  expect(used).toHaveLength(1);
  expect(used[0].params).toMatchObject({ page_path: '/', search_location: 'business_band' });
  expect(JSON.stringify(used[0].params)).not.toContain('salty');
});

test('homepage passes the axe scan', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#for-business-band')).toBeVisible();
  await expectNoSeriousA11yViolations(page);
});

// ——— The "List your business" header button ———

test('header button is on the homepage and leads to the hub', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(gtagReady);
  const header = page.locator('[data-site-header]');
  const cta = header.getByRole('link', { name: 'List your business' });
  await expect(cta).toBeVisible();
  await expect(cta).toHaveAttribute('href', '/for-business');
  await expect(header.getByRole('link', { name: 'Business Login' }).first()).toBeAttached();
  await cta.click();
  await expect(page).toHaveURL(/\/for-business$/);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  const click = (await events(page)).find((e) => e.name === 'business_cta_click');
  expect(click!.params).toMatchObject({ cta_location: 'header', page_path: '/' });
});

test('header button is on a page with the plain header too', async ({ page }) => {
  await page.goto('/faq');
  const cta = page.locator('[data-site-header]').getByRole('link', { name: 'List your business' });
  await expect(cta).toBeVisible();
  await expect(cta).toHaveAttribute('href', '/for-business');
});

for (const width of [768, 1024, 1280, 1440]) {
  for (const path of ['/', '/faq']) {
    test(`header fits at ${width}px on ${path}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const m = await page.locator('[data-site-header]').evaluate((header) => {
        const mark = header.querySelector('.display')!;
        const items = [...header.querySelectorAll('nav > *')].filter(
          (el) => (el as HTMLElement).offsetParent !== null,
        );
        // The wordmark's text box, not its element box: the element can be
        // squeezed narrower than the words it holds.
        const text = document.createRange();
        text.selectNodeContents(mark);
        return {
          markTextRight: text.getBoundingClientRect().right,
          navLeft: Math.min(...items.map((el) => el.getBoundingClientRect().left)),
          maxRight: Math.max(...items.map((el) => el.getBoundingClientRect().right)),
          markHeight: mark.getBoundingClientRect().height,
          markFont: parseFloat(getComputedStyle(mark).fontSize),
          pageOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        };
      });
      expect(m.maxRight).toBeLessThanOrEqual(width);
      expect(m.pageOverflow).toBeLessThanOrEqual(0);
      // The nav does not run over the wordmark.
      expect(m.navLeft).toBeGreaterThanOrEqual(m.markTextRight);
      // Wordmark still on one line. At 768 it already took two lines before
      // the button existed (44px tall at 22px on /, 60px at 30px on /faq),
      // so there the check is "no worse than that".
      const lines = width === 768 ? 2 : 1;
      expect(m.markHeight).toBeLessThanOrEqual(m.markFont * lines + m.markFont * 0.3);
    });
  }
}

// The trip-planning button is switched off in data/features.ts. If it is
// switched back on, the header has to hold it beside "List your business".
// These tests put the button where Header renders it and measure.
for (const width of [1280, 1440]) {
  for (const path of ['/', '/faq']) {
    test(`header has room for the trip-planning button at ${width}px on ${path}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const header = page.locator('[data-site-header]');
      // React discards an element it did not render if it arrives before the
      // page's scripts have attached, so the button is put back and the whole
      // check repeated until one pass holds from start to finish.
      await expect(async () => {
        await header.locator('nav').evaluate((nav, label) => {
          if (nav.querySelector('[data-trip-cta]')) return;
          const pill = document.createElement('a');
          pill.setAttribute('data-trip-cta', '');
          pill.href = '#';
          // The classes Header gives the button.
          pill.className =
            'group inline-flex items-center gap-2 rounded-full border border-ocean-mid bg-ocean-mid px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.12em] text-ink';
          pill.textContent = `${label} →`;
          nav.appendChild(pill);
        }, brand.cta.label);
        const m = await header.evaluate((el) => {
          const mark = el.querySelector('.display')!;
          const tagline = el.querySelector('a .eyebrow') as HTMLElement | null;
          const items = [...el.querySelectorAll('nav > *')].filter(
            (item) => (item as HTMLElement).offsetParent !== null,
          );
          const text = document.createRange();
          text.selectNodeContents(mark);
          return {
            markTextRight: text.getBoundingClientRect().right,
            navLeft: Math.min(...items.map((item) => item.getBoundingClientRect().left)),
            maxRight: Math.max(...items.map((item) => item.getBoundingClientRect().right)),
            headerRight: el.getBoundingClientRect().right,
            markHeight: mark.getBoundingClientRect().height,
            markFont: parseFloat(getComputedStyle(mark).fontSize),
            taglineLines:
              tagline && tagline.offsetParent !== null
                ? Math.round(
                    tagline.getBoundingClientRect().height /
                      parseFloat(getComputedStyle(tagline).lineHeight),
                  )
                : 0,
            pageOverflow:
              document.documentElement.scrollWidth - document.documentElement.clientWidth,
          };
        });
        expect(m.maxRight).toBeLessThanOrEqual(m.headerRight + 0.5);
        expect(m.pageOverflow).toBeLessThanOrEqual(0);
        expect(m.navLeft).toBeGreaterThanOrEqual(m.markTextRight);
        expect(m.markHeight).toBeLessThanOrEqual(m.markFont * 1.3);
        // No worse than the two lines the tagline takes today.
        expect(m.taglineLines).toBeLessThanOrEqual(2);
        // Business Login gives up its place in the row and stays in the menu.
        await expect(
          header.locator('nav > a', { hasText: nav.businessPortal.label }),
        ).toBeHidden({ timeout: 1000 });
        await header.locator('nav a[aria-haspopup="true"]', { hasText: 'Businesses' }).focus();
        await expect(
          header.getByRole('menuitem', { name: nav.businessPortal.label }),
        ).toBeVisible({ timeout: 1000 });
        await expect(header.locator('[data-trip-cta]')).toBeAttached({ timeout: 500 });
      }).toPass({ timeout: 20_000 });
    });
  }
}

test('mobile menu carries the business link', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await page.waitForFunction(gtagReady);
  const drawer = await openMobileMenu(page);
  const cta = drawer.getByRole('link', { name: 'List your business' });
  await expect(cta).toBeVisible();
  await expect(cta).toHaveAttribute('href', '/for-business');
  await expect(drawer.getByRole('link', { name: 'Business Login' })).toBeVisible();
  await cta.click();
  await expect(page).toHaveURL(/\/for-business$/);
  await expect(drawer).toHaveCount(0); // the drawer closed
  const click = (await events(page)).find((e) => e.name === 'business_cta_click');
  expect(click!.params).toMatchObject({ cta_location: 'mobile_menu', page_path: '/' });
});
