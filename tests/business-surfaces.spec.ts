import { test, expect } from '@playwright/test';
import { BUSINESS_NAME_MAX, businessNameFromParam } from '@/app/lib/claimSearch';
import { blockAnalyticsNetwork } from './helpers/analytics';

/**
 * The pages a business owner reaches after the hub: the application form
 * (prefilled from the claim search), a listing's claim page, and the
 * Heritage sponsorship page. No form is submitted here.
 */

test.beforeEach(async ({ page }) => {
  await blockAnalyticsNetwork(page);
});

const nameField = 'input[name="businessName"]';

test('application form is prefilled from the name parameter', async ({ page }) => {
  await page.goto('/business/apply?name=Joe%27s%20Crab%20Shack');
  await expect(page.locator(nameField)).toHaveValue("Joe's Crab Shack");
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page.locator('[data-photo-hero] h1')).toHaveCount(1);
  await expect(page.locator(`.glass ${nameField}`)).toHaveCount(1);
  // The prefilled name can still be edited.
  await page.locator(nameField).fill('Joe’s Crab Shack & Bar');
  await expect(page.locator(nameField)).toHaveValue('Joe’s Crab Shack & Bar');
});

test('application form handles a missing, repeated, oversized or hostile name', async ({ page }) => {
  let dialogs = 0;
  page.on('dialog', (d) => {
    dialogs += 1;
    void d.dismiss();
  });
  await page.goto('/business/apply');
  await expect(page.locator(nameField)).toHaveValue('');
  await page.goto('/business/apply?name=');
  await expect(page.locator(nameField)).toHaveValue('');
  await page.goto('/business/apply?name=%20%20%20');
  await expect(page.locator(nameField)).toHaveValue('');
  await page.goto('/business/apply?name=First&name=Second');
  await expect(page.locator(nameField)).toHaveValue('First');
  await page.goto('/business/apply?name=' + 'x'.repeat(300));
  expect((await page.locator(nameField).inputValue()).length).toBe(120);
  const hostile = '"><script>alert(1)</script>';
  await page.goto('/business/apply?name=' + encodeURIComponent(hostile));
  await expect(page.locator(nameField)).toHaveValue(hostile);
  expect(dialogs).toBe(0);
  // The name never reaches the indexable identity of the page.
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/business\/apply$/);
  expect(await page.title()).not.toContain('script');
});

test('the name parameter is reduced to one safe, short value', () => {
  expect(businessNameFromParam(undefined)).toBe('');
  expect(businessNameFromParam('')).toBe('');
  expect(businessNameFromParam('   ')).toBe('');
  expect(businessNameFromParam(['First', 'Second'])).toBe('First');
  expect(businessNameFromParam([])).toBe('');
  expect(businessNameFromParam('  Salty Dog  ')).toBe('Salty Dog');
  expect(businessNameFromParam('Line one\nLine two\ttabbed')).toBe('Line one Line two tabbed');
  expect(businessNameFromParam('x'.repeat(300))).toHaveLength(BUSINESS_NAME_MAX);
  // An emoji that straddles the limit is dropped whole, not cut in half.
  const cut = businessNameFromParam('x'.repeat(BUSINESS_NAME_MAX - 1) + '🦀');
  expect(cut).toBe('x'.repeat(BUSINESS_NAME_MAX - 1));
});

test('application page keeps its side notes and fits a phone', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/business/apply');
  await expect(page.getByText('What you get')).toBeVisible();
  await expect(page.getByText('What we look for')).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    ),
  ).toBeLessThanOrEqual(0);
});

test('claim page wraps its form in glass and stays noindex', async ({ page }) => {
  await page.goto('/business/claim/salty-dog-cafe');
  await expect(page.locator('.glass form')).toHaveCount(1);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  await expect(page.locator('[data-photo-hero]')).toHaveCount(0);
  await expect(page.locator('[data-site-header]')).toBeVisible();
  await expect(page.locator('.glass')).toContainText('Claim The Salty Dog Cafe');
});

test('Heritage page has a photo hero and a glass enquiry panel', async ({ page }) => {
  await page.goto('/sponsor/heritage-2027');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page.locator('[data-photo-hero] h1')).toContainText(
    'Get in front of 2027 Heritage visitors.',
  );
  await expect(
    page.locator('[data-photo-hero]').getByRole('navigation', { name: 'Breadcrumb' }),
  ).toBeVisible();
  await expect(page.locator('#inquiry .glass form')).toHaveCount(1);
  // The "window" card rides in the hero, on tinted glass.
  await expect(page.locator('[data-photo-hero] aside.glass-tint')).toContainText('The window');
  await expect(page.locator('[data-photo-hero] a[href="#inquiry"]')).toBeVisible();
});

test('Heritage hero fits a phone', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/sponsor/heritage-2027');
  for (const selector of ['[data-hero-panel]', '[data-photo-hero] aside']) {
    const box = await page.locator(selector).boundingBox();
    expect(box, `${selector} is rendered`).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(375);
  }
});
