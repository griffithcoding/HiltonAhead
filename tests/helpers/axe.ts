import AxeBuilder from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';

/**
 * Axe scan of the current page against WCAG 2 A and AA. Fails on any
 * `critical` or `serious` finding. Decorative `aria-hidden` content is
 * left out.
 *
 * `include` limits the scan to those parts of the page (CSS selectors), for
 * pages where only some sections are under test.
 */
export async function expectNoSeriousA11yViolations(
  page: Page,
  include: string[] = [],
): Promise<void> {
  // Entrance animations fade text in. A scan part-way through one reads the
  // blended colours and reports a contrast failure that is gone a moment
  // later, so let every animation that ends run to its end first.
  await page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        .filter((animation) => {
          const end = animation.effect?.getComputedTiming().endTime;
          return typeof end === 'number' && Number.isFinite(end);
        })
        .map((animation) => animation.finished.catch(() => undefined)),
    ),
  );

  let builder = new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    .exclude('[aria-hidden="true"]');
  for (const selector of include) builder = builder.include(selector);
  const results = await builder.analyze();

  const serious = results.violations.filter(
    (v) => v.impact === 'critical' || v.impact === 'serious',
  );
  const summary = serious.map((v) => ({
    id: v.id,
    impact: v.impact,
    help: v.help,
    nodes: v.nodes.slice(0, 5).map((n) => ({
      target: n.target,
      summary: n.failureSummary,
    })),
  }));
  expect(
    serious,
    `Critical or serious a11y violations: ${JSON.stringify(summary, null, 2)}`,
  ).toHaveLength(0);
}
