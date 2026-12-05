import { test, expect, type Page } from '@playwright/test';
import { openMobileMenu } from './helpers/mobileMenu';

/**
 * The photo-glass system: tinted glass over photographs, light glass below.
 * These tests hold the system to its promises (legible over any photo,
 * readable without transparency, a fast hero image, visible focus).
 */

/** Pages whose hero is a photograph. Add a page here when it gets one. */
const PHOTO_HERO_PAGES = [
  '/',
  '/for-business',
  '/local/get-featured',
  '/advertise',
  '/sponsorships',
  '/business/apply',
  '/sponsor/heritage-2027',
];

type Rgb = [number, number, number];
const INK: Rgb = [14, 42, 56];
const WHITE: Rgb = [255, 255, 255];

/** `fg` at `alpha` painted over `bg`. */
function over(fg: Rgb, alpha: number, bg: Rgb): Rgb {
  return fg.map((c, i) => c * alpha + bg[i] * (1 - alpha)) as Rgb;
}

function luminance([r, g, b]: Rgb): number {
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

/** WCAG 2 contrast ratio. */
function contrast(a: Rgb, b: Rgb): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

async function readTokens(page: Page, names: string[]): Promise<Record<string, number>> {
  return page.evaluate((tokenNames) => {
    const style = getComputedStyle(document.documentElement);
    return Object.fromEntries(
      tokenNames.map((n) => [n, parseFloat(style.getPropertyValue(n))]),
    );
  }, names);
}

/**
 * Text that sits directly on tinted glass but is still dark. An element is
 * skipped when it, or an ancestor inside the tinted surface, paints its own
 * mostly opaque background (a filled button, a dropdown panel, a form field).
 */
async function darkTextOnTint(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const parse = (value: string) => {
      const m = value.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0, 1];
      // rgb()/rgba() give 0-255 channels; color(srgb ...) gives 0-1.
      const scale = value.startsWith('color(') ? 255 : 1;
      return { r: m[0] * scale, g: m[1] * scale, b: m[2] * scale, a: m[3] ?? 1 };
    };
    const lum = ({ r, g, b }: { r: number; g: number; b: number }) => {
      const lin = (c: number) => {
        const s = c / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      };
      return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
    };
    const offenders: string[] = [];
    // `.on-photo` covers the header, whose tint is a separate layer behind it.
    for (const surface of document.querySelectorAll(
      '[data-photo-hero] :is(.glass-tint, .on-photo)',
    )) {
      for (const el of surface.querySelectorAll<HTMLElement>('*')) {
        const ownText = [...el.childNodes]
          .filter((n) => n.nodeType === Node.TEXT_NODE)
          .map((n) => n.textContent?.trim() ?? '')
          .join(' ')
          .trim();
        if (!ownText) continue;
        if (!el.checkVisibility({ visibilityProperty: true, opacityProperty: false })) continue;
        if (el.closest('.sr-only')) continue;
        let solid = false;
        for (let node: HTMLElement | null = el; node && node !== surface; node = node.parentElement) {
          if (parse(getComputedStyle(node).backgroundColor).a > 0.5) solid = true;
        }
        if (solid) continue;
        if (lum(parse(getComputedStyle(el).color)) < 0.4) offenders.push(ownText.slice(0, 60));
      }
    }
    return offenders;
  });
}

function alphaOf(color: string): number {
  if (color === 'transparent') return 0;
  const parts = color.match(/[\d.]+/g)?.map(Number) ?? [];
  return parts.length >= 4 ? parts[3] : 1;
}

/** Start time of the page's largest contentful paint, in milliseconds. */
async function readLcp(page: Page): Promise<number> {
  return page.evaluate(
    () =>
      new Promise<number>((resolve) => {
        let latest = 0;
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) latest = entry.startTime;
        });
        observer.observe({ type: 'largest-contentful-paint', buffered: true });
        // Buffered entries arrive in a later task; give them time to land.
        setTimeout(() => {
          observer.disconnect();
          resolve(latest);
        }, 1000);
      }),
  );
}

test('homepage LCP is within 2.5s on a throttled phone (opt-in)', async ({ page, browserName }) => {
  test.skip(
    !process.env.MEASURE_LCP || browserName !== 'chromium',
    'run with MEASURE_LCP=1 against a production build',
  );
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/'); // warm the image optimiser cache
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Network.enable');
  // A first visit: the server has the resized photo ready, the browser has nothing.
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
  await cdp.send('Network.emulateNetworkConditions', {
    offline: false,
    latency: 150,
    downloadThroughput: 1.6e6 / 8,
    uploadThroughput: 750e3 / 8,
  });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const samples: number[] = [];
  for (let i = 0; i < 3; i++) {
    await page.goto('/', { waitUntil: 'load' });
    samples.push(await readLcp(page));
  }
  samples.sort((a, b) => a - b);
  console.log(`homepage LCP on a throttled phone, ms: ${samples.map(Math.round).join(', ')}`);
  expect(samples[0], 'an LCP entry was recorded').toBeGreaterThan(0);
  expect(samples[1], `median of ${samples.join(', ')} ms`).toBeLessThanOrEqual(2500);
});

test('homepage hero keeps its H1 and sits on a photo hero', async ({ page }) => {
  await page.goto('/');
  const h1 = page.getByRole('heading', { level: 1 });
  await expect(h1).toHaveCount(1);
  await expect(h1).toHaveText('The Hilton Head the locals keep to themselves.');
  await expect(page.locator('[data-photo-hero] h1')).toHaveCount(1);
  await expect(page.locator('[data-photo-hero] [data-site-header]')).toBeVisible();
});

for (const path of PHOTO_HERO_PAGES) {
  test(`no dark text on tinted glass on ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('[data-photo-hero] .glass-tint').first()).toBeVisible();
    expect(await darkTextOnTint(page)).toEqual([]);
  });
}

test('hero photo is the priority image', async ({ page }) => {
  await page.goto('/');
  const img = page.locator('[data-photo-hero] img').first();
  await expect(img).toBeVisible();
  await expect(img).not.toHaveAttribute('loading', 'lazy');
  await expect(img).toHaveAttribute('sizes', '100vw');
  expect(await page.locator('link[rel="preload"][as="image"]').count()).toBeGreaterThan(0);
});

test('hero text passes AA against a white photo', async ({ page }) => {
  await page.goto('/');
  const t = await readTokens(page, [
    '--glass-tint-alpha',
    '--hero-scrim-min',
    '--on-photo-soft-alpha',
  ]);
  // Worst case: a pure white photo under the lightest part of the scrim.
  const bg = over(INK, t['--glass-tint-alpha'], over(INK, t['--hero-scrim-min'], WHITE));
  expect(contrast(WHITE, bg)).toBeGreaterThanOrEqual(4.5);
  expect(contrast(over(WHITE, t['--on-photo-soft-alpha'], bg), bg)).toBeGreaterThanOrEqual(4.5);
});

test('hero links pass AA against a white photo, at rest and under the pointer', async ({ page }) => {
  // A link that paints its own faint fill lightens the glass behind its
  // text, so the token maths above does not cover it.
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/');
  const t = await readTokens(page, ['--glass-tint-alpha', '--hero-scrim-min']);
  const glass = over(INK, t['--glass-tint-alpha'], over(INK, t['--hero-scrim-min'], WHITE));

  /** The link's text colour and own fill, as sRGB with alpha, in any colour syntax. */
  const paint = (link: ReturnType<Page['locator']>) =>
    link.evaluate(async (el) => {
      await Promise.all(el.getAnimations().map((a) => a.finished.catch(() => undefined)));
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 1;
      const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
      const rgba = (css: string) => {
        ctx.clearRect(0, 0, 1, 1);
        ctx.fillStyle = css;
        ctx.fillRect(0, 0, 1, 1);
        const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
        return { rgb: [r, g, b] as [number, number, number], alpha: a / 255 };
      };
      const style = getComputedStyle(el);
      return { text: rgba(style.color), fill: rgba(style.backgroundColor) };
    });

  const links = page.locator('[data-hero-panel] a');
  const count = await links.count();
  expect(count).toBeGreaterThan(0);
  for (let i = 0; i < count; i++) {
    const link = links.nth(i);
    const name = (await link.innerText()).replace(/\s+/g, ' ').trim();
    for (const state of ['at rest', 'hovered']) {
      if (state === 'hovered') await link.hover();
      const { text, fill } = await paint(link);
      if (fill.alpha > 0.5) continue; // a filled button is its own surface
      const behind = over(fill.rgb, fill.alpha, glass);
      const ratio = contrast(over(text.rgb, text.alpha, behind), behind);
      expect(ratio, `"${name}" ${state}`).toBeGreaterThanOrEqual(4.5);
    }
  }
});

test('display and eyebrow text turn light on a photo', async ({ page }) => {
  await page.goto('/');
  const color = (selector: string) =>
    page.locator(selector).first().evaluate((el) => getComputedStyle(el).color);
  expect(await color('[data-site-header] .display')).toBe('rgb(255, 255, 255)');
  expect(await color('[data-hero-panel] .eyebrow')).not.toBe('rgb(74, 92, 102)'); // ink-soft
});

test('header tagline shows wherever there is room for it', async ({ page }) => {
  const tagline = page.locator('[data-site-header] a .eyebrow');
  // Plain header: from 640px up.
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/faq');
  await expect(tagline).toBeVisible();
  await expect(tagline).toHaveText(/Independent travel guide/);
  // Glass bar: between 640 and 768 only. Beside the nav there is no room.
  await page.goto('/');
  await expect(tagline).toBeHidden();
  await page.setViewportSize({ width: 700, height: 900 });
  await expect(tagline).toBeVisible();
});

for (const path of ['/', '/faq']) {
  test(`header dropdown opens on keyboard focus on ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(path);
    const trigger = page.locator('[data-site-header] nav a[aria-haspopup="true"]').first();
    const menu = page.locator('[data-site-header] nav [role="menu"]').first();
    await expect(menu).toBeHidden();
    await trigger.focus();
    await expect(menu).toBeVisible();
    await expect.poll(() => menu.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
  });
}

test('Plan today card links to the three live tools', async ({ page }) => {
  await page.goto('/');
  const card = page.locator('[data-plan-today]');
  for (const href of [
    '/hilton-head-tides',
    '/hilton-head-beach-day-planner',
    '/hilton-head-tee-times',
  ]) {
    await expect(card.locator(`a[href="${href}"]`)).toBeVisible();
  }
});

test('hero fits a 375px screen', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  for (const selector of ['[data-hero-panel]', '[data-plan-today]']) {
    const box = await page.locator(selector).boundingBox();
    expect(box, `${selector} is rendered`).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(375);
  }
});

test('mobile drawer covers the screen, with ink text, over a photo hero', async ({ page }) => {
  // Backdrop blur on an ancestor would trap the fixed drawer inside the
  // header bar, and the header's light text would leak into it.
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  const drawer = await openMobileMenu(page);
  expect(await drawer.boundingBox()).toEqual({ x: 0, y: 0, width: 375, height: 812 });
  const wordmark = await drawer
    .locator('.display')
    .first()
    .evaluate((el) => getComputedStyle(el).color);
  expect(wordmark).toBe('rgb(14, 42, 56)'); // ink
});

test('reduced transparency falls back to solid surfaces', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'the media feature is emulated through CDP');
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-transparency', value: 'reduce' }],
  });
  await page.goto('/');
  const surface = await page.locator('[data-hero-panel]').evaluate((el) => {
    const style = getComputedStyle(el);
    return { filter: style.backdropFilter, background: style.backgroundColor };
  });
  expect(surface.filter).toBe('none');
  expect(alphaOf(surface.background)).toBeGreaterThanOrEqual(0.9);
});

test('focus is visible on glass', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', 'script focus does not set :focus-visible in WebKit');
  await page.goto('/');
  const link = page.locator('[data-site-header] a').first();
  await link.focus();
  const outline = await link.evaluate((el) => {
    const style = getComputedStyle(el);
    return { style: style.outlineStyle, width: parseFloat(style.outlineWidth) };
  });
  expect(outline.style).not.toBe('none');
  expect(outline.width).toBeGreaterThanOrEqual(2);
});
