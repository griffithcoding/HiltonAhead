import { expect, type Locator, type Page } from '@playwright/test';

/**
 * Opens the mobile menu and returns its drawer.
 *
 * The hamburger does nothing until the page has hydrated, so the click is
 * retried. Once the drawer is open it covers the button, so a retry must not
 * click again.
 */
export async function openMobileMenu(page: Page): Promise<Locator> {
  const drawer = page.getByRole('dialog', { name: 'Site navigation' });
  await expect(async () => {
    if (!(await drawer.isVisible())) {
      await page.getByRole('button', { name: 'Open menu' }).click({ timeout: 1000 });
    }
    await expect(drawer).toBeVisible({ timeout: 1000 });
  }).toPass();
  return drawer;
}
