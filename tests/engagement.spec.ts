import { test, expect, type Page, type Route } from '@playwright/test';
import { brand } from '@/data/brand';
import { newsletter } from '@/data/newsletter';
import { blockAnalyticsNetwork, events } from './helpers/analytics';

/**
 * The ways a traveller can respond to the site: the contact form, the
 * newsletter signup, the email link, and the Call button on a listing.
 *
 * No real form is submitted. Every POST the page makes is answered here, so
 * nothing reaches the database, the mail service or Google.
 */

const gtagReady = () => typeof (window as unknown as { gtag?: unknown }).gtag === 'function';

/** The contact form itself; the footer on the same page has its own email field. */
const contactForm = (page: Page) =>
  page.locator('form', { has: page.getByRole('button', { name: 'Send message' }) });

/** Answer a POST endpoint with `{ ok: true }` and keep what the page sent. */
async function stubPost(page: Page, path: string): Promise<Record<string, unknown>[]> {
  const bodies: Record<string, unknown>[] = [];
  await page.route(`**${path}`, async (route: Route) => {
    if (route.request().method() !== 'POST') return route.continue();
    let body: Record<string, unknown> = {};
    try {
      body = route.request().postDataJSON() ?? {};
    } catch {
      // A sendBeacon body is not always readable; the request still counts.
    }
    bodies.push(body);
    await route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
  });
  return bodies;
}

test.beforeEach(async ({ page }) => {
  await blockAnalyticsNetwork(page);
});

test.describe('contact form', () => {
  test('sends a message and reports one lead', async ({ page }) => {
    const sent = await stubPost(page, '/api/leads');
    await page.goto('/contact');
    await page.waitForFunction(gtagReady);

    const form = contactForm(page);
    await form.getByLabel('Your name').fill('Test Visitor');
    await form.getByLabel('Email', { exact: true }).fill('visitor@example.com');
    await form.getByLabel('Message').fill('Is the Harbour Town lighthouse open in January?');
    await form.getByRole('button', { name: 'Send message' }).click();

    await expect(page.getByRole('status')).toContainText('Message sent');
    expect(sent).toHaveLength(1);
    expect(sent[0]).toMatchObject({
      type: 'contact',
      email: 'visitor@example.com',
      fullName: 'Test Visitor',
      notes: 'Is the Harbour Town lighthouse open in January?',
    });

    const leads = (await events(page)).filter((e) => e.name === 'generate_lead');
    expect(leads).toHaveLength(1);
    expect(leads[0].params).toMatchObject({ lead_type: 'contact', lead_source: 'contact_form' });
    // What the visitor typed never goes to analytics.
    expect(JSON.stringify(leads[0].params)).not.toContain('visitor@example.com');
  });

  test('asks for an email and a message before sending anything', async ({ page }) => {
    const sent = await stubPost(page, '/api/leads');
    await page.goto('/contact');
    const form = contactForm(page);
    await form.getByRole('button', { name: 'Send message' }).click();
    await expect(form.getByRole('alert')).toContainText('email address and a message');
    expect(sent).toHaveLength(0);
  });

  test('shows the server error and keeps what was typed', async ({ page }) => {
    await page.route('**/api/leads', (route) =>
      route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: '{"ok":false,"error":"Could not save your inquiry."}',
      }),
    );
    await page.goto('/contact');
    const form = contactForm(page);
    await form.getByLabel('Email', { exact: true }).fill('visitor@example.com');
    await form.getByLabel('Message').fill('Hello');
    await form.getByRole('button', { name: 'Send message' }).click();
    await expect(form.getByRole('alert')).toContainText('Could not save your inquiry.');
    await expect(form.getByLabel('Message')).toHaveValue('Hello');
    expect((await events(page)).filter((e) => e.name === 'generate_lead')).toHaveLength(0);
  });

  test('the email link is the brand address and its tap is counted', async ({ page }) => {
    test.skip(!brand.contact.email, 'no contact email set in data/brand.ts');
    await page.goto('/contact');
    await page.waitForFunction(gtagReady);
    // First in the page is the one in the contact section; the footer has its own.
    const link = page.locator(`a[href="mailto:${brand.contact.email}"]`).first();
    await expect(link).toBeVisible();
    // Count the tap without letting the browser open a mail program.
    await link.evaluate((a) => {
      a.addEventListener('click', (e) => e.preventDefault());
      (a as HTMLAnchorElement).click();
    });
    const clicks = (await events(page)).filter((e) => e.name === 'contact_email_click');
    expect(clicks).toHaveLength(1);
    expect(clicks[0].params).toMatchObject({ link_location: 'contact_page' });
  });
});

test.describe('newsletter signup', () => {
  test('the homepage form asks for an email address and nothing else', async ({ page }) => {
    const sent = await stubPost(page, '/api/newsletter');
    await page.goto('/');
    await page.waitForFunction(gtagReady);

    const form = page.locator('form', { has: page.getByRole('button', { name: /^Sign up/ }) }).first();
    await form.scrollIntoViewIfNeeded();
    // One field a person can see: the email address.
    // (The honeypot field is off screen and out of the tab order.)
    await expect(form.locator('input:not([tabindex="-1"])')).toHaveCount(1);
    await expect(form).toContainText(newsletter.cadence);

    await form.getByLabel('Email').fill('reader@example.com');
    await form.getByRole('button', { name: /^Sign up/ }).click();
    await expect(page.getByText(newsletter.success.heading).first()).toBeVisible();

    expect(sent).toHaveLength(1);
    expect(sent[0]).toMatchObject({ email: 'reader@example.com', source: 'homepage' });
    expect(sent[0]).not.toHaveProperty('fullName');
    expect(sent[0]).not.toHaveProperty('interests');

    const signups = (await events(page)).filter((e) => e.name === 'sign_up');
    expect(signups).toHaveLength(1);
    expect(signups[0].params).toMatchObject({ signup_source: 'homepage' });
  });

  test('the homepage form comes before the latest guides', async ({ page }) => {
    await page.goto('/');
    const before = await page.evaluate(() => {
      const form = Array.from(document.querySelectorAll('form')).find((f) =>
        /Sign up/.test(f.textContent ?? ''),
      );
      const guides = document.querySelector('a[href="/blog"]');
      const footer = document.querySelector('footer');
      if (!form || !footer) return null;
      return {
        outsideFooter: !footer.contains(form),
        y: form.getBoundingClientRect().top + window.scrollY,
        pageHeight: document.documentElement.scrollHeight,
        hasGuidesLink: !!guides,
      };
    });
    expect(before).not.toBeNull();
    expect(before!.outsideFooter).toBe(true);
    // In the top half of the page, not the last fifth where it used to sit.
    expect(before!.y).toBeLessThan(before!.pageHeight * 0.5);
  });

  test('every signup form on the site makes the same promise', async ({ page }) => {
    for (const path of ['/', '/blog', '/hilton-head-tides']) {
      await page.goto(path);
      const text = await page.locator('body').innerText();
      expect(text, path).toContain(newsletter.cadence);
      expect(text, path).not.toMatch(/one dispatch a (month|week)/i);
    }
  });
});

test.describe('footer', () => {
  test('shows the contact email on every page', async ({ page }) => {
    test.skip(!brand.contact.email, 'no contact email set in data/brand.ts');
    await page.goto('/faq');
    await expect(
      page.locator(`footer a[href="mailto:${brand.contact.email}"]`),
    ).toBeVisible();
  });
});

test.describe('directory listing', () => {
  test('Call is a button-sized link and its tap is counted in both places', async ({ page }) => {
    const tracked = await stubPost(page, '/api/directory/track');
    await page.route('**/api/sponsor/track', (route) => route.fulfill({ status: 204, body: '' }));
    const response = await page.goto('/local/restaurants');
    // The page reads paid tiers from Supabase; without keys it cannot render.
    test.skip(!response || response.status() >= 500, 'directory page needs Supabase keys to render');
    await page.waitForFunction(gtagReady);

    const call = page.locator('article a[href^="tel:"]').first();
    await expect(call).toBeVisible();
    await expect(call).toContainText('Call');
    const box = await call.boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(44);

    // The first thing under the heading is a listing, not the house ad.
    const firstCardHeading = page.locator('article h3').first();
    const houseAd = page.getByRole('complementary', { name: 'Advertise here' });
    if (await houseAd.count()) {
      const adY = (await houseAd.boundingBox())!.y;
      const cardY = (await firstCardHeading.boundingBox())!.y;
      expect(adY).toBeGreaterThan(cardY);
    }

    await call.evaluate((a) => {
      a.addEventListener('click', (e) => e.preventDefault());
      (a as HTMLAnchorElement).click();
    });
    const taps = (await events(page)).filter((e) => e.name === 'directory_phone_click');
    expect(taps).toHaveLength(1);
    expect(taps[0].params).toMatchObject({ industry: 'restaurants', page_path: '/local/restaurants' });
    await expect.poll(() => tracked.length).toBe(1);
    if (tracked[0].eventType) {
      expect(tracked[0]).toMatchObject({ eventType: 'phone_click', industrySlug: 'restaurants' });
    }
  });
});
