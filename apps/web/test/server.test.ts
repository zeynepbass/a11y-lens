import { beforeEach, describe, expect, it, vi } from 'vitest';
import type * as Scanner from '@a11y-lens/scanner';
import type { ScanOptions } from '@a11y-lens/scanner';
import { buildReport } from '../../../packages/core/test/builders';

const scan = vi.hoisted(() => vi.fn());

vi.mock('@a11y-lens/scanner', async (importOriginal) => ({
  ...(await importOriginal<typeof Scanner>()),
  scan,
}));

const loadRoute = () => import('../src/app/api/scan/route');

const post = async (body: string, headers: Record<string, string> = {}) => {
  const { POST } = await loadRoute();
  return POST(
    new Request('http://localhost/api/scan', {
      method: 'POST',
      body,
      headers: { 'content-type': 'application/json', ...headers },
    }),
  );
};

const eventsOf = async (response: Response) =>
  (await response.text())
    .trim()
    .split('\n')
    .map((line): unknown => JSON.parse(line));

beforeEach(() => {
  vi.resetModules();
  vi.unstubAllEnvs();
  scan.mockReset();
});

describe('POST /api/scan', () => {
  it('streams progress and the report', async () => {
    scan.mockImplementation(async (options: ScanOptions) => {
      options.onStep?.('rules');
      return buildReport();
    });
    const events = await eventsOf(await post(JSON.stringify({ url: 'https://example.com' })));
    expect(events).toMatchObject([{ type: 'progress', step: 'rules' }, { type: 'result' }]);
    expect(scan.mock.calls[0]?.[0]).toMatchObject({ network: 'guarded', source: 'web' });
    expect(scan.mock.calls[0]?.[0].virtualHosts).toBeUndefined();
  });

  it('only exposes fixtures to fixture scans', async () => {
    scan.mockResolvedValue(buildReport());
    await eventsOf(await post(JSON.stringify({ fixture: 'shop' })));
    expect(Object.keys(scan.mock.calls[0]?.[0].virtualHosts)).toEqual(['fixtures.a11y-lens.test']);
  });

  it('turns failures into events', async () => {
    const { ScanError } = await import('@a11y-lens/scanner');
    scan.mockRejectedValueOnce(new ScanError('timeout'));
    expect(await eventsOf(await post(JSON.stringify({ url: 'https://example.com' })))).toEqual([
      { type: 'error', code: 'timeout' },
    ]);
    expect(await eventsOf(await post(JSON.stringify({ fixture: 'unknown' })))).toEqual([
      { type: 'error', code: 'invalid-url' },
    ]);
  });

  it.each([
    ['{', 400],
    ['{}', 400],
    [JSON.stringify({ url: 'x'.repeat(5000) }), 400],
  ])('rejects malformed bodies %#', async (body, status) => {
    expect((await post(body)).status).toBe(status);
  });

  it('requires json', async () => {
    expect((await post('{}', { 'content-type': 'text/plain' })).status).toBe(415);
  });

  it('limits requests per client', async () => {
    vi.stubEnv('A11Y_LENS_RATE_LIMIT', '1');
    vi.stubEnv('VERCEL', '1');
    scan.mockResolvedValue(buildReport());
    const body = JSON.stringify({ url: 'https://example.com' });
    expect((await post(body, { 'x-real-ip': '1.1.1.1' })).status).toBe(200);
    const limited = await post(body, { 'x-real-ip': '1.1.1.1' });
    expect(limited.status).toBe(429);
    expect(Number(limited.headers.get('retry-after'))).toBeGreaterThan(0);
    expect((await post(body, { 'x-real-ip': '2.2.2.2' })).status).toBe(200);
  });

  it('limits concurrent scans', async () => {
    vi.stubEnv('A11Y_LENS_MAX_CONCURRENT', '1');
    let finish = (): void => undefined;
    scan.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish = () => resolve(buildReport());
        }),
    );
    const body = JSON.stringify({ url: 'https://example.com' });
    const first = await post(body);
    expect(await eventsOf(await post(body))).toEqual([{ type: 'error', code: 'busy' }]);
    finish();
    expect(await eventsOf(first)).toMatchObject([{ type: 'result' }]);
  });

  it('aborts when the reader leaves', async () => {
    let signal: AbortSignal | undefined;
    scan.mockImplementation((options: ScanOptions) => {
      signal = options.signal;
      return new Promise(() => undefined);
    });
    const response = await post(JSON.stringify({ url: 'https://example.com' }));
    await response.body?.cancel();
    expect(signal?.aborted).toBe(true);
  });
});

describe('GET /fixtures', () => {
  it('serves bundled files only', async () => {
    const { GET } = await import('../src/app/fixtures/[...path]/route');
    const read = (path: string[]) =>
      GET(new Request('http://localhost'), { params: Promise.resolve({ path }) });
    const page = await read(['shop.html']);
    expect(page.status).toBe(200);
    expect(page.headers.get('x-robots-tag')).toBe('noindex');
    expect((await read(['..', 'package.json'])).status).toBe(404);
  });
});
