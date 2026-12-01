import { randomUUID } from 'node:crypto';
import {
  calculateScore,
  checkUrl,
  collectIssues,
  sortIssues,
  type Report,
  type ScanStep,
} from '@a11y-lens/core';
import type { Browser, Page } from 'playwright-core';
import { launchBrowser } from './browser';
import { ScanError, toScanError } from './errors';
import { inspectKeyboard } from './keyboard';
import { createGuardedProxy, type GuardedProxy, type VirtualHosts } from './network/guarded-proxy';
import type { AddressResolver } from './network/resolve';
import { runRules } from './rules';
import { attachBoxes, attachSnapshots, captureFullPage } from './screenshots';
import { inspectStructure } from './structure';

export type NetworkPolicy = 'guarded' | 'open';

export type ScanOptions = Readonly<{
  url: string;
  source: Report['source'];
  network: NetworkPolicy;
  timeoutMs?: number;
  maxBytes?: number;
  screenshots?: boolean;
  colorScheme?: 'light' | 'dark';
  virtualHosts?: VirtualHosts;
  resolver?: AddressResolver;
  signal?: AbortSignal;
  onStep?: (step: ScanStep) => void;
}>;

const defaults = { timeoutMs: 50_000, maxBytes: 30_000_000 } as const;
const navigationTimeoutMs = 20_000;
const settleTimeoutMs = 4_000;
const maximumScrolls = 12;

const assertAllowed = (url: string, { network, virtualHosts }: ScanOptions): void => {
  if (!URL.canParse(url)) throw new ScanError('invalid-url');
  const parsed = new URL(url);
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new ScanError('invalid-url');
  }
  if (network === 'open' || virtualHosts?.[parsed.hostname]) return;
  const check = checkUrl(url);
  if (check.ok) return;
  throw new ScanError(
    check.reason === 'private' || check.reason === 'port' ? 'blocked-url' : 'invalid-url',
  );
};

const settle = async (page: Page): Promise<void> => {
  const quiet = [
    page.waitForLoadState('load', { timeout: settleTimeoutMs * 2 }),
    page.waitForLoadState('networkidle', { timeout: settleTimeoutMs }),
  ];
  await Promise.allSettled(quiet);
  await page.evaluate(async (limit) => {
    const steps = Math.min(
      limit,
      Math.ceil(document.documentElement.scrollHeight / window.innerHeight),
    );
    for (let step = 0; step < steps; step += 1) {
      window.scrollTo(0, step * window.innerHeight);
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
    window.scrollTo(0, 0);
    await document.fonts.ready;
  }, maximumScrolls);
};

const open = async (page: Page, url: string, proxy: GuardedProxy | undefined): Promise<void> => {
  const visitedHosts: string[] = [];
  page.on('request', (request) => {
    if (request.isNavigationRequest() && request.frame() === page.mainFrame()) {
      visitedHosts.push(new URL(request.url()).hostname);
    }
  });
  const wasBlocked = (): boolean =>
    visitedHosts.some((hostname) => proxy?.wasBlocked(hostname) ?? false);
  try {
    const response = await page.goto(url, {
      waitUntil: 'domcontentloaded',
      timeout: navigationTimeoutMs,
    });
    if (!response || response.status() >= 400) throw new ScanError('unreachable');
    const contentType = response.headers()['content-type'] ?? 'text/html';
    if (!/html|xml/.test(contentType)) throw new ScanError('not-html');
  } catch (error) {
    if (wasBlocked()) throw new ScanError('blocked-url', { cause: error });
    if (/Download is starting/.test(String(error))) throw new ScanError('not-html');
    throw error;
  }
  await settle(page);
  if (wasBlocked()) throw new ScanError('blocked-url');
};

const inspect = async (
  browser: Browser,
  options: ScanOptions,
  proxy: GuardedProxy | undefined,
): Promise<Report> => {
  const { url, source, onStep, screenshots = true, colorScheme = 'light' } = options;
  const startedAt = Date.now();
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    bypassCSP: true,
    serviceWorkers: 'block',
    acceptDownloads: false,
    reducedMotion: 'reduce',
    colorScheme,
  });
  const page = await context.newPage();
  context.on('page', (popup) => {
    if (popup !== page && popup.url() !== 'about:blank') void popup.close();
  });

  onStep?.('opening');
  await open(page, url, proxy);

  onStep?.('rules');
  const axe = await runRules(page);

  onStep?.('structure');
  const structure = await inspectStructure(page);
  const ruleIssues = await attachBoxes(page, collectIssues(axe.violations, structure.findings));

  onStep?.('screenshots');
  const screenshot = screenshots ? await captureFullPage(page, structure.info) : undefined;

  onStep?.('keyboard');
  const finalUrl = page.url();
  const keyboard = await inspectKeyboard(page);

  onStep?.('scoring');
  const ordered = sortIssues([...ruleIssues, ...collectIssues([], keyboard.findings)]);
  const issues = screenshot ? await attachSnapshots(context, screenshot, ordered) : ordered;

  return {
    version: 2,
    id: randomUUID(),
    source,
    url: finalUrl,
    title: structure.info.title,
    language: structure.info.language,
    scannedAt: new Date(startedAt).toISOString(),
    durationMs: Date.now() - startedAt,
    engine: axe.engine,
    score: calculateScore(issues),
    issues,
    passCount: axe.passCount,
    reviewCount: axe.reviewCount,
    headings: structure.headings,
    keyboard: keyboard.audit,
    images: structure.images,
    ...(screenshot ? { screenshot } : {}),
    partial: false,
  };
};

const rejectAfter = (
  milliseconds: number,
  signal: AbortSignal | undefined,
): Readonly<{ promise: Promise<never>; cancel: () => void }> => {
  let cancel = (): void => undefined;
  const promise = new Promise<never>((_resolve, reject) => {
    const abort = (): void => reject(new ScanError('timeout'));
    const timer = setTimeout(abort, milliseconds);
    signal?.addEventListener('abort', abort, { once: true });
    cancel = () => {
      clearTimeout(timer);
      signal?.removeEventListener('abort', abort);
    };
  });
  promise.catch(() => undefined);
  return { promise, cancel };
};

export const scan = async (options: ScanOptions): Promise<Report> => {
  const {
    network,
    onStep,
    signal,
    virtualHosts,
    resolver,
    timeoutMs = defaults.timeoutMs,
    maxBytes = defaults.maxBytes,
  } = options;
  assertAllowed(options.url, options);
  onStep?.('launching');
  const deadline = rejectAfter(timeoutMs, signal);
  let proxy: GuardedProxy | undefined;
  let browser: Browser | undefined;

  const run = async (): Promise<Report> => {
    if (network === 'guarded') {
      proxy = await createGuardedProxy({
        maxBytes,
        ...(virtualHosts ? { virtualHosts } : {}),
        ...(resolver ? { resolver } : {}),
      });
    }
    browser = await launchBrowser({ proxyUrl: proxy?.url });
    return inspect(browser, options, proxy);
  };

  const running = run();
  running.catch(() => undefined);
  try {
    return await Promise.race([running, deadline.promise]);
  } catch (error) {
    if (proxy?.exceededLimit()) throw new ScanError('too-large', { cause: error });
    throw toScanError(error);
  } finally {
    deadline.cancel();
    await browser?.close().catch(() => undefined);
    await proxy?.close();
    void running
      .catch(() => undefined)
      .then(() => Promise.allSettled([browser?.close(), proxy?.close()]));
  }
};
