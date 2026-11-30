import { expect, test } from '@playwright/test';
import { expectNoViolations, scanSample } from './support';

const paths = [
  '/',
  '/en',
  '/history',
  '/method',
  '/en/method',
  '/compare',
  '/report',
  '/missing-page',
];

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(`${colorScheme} theme`, () => {
    test.use({ colorScheme });

    for (const path of paths) {
      test(`${path} has no violations`, async ({ page }) => {
        await page.goto(path);
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
        await expectNoViolations(page);
      });
    }

    test('every report tab has no violations', async ({ page }) => {
      await scanSample(page);
      for (const tab of await page.getByRole('tab').all()) {
        await tab.click();
        await expect(tab).toHaveAttribute('aria-selected', 'true');
        await expectNoViolations(page);
      }
    });
  });
}

test('content is reachable through the skip link', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skipLink = page.getByRole('link', { name: 'İçeriğe atla' });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('#content')).toBeFocused();
});

test('a scan can be completed with the keyboard alone', async ({ page }) => {
  await page.goto('/');
  const button = page.getByRole('button', { name: 'Örnek sayfayı tara', exact: true });
  for (let step = 0; step < 30; step += 1) {
    await page.keyboard.press('Tab');
    if (await button.evaluate((element) => element === document.activeElement)) break;
  }
  await expect(button).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Sayfa denetleniyor' })).toBeFocused();
  await page.waitForURL(/\/report\?id=/);
  await page.getByRole('tab', { name: 'Sorunlar' }).focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Klavye haritası' })).toBeVisible();
});

const hasHorizontalScroll = (): boolean =>
  document.documentElement.scrollWidth > document.documentElement.clientWidth;

for (const [name, viewport] of [
  ['320px wide', { width: 320, height: 640 }],
  ['200% zoom', { width: 640, height: 400 }],
] as const) {
  test(`layout reflows at ${name}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    for (const path of ['/', '/history', '/method']) {
      await page.goto(path);
      expect(await page.evaluate(hasHorizontalScroll)).toBe(false);
    }
    await scanSample(page);
    for (const tab of await page.getByRole('tab').all()) {
      await tab.click();
      expect(await page.evaluate(hasHorizontalScroll)).toBe(false);
    }
  });
}

test('theme choice is remembered', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Tema').selectOption('dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});
