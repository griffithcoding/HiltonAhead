import { test, expect, type Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Search-field guard for the pages the photo-glass redesign touches.
 *
 * The baseline in tests/fixtures/seo-baseline.json was recorded from the
 * rendered HTML before the redesign. A page may gain headings and internal
 * links; it may not change its title, description, canonical, robots, H1 or
 * structured data, and it may not lose or reorder a heading or drop a link.
 *
 * Re-record (only when a change to these fields is intended):
 *   UPDATE_SEO_BASELINE=1 npx playwright test tests/seo-fields.spec.ts --project=chromium
 */

const PAGES = [
  '/',
  '/local/get-featured',
  '/advertise',
  '/sponsorships',
  '/sponsor/heritage-2027',
  '/business/apply',
  '/business/claim/salty-dog-cafe',
];

const BASELINE = path.join(__dirname, 'fixtures', 'seo-baseline.json');
const UPDATE = process.env.UPDATE_SEO_BASELINE === '1';

type Heading = { level: number; text: string };
type SeoFields = {
  status: number;
  title: string;
  description: string | null;
  canonical: string | null;
  robots: string | null;
  h1: string[];
  headings: Heading[];
  jsonLd: unknown[];
  internalLinks: string[];
};

async function readSeoFields(page: Page, pagePath: string): Promise<SeoFields> {
  const response = await page.goto(pagePath, { waitUntil: 'load' });
  await expect(page).toHaveTitle(/\S/);
  const fields = await page.evaluate(() => {
    const norm = (s: string | null | undefined) => (s ?? '').replace(/\s+/g, ' ').trim();
    const attr = (selector: string, name: string) =>
      document.querySelector(selector)?.getAttribute(name) ?? null;
    return {
      title: norm(document.title),
      description: attr('meta[name="description"]', 'content'),
      canonical: attr('link[rel="canonical"]', 'href'),
      robots: attr('meta[name="robots"]', 'content'),
      h1: [...document.querySelectorAll('h1')].map((el) => norm(el.textContent)),
      headings: [...document.querySelectorAll('h2, h3')].map((el) => ({
        level: Number(el.tagName.slice(1)),
        text: norm(el.textContent),
      })),
      jsonLd: [...document.querySelectorAll('script[type="application/ld+json"]')].map((el) =>
        JSON.parse(el.textContent || 'null'),
      ),
      internalLinks: [
        ...new Set(
          [...document.querySelectorAll('a[href]')]
            .map((el) => el.getAttribute('href') || '')
            .filter((href) => href.startsWith('/')),
        ),
      ].sort(),
    };
  });
  return { status: response?.status() ?? 0, ...fields };
}

function loadBaseline(): Record<string, SeoFields> {
  return JSON.parse(fs.readFileSync(BASELINE, 'utf8'));
}

/**
 * A countdown heading ("Heritage 2027 is 128 days away.") changes every day,
 * so the number of days is left out of the comparison.
 */
function withoutCountdown(text: string): string {
  return text.replace(/\b\d+ days? away\b/g, 'N days away');
}

/** Every item of `was` appears in `now`, in the same order. */
function missingFromSequence(was: Heading[], now: Heading[]): Heading[] {
  const missing: Heading[] = [];
  let cursor = 0;
  for (const heading of was) {
    const found = now.findIndex(
      (h, i) =>
        i >= cursor &&
        h.level === heading.level &&
        withoutCountdown(h.text) === withoutCountdown(heading.text),
    );
    if (found === -1) missing.push(heading);
    else cursor = found + 1;
  }
  return missing;
}

if (UPDATE) {
  test('record the SEO baseline', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'the baseline is recorded once, from chromium');
    test.setTimeout(180_000);
    const baseline: Record<string, SeoFields> = {};
    for (const pagePath of PAGES) {
      const fields = await readSeoFields(page, pagePath);
      expect(fields.status, `${pagePath} must render without a database`).toBe(200);
      baseline[pagePath] = fields;
    }
    fs.mkdirSync(path.dirname(BASELINE), { recursive: true });
    fs.writeFileSync(BASELINE, JSON.stringify(baseline, null, 2) + '\n');
  });
} else {
  for (const pagePath of PAGES) {
    test(`SEO fields unchanged on ${pagePath}`, async ({ page }) => {
      const was = loadBaseline()[pagePath];
      expect(was, `no baseline recorded for ${pagePath}`).toBeTruthy();
      const now = await readSeoFields(page, pagePath);

      expect(now.status).toBe(200);
      expect(now.title).toBe(was.title);
      expect(now.description).toBe(was.description);
      expect(now.canonical).toBe(was.canonical);
      expect(now.robots).toBe(was.robots);
      expect(now.h1).toEqual(was.h1);
      expect(now.jsonLd).toEqual(was.jsonLd);
      expect(
        missingFromSequence(was.headings, now.headings),
        'headings removed or reordered',
      ).toEqual([]);
      expect(
        was.internalLinks.filter((href) => !now.internalLinks.includes(href)),
        'internal links dropped',
      ).toEqual([]);
    });
  }
}
