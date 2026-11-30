import AxeBuilder from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';

export const expectNoViolations = async (page: Page): Promise<void> => {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .analyze();
  const summary = results.violations.map((violation) => ({
    id: violation.id,
    targets: violation.nodes.map((node) => node.target.join(' ')),
  }));
  expect(summary).toEqual([]);
};

export const scanSample = async (page: Page, name = 'Örnek sayfayı tara'): Promise<void> => {
  await page.goto('/');
  await page.getByRole('button', { name, exact: true }).click();
  await page.waitForURL(/\/report\?id=/, { timeout: 45_000 });
  await expect(page.getByRole('tab', { name: 'Sorunlar' })).toBeVisible();
};
