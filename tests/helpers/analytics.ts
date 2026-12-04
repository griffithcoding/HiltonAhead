import type { Page } from '@playwright/test';

/**
 * Keep tests from sending anything to Google. The inline `gtag` snippet
 * still runs and fills `window.dataLayer`, which is what `events` reads.
 * Call before `page.goto`.
 */
export async function blockAnalyticsNetwork(page: Page): Promise<void> {
  await page.route(/googletagmanager\.com|google-analytics\.com/, (route) => route.abort());
}

export type RecordedEvent = { name: string; params: Record<string, unknown> };

/** Events pushed through `gtag('event', name, params)` on the current page. */
export async function events(page: Page): Promise<RecordedEvent[]> {
  return page.evaluate(() => {
    const layer = (window as unknown as { dataLayer?: unknown[] }).dataLayer ?? [];
    const out: { name: string; params: Record<string, unknown> }[] = [];
    for (const entry of layer) {
      // gtag pushes its `arguments` object, which is array-like, not an array.
      const args = Array.from(entry as ArrayLike<unknown>);
      if (args[0] !== 'event' || typeof args[1] !== 'string') continue;
      out.push({ name: args[1], params: (args[2] ?? {}) as Record<string, unknown> });
    }
    return out;
  });
}
