import { spawn } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from '@playwright/test';

const port = Number(process.env.SCREENSHOT_PORT ?? 3500);
const origin = `http://localhost:${port}`;
const directory = join('docs', 'screenshots');
const desktop = { width: 1440, height: 900 };
const mobile = { width: 390, height: 844 };
const demo = { name: 'Örnek sayfayı tara', exact: true };

const waitUntilReady = async () => {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      if ((await fetch(origin)).ok) return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }
  throw new Error('Web uygulaması başlatılamadı');
};

const save = async (page, name) => {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  await page.screenshot({ path: join(directory, `${name}.png`) });
  process.stdout.write(`${name}\n`);
};

const openReport = async (page, button = demo) => {
  await page.goto(origin);
  await page.getByRole('button', button).click();
  await page.waitForURL(/\/report\?id=/);
  await page.getByRole('tab', { name: 'Sorunlar' }).waitFor();
};

const captureTab = async (page, tab, name) => {
  await page.getByRole('tab', { name: tab }).click();
  await page.evaluate(() => {
    const list = document.querySelector('[role="tablist"]');
    window.scrollTo(0, (list?.getBoundingClientRect().top ?? 0) + window.scrollY - 32);
  });
  await save(page, name);
};

const captureDesktop = async (browser, colorScheme) => {
  const context = await browser.newContext({ viewport: desktop, colorScheme, locale: 'tr-TR' });
  const page = await context.newPage();
  await page.goto(origin);
  await save(page, `home-${colorScheme}`);
  await page.getByRole('button', demo).click();
  if (colorScheme === 'light') {
    await page
      .locator('[aria-current="step"]', { hasText: /Kurallar|Başlıklar|Ekran|Klavye/ })
      .waitFor();
    await page.screenshot({ path: join(directory, 'progress.png') });
  }
  await page.waitForURL(/\/report\?id=/);
  await page.getByRole('tab', { name: 'Sorunlar' }).waitFor();
  await save(page, `report-${colorScheme}`);
  await captureTab(page, 'Klavye Haritası', `keyboard-map-${colorScheme}`);
  if (colorScheme === 'light') {
    await captureTab(page, 'Sorunlar', 'issues');
    await captureTab(page, 'Başlık Ağacı', 'heading-tree');
    await captureTab(page, 'Kontrast', 'contrast');
    await captureTab(page, 'Renk Körlüğü', 'color-blindness');
    await captureTab(page, 'Alt Metinler', 'alt-text');
    await openReport(page, { name: 'Erişilebilir sürüm sayfasını tara' });
    await page.goto(`${origin}/history`);
    await page.getByRole('checkbox').nth(1).waitFor();
    for (const box of await page.getByRole('checkbox').all()) await box.check();
    await save(page, 'history');
    await page.getByRole('button', { name: 'Seçilenleri karşılaştır' }).click();
    await page.getByText(/Skor değişimi/).waitFor();
    await save(page, 'compare');
  }
  await context.close();
};

const captureMobile = async (browser, colorScheme) => {
  const context = await browser.newContext({
    viewport: mobile,
    deviceScaleFactor: 2,
    colorScheme,
    locale: 'tr-TR',
  });
  const page = await context.newPage();
  await page.goto(origin);
  await save(page, `mobile-home-${colorScheme}`);
  await openReport(page);
  await save(page, `mobile-report-${colorScheme}`);
  await context.close();
};

const captureExtension = async () => {
  const extension = mkdtempSync(join(tmpdir(), 'a11y-lens-extension-'));
  cpSync(join('apps', 'extension', 'dist'), extension, { recursive: true });
  const manifestPath = join(extension, 'manifest.json');
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  writeFileSync(
    manifestPath,
    JSON.stringify({ ...manifest, host_permissions: ['http://localhost/*'] }),
  );
  const context = await chromium.launchPersistentContext('', {
    channel: 'chromium',
    locale: 'tr-TR',
    colorScheme: 'light',
    viewport: { width: 1020, height: 900 },
    args: [
      `--disable-extensions-except=${extension}`,
      `--load-extension=${extension}`,
      '--lang=tr-TR',
    ],
  });
  try {
    const page = await context.newPage();
    await page.goto(`${origin}/fixtures/shop.html`);
    const worker = context.serviceWorkers()[0] ?? (await context.waitForEvent('serviceworker'));
    const tabId = await worker.evaluate(async (address) => {
      const tabs = await globalThis.chrome.tabs.query({});
      return tabs.find((tab) => tab.url?.startsWith(address))?.id;
    }, `${origin}/fixtures/`);
    const panel = await context.newPage();
    await panel.setViewportSize({ width: 420, height: 900 });
    await panel.goto(`chrome-extension://${new URL(worker.url()).host}/panel.html?tab=${tabId}`);
    await panel.getByRole('button', { name: 'Bu sekmeyi tara' }).click();
    await panel.getByRole('button', { name: 'Sorunları sayfada göster' }).click();
    await save(panel, 'extension-panel');
    await page.bringToFront();
    await save(page, 'extension-highlights');
  } finally {
    await context.close();
    rmSync(extension, { recursive: true, force: true });
  }
};

mkdirSync(directory, { recursive: true });
const server = spawn(
  'pnpm',
  ['--filter', '@a11y-lens/web', 'exec', 'next', 'start', '-p', String(port)],
  { stdio: 'ignore', detached: true, env: { ...process.env, A11Y_LENS_RATE_LIMIT: '1000' } },
);

try {
  await waitUntilReady();
  const browser = await chromium.launch();
  for (const colorScheme of ['light', 'dark']) {
    await captureDesktop(browser, colorScheme);
    await captureMobile(browser, colorScheme);
  }
  await browser.close();
  await captureExtension();
} finally {
  process.kill(-server.pid);
}
