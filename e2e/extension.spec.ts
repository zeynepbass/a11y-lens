import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium, expect, test, type BrowserContext } from '@playwright/test';
import { expectNoViolations } from './support';

const builtExtension = join(import.meta.dirname, '..', 'apps', 'extension', 'dist');

const grantLocalAccess = (directory: string): void => {
  const path = join(directory, 'manifest.json');
  const manifest = JSON.parse(readFileSync(path, 'utf8')) as Record<string, unknown>;
  writeFileSync(path, JSON.stringify({ ...manifest, host_permissions: ['http://localhost/*'] }));
};

const findExtensionId = async (context: BrowserContext): Promise<string> => {
  const worker = context.serviceWorkers()[0] ?? (await context.waitForEvent('serviceworker'));
  return new URL(worker.url()).host;
};

test('audits a page, highlights issues and opens the web report', async ({ baseURL }) => {
  const extension = mkdtempSync(join(tmpdir(), 'a11y-lens-extension-'));
  cpSync(builtExtension, extension, { recursive: true });
  grantLocalAccess(extension);
  const context = await chromium.launchPersistentContext('', {
    channel: 'chromium',
    locale: 'tr-TR',
    args: [
      `--disable-extensions-except=${extension}`,
      `--load-extension=${extension}`,
      '--lang=tr-TR',
    ],
  });

  try {
    const page = await context.newPage();
    await page.goto(`${baseURL}/fixtures/shop.html`);
    const id = await findExtensionId(context);
    const worker = context.serviceWorkers()[0];
    const tabId = await worker?.evaluate(async (address) => {
      const tabs = await chrome.tabs.query({});
      return tabs.find((tab) => tab.url?.startsWith(address))?.id;
    }, `${baseURL}/fixtures/`);

    const panel = await context.newPage();
    await panel.setViewportSize({ width: 420, height: 900 });
    await panel.goto(`chrome-extension://${id}/panel.html?tab=${tabId}`);
    await panel.getByRole('button', { name: 'Bu sekmeyi tara' }).click();
    await expect(panel.getByText('Görselin alternatif metni yok')).toBeVisible();
    await expect(panel.getByText('Öğe yalnızca fareyle kullanılabiliyor')).toBeVisible();
    await expectNoViolations(panel);

    await panel.getByRole('button', { name: 'Sorunları sayfada göster' }).click();
    const highlights = page.locator('#a11y-lens-highlights > div');
    await expect.poll(() => highlights.count()).toBeGreaterThan(10);

    await panel.getByText('Ayarlar').click();
    await panel.getByLabel('Web uygulamasının adresi').fill(baseURL ?? '');
    await panel.getByRole('button', { name: 'Kaydet' }).click();
    await expect(panel.getByText('Kaydedildi')).toBeVisible();

    const opened = context.waitForEvent('page');
    await panel.getByRole('button', { name: 'Raporu web’de aç' }).click();
    const report = await opened;
    await expect(report.getByRole('heading', { level: 1, name: 'Kuytu Kahve' })).toBeVisible();
  } finally {
    await context.close();
    rmSync(extension, { recursive: true, force: true });
  }
});
