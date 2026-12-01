import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';
import { scanSample } from './support';

const submit = async (page: Page, address: string): Promise<void> => {
  await page.goto('/');
  await page.getByLabel('Sayfa adresi').fill(address);
  await page.getByRole('button', { name: 'Sayfayı tara', exact: true }).click();
};

test('reports real issues of the sample page', async ({ page }) => {
  await scanSample(page);
  await expect(page.getByRole('heading', { level: 1, name: 'Kuytu Kahve' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Görselin alternatif metni yok' })).toBeVisible();
  await expect(page.getByRole('img', { name: /Erişilebilirlik skoru/ })).toBeVisible();

  await page.getByRole('button', { name: /^Kritik/ }).click();
  await expect(page.getByRole('heading', { name: 'Görselin alternatif metni yok' })).toBeHidden();

  await page.getByRole('tab', { name: 'Klavye Haritası' }).click();
  await expect(page.getByRole('table', { name: 'Odak sırası' }).getByRole('row')).toHaveCount(16);
  await page.getByRole('tab', { name: 'Başlık Ağacı' }).click();
  await expect(page.getByText('Seviye atlandı, beklenen h3')).toBeVisible();
  await page.getByRole('tab', { name: 'Kontrast' }).click();
  await expect(page.getByRole('img', { name: /AAA önerisi/ }).first()).toBeVisible();
  await page.getByRole('tab', { name: 'Renk Körlüğü' }).click();
  await page.getByLabel(/Akromatopsi/).check();
  await expect(page.getByAltText('Sayfanın Akromatopsi ile görünümü')).toBeVisible();
  await page.getByRole('tab', { name: 'Alt Metinler' }).click();
  await expect(page.getByText('IMG_124.jpg')).toBeVisible();
});

test('names the trapped elements of the keyboard page', async ({ page }) => {
  await scanSample(page, 'Klavye sayfasını tara');
  await page.getByRole('tab', { name: 'Klavye Haritası' }).click();
  await expect(page.getByText('Odak tuzağı bulundu')).toBeVisible();
});

test('announces each step', async ({ page }) => {
  await page.route('**/api/scan', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    await route.continue();
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'Örnek sayfayı tara', exact: true }).click();
  await expect(page.getByRole('status')).toHaveText('Tarayıcı başlatılıyor');
  await page.getByRole('button', { name: 'Taramayı iptal et' }).click();
  await expect(page.getByLabel('Sayfa adresi')).toBeVisible();
});

for (const [address, message] of [
  ['', 'Bu bir web adresine benzemiyor'],
  ['ftp://example.com', 'Yalnızca http ve https'],
  ['http://localhost:3000', 'özel ağdaki adresler'],
  ['http://169.254.169.254/latest', 'özel ağdaki adresler'],
  ['https://a:b@example.com', 'parola içeren'],
  ['https://example.com:22', 'bağlantı noktası'],
] as const) {
  test(`explains why "${address}" is rejected`, async ({ page }) => {
    await submit(page, address);
    const field = page.getByLabel('Sayfa adresi');
    await expect(field).toBeFocused();
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(page.getByText(message)).toBeVisible();
  });
}

for (const code of [
  'blocked-url',
  'unreachable',
  'timeout',
  'too-large',
  'not-html',
  'busy',
  'unknown',
]) {
  test(`shows a helpful screen for ${code}`, async ({ page }) => {
    await page.route('**/api/scan', (route) =>
      route.fulfill({
        contentType: 'application/x-ndjson',
        body: `${JSON.stringify({ type: 'error', code })}\n`,
      }),
    );
    await submit(page, 'https://example.com');
    await expect(page.locator(`[data-error-code="${code}"]`)).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
    await page.getByRole('button', { name: 'Başka bir adres gir' }).click();
    await expect(page.getByLabel('Sayfa adresi')).toBeVisible();
  });
}

test('the api refuses private networks and malformed requests', async ({ request }) => {
  const read = async (data: unknown) => {
    const response = await request.post('/api/scan', { data });
    const lines = (await response.text()).trim().split('\n');
    return { status: response.status(), last: JSON.parse(lines.at(-1) ?? '{}') as unknown };
  };
  expect((await read({ url: 'http://127.0.0.1:3000' })).last).toMatchObject({
    code: 'blocked-url',
  });
  expect((await read({ url: 'http://[::ffff:10.0.0.1]/' })).last).toMatchObject({
    code: 'blocked-url',
  });
  expect((await read({ url: 'file:///etc/passwd' })).last).toMatchObject({ code: 'invalid-url' });
  expect((await read({ fixture: 'unknown' })).last).toMatchObject({ code: 'invalid-url' });
  expect((await read({ nope: true })).status).toBe(400);
  const plain = await request.post('/api/scan', {
    data: 'x',
    headers: { 'content-type': 'text/plain' },
  });
  expect(plain.status()).toBe(415);
});

test('a shared link opens the summary in another browser', async ({ page, browser, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await scanSample(page);
  const score = await page
    .getByRole('img', { name: /Erişilebilirlik skoru/ })
    .getAttribute('aria-label');
  await page.getByRole('button', { name: 'Bağlantıyı kopyala' }).click();
  await expect(page.getByText('Bağlantı kopyalandı')).toBeVisible();
  const link = await page.getByLabel('Paylaşım bağlantısı').inputValue();
  expect(link.length).toBeLessThan(20_000);

  const visitor = await browser.newPage();
  await visitor.goto(link);
  await expect(visitor.getByRole('heading', { level: 1, name: 'Kuytu Kahve' })).toBeVisible();
  await expect(visitor.getByRole('img', { name: score ?? '' })).toBeVisible();
  await expect(visitor.getByText('özet bağlantısından')).toBeVisible();
  await visitor.close();
});

test('broken links and unknown pages are explained', async ({ page }) => {
  await page.goto('/report#r=broken');
  await expect(page.getByRole('heading', { name: 'Rapor bulunamadı' })).toBeVisible();
  const response = await page.goto('/missing-page');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Sayfa bulunamadı' })).toBeVisible();
});

test('exports json and standalone html', async ({ page }) => {
  await scanSample(page);
  const save = async (name: string): Promise<string> => {
    const pending = page.waitForEvent('download');
    await page.getByRole('button', { name }).click();
    return readFile(await (await pending).path(), 'utf8');
  };
  expect(JSON.parse(await save('JSON indir'))).toMatchObject({ version: 2, title: 'Kuytu Kahve' });
  const html = await save('HTML indir');
  expect(html).toContain('<!doctype html>');
  expect(html).not.toContain('<script');
});

test('printing hides controls', async ({ page }) => {
  await scanSample(page);
  await page.emulateMedia({ media: 'print' });
  await expect(page.getByRole('banner')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'JSON indir' })).toBeHidden();
  await expect(page.getByRole('heading', { name: 'Görselin alternatif metni yok' })).toBeVisible();
});

test('two scans can be compared and deleted', async ({ page }) => {
  await scanSample(page, 'Kahve dükkânı sayfasını tara');
  await scanSample(page, 'Erişilebilir sürüm sayfasını tara');
  await page.goto('/history');
  const boxes = page.getByRole('checkbox');
  await expect(boxes).toHaveCount(2);
  await boxes.nth(0).check();
  await boxes.nth(1).check();
  await page.getByRole('button', { name: 'Seçilenleri karşılaştır' }).click();
  await expect(page.getByText(/Skor değişimi: \+/)).toBeVisible();
  const fixed = page.getByRole('region', { name: /Düzelen sorunlar/ });
  await expect(fixed.getByText('Görselin alternatif metni yok')).toBeVisible();

  await page.goto('/history');
  await page
    .getByRole('button', { name: /taramasını sil/ })
    .first()
    .click();
  await expect(boxes).toHaveCount(1);
});

test('the interface is only available in turkish', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
  await expect(page.getByRole('link', { name: 'English' })).toHaveCount(0);
  const response = await page.goto('/en');
  expect(response?.status()).toBe(404);
  await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
});
