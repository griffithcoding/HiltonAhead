import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from '@playwright/test';

/**
 * The site sets no text in italics (owner's rule, December 2026). The
 * italic cut of Instrument Sans is not loaded, nothing on a page renders
 * slanted, and no source file asks for an italic. Emphasis is carried by
 * weight and colour.
 */

/** Pages that used italics before the rule: accent words, quotes, <em>, captions. */
const PAGES = [
  '/',
  '/faq',
  '/about',
  '/local',
  '/for-business',
  '/business/apply',
  '/hilton-head-by-the-numbers',
  '/sell-or-rent-your-villa',
  '/blog',
  '/blog/hilton-head-dolphin-tours',
  '/stories',
];

for (const path of PAGES) {
  test(`nothing renders in italics on ${path}`, async ({ page }) => {
    await page.goto(path);
    const slanted = await page.evaluate(() => {
      const found = new Set<string>();
      const describe = (el: Element, what: string) =>
        `${el.tagName.toLowerCase()}.${(el.getAttribute('class') ?? '').slice(0, 40)}: ${what.slice(0, 40)}`;
      // Firefox reports an empty style for boxes it never draws (a <source>
      // inside a <video>), so look for a slant by name, not for "not normal".
      const isSlanted = (fontStyle: string) => fontStyle === 'italic' || fontStyle.startsWith('oblique');
      for (const el of document.querySelectorAll('body *')) {
        const ownText = [...el.childNodes]
          .filter((node) => node.nodeType === Node.TEXT_NODE)
          .map((node) => node.textContent?.trim() ?? '')
          .join(' ')
          .trim();
        if (ownText && isSlanted(getComputedStyle(el).fontStyle)) {
          found.add(describe(el, ownText));
        }
        for (const pseudo of ['::before', '::after']) {
          const style = getComputedStyle(el, pseudo);
          const drawsText = style.content !== 'none' && style.content !== 'normal' && style.content !== '""';
          if (drawsText && isSlanted(style.fontStyle)) found.add(describe(el, pseudo));
        }
      }
      return [...found].slice(0, 12);
    });
    expect(slanted).toEqual([]);
  });
}

test('no italic font file is declared', async ({ page }) => {
  await page.goto('/');
  const italicFaces = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].filter((face) => face.style !== 'normal').map((face) => face.family);
  });
  expect(italicFaces).toEqual([]);
});

test('the browser is told not to slant upright letters', async ({ page }) => {
  // Without an italic font file a browser fakes one by slanting the regular
  // letters, unless synthesis is switched off.
  await page.goto('/');
  const synthesis = await page.evaluate(
    () => getComputedStyle(document.documentElement).getPropertyValue('font-synthesis-style'),
  );
  expect(synthesis.trim()).toBe('none');
});

/** Every source file under `dir` with one of the extensions. */
function sourceFiles(dir: string, extensions: string[]): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...sourceFiles(full, extensions));
    else if (extensions.some((ext) => entry.endsWith(ext))) out.push(full);
  }
  return out;
}

test('no source file asks for italic or oblique text', () => {
  // Covers what a page test cannot see: share images, the island map's
  // labels, email templates.
  const asksForItalic = /font-?style["']?\s*[:=]\s*\{?\s*["']?(italic|oblique)/i;
  const offenders: string[] = [];
  for (const dir of ['app', 'components', 'lib', 'utils', 'data']) {
    for (const file of sourceFiles(dir, ['.ts', '.tsx', '.css'])) {
      readFileSync(file, 'utf8')
        .split('\n')
        .forEach((line, index) => {
          if (asksForItalic.test(line)) offenders.push(`${file}:${index + 1}`);
        });
    }
  }
  expect(offenders).toEqual([]);
});

test('the font loader requests the upright style only', () => {
  const layout = readFileSync(join('app', 'layout.tsx'), 'utf8');
  expect(layout).not.toMatch(/['"]italic['"]/);
});
