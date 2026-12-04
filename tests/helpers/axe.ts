import AxeBuilder from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';

/**
 * Axe scan of the current page against WCAG 2 A and AA. Fails on any
 * `critical` or `serious` finding. Decorative `aria-hidden` content is
 * left out.
 */
export async function expectNoSeriousA11yViolations(page: Page): Promise<void> {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    .exclude('[aria-hidden="true"]')
    .analyze();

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
