import 'fake-indexeddb/auto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { buildReport } from '../../../packages/core/test/builders';
import { reportFilename, downloadText } from '../src/client/download';
import { listReports, loadReport, removeReport, saveReport } from '../src/client/report-storage';
import { requestScan, ScanFailure } from '../src/client/scan-stream';
import { isReportTab, useReportStore, useScanStore } from '../src/client/stores';
import {
  applyTheme,
  isThemeChoice,
  readThemeChoice,
  resolveTheme,
  themeScript,
  themeStorageKey,
} from '../src/client/theme';
import { safeLink } from '../src/components/report/safe-link';

const respondWith = (chunks: readonly string[]) => {
  const encoder = new TextEncoder();
  const body = new ReadableStream({
    start: (controller) => {
      for (const chunk of chunks) controller.enqueue(encoder.encode(chunk));
      controller.close();
    },
  });
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => ({ body })),
  );
};

const run = (onStep = vi.fn()) =>
  requestScan({ url: 'https://example.com' }, new AbortController().signal, onStep);

const codeOf = async (promise: Promise<unknown>): Promise<string> => {
  try {
    await promise;
    return 'resolved';
  } catch (error) {
    return error instanceof ScanFailure ? error.code : 'other';
  }
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('requestScan', () => {
  it('parses events that are split across chunks', async () => {
    const onStep = vi.fn();
    const result = JSON.stringify({ type: 'result', report: buildReport() });
    respondWith(['{"type":"progress","st', 'ep":"rules"}\nnoise\n', result]);
    expect((await run(onStep)).id).toBe('report-1');
    expect(onStep).toHaveBeenCalledWith('rules');
  });

  it('turns error events into failures', async () => {
    respondWith(['{"type":"error","code":"busy"}\n']);
    expect(await codeOf(run())).toBe('busy');
  });

  it('treats a truncated stream as a timeout', async () => {
    respondWith([]);
    expect(await codeOf(run())).toBe('timeout');
  });

  it('handles network failures and missing bodies', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.reject(new TypeError('offline'))),
    );
    expect(await codeOf(run())).toBe('unknown');
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({ body: null })),
    );
    expect(await codeOf(run())).toBe('unknown');
  });

  it('lets cancellations through', async () => {
    const controller = new AbortController();
    controller.abort();
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.reject(new DOMException('x', 'AbortError'))),
    );
    const pending = requestScan({ fixture: 'shop' }, controller.signal, vi.fn());
    expect(await codeOf(pending)).toBe('other');
  });
});

describe('report storage', () => {
  it('saves, lists newest first and removes', async () => {
    await saveReport(buildReport({ id: 'a', scannedAt: '2026-01-01T00:00:00.000Z' }));
    await saveReport(buildReport({ id: 'b', scannedAt: '2026-02-01T00:00:00.000Z' }));
    expect((await listReports()).map((report) => report.id)).toEqual(['b', 'a']);
    expect((await loadReport('a'))?.id).toBe('a');
    await removeReport('a');
    expect(await loadReport('a')).toBeNull();
  });

  it('keeps the most recent thirty', async () => {
    for (let index = 0; index < 32; index += 1) {
      const scannedAt = new Date(Date.UTC(2027, 0, index + 1)).toISOString();
      await saveReport(buildReport({ id: `n${index}`, scannedAt }));
    }
    const ids = (await listReports()).map((report) => report.id);
    expect(ids).toHaveLength(30);
    expect(ids[0]).toBe('n31');
    expect(ids).not.toContain('n0');
  });
});

describe('downloads', () => {
  it('names files after the host', () => {
    expect(reportFilename('https://example.com/a', 'json')).toBe('a11y-lens-example.com.json');
    expect(reportFilename('nonsense', 'html')).toBe('a11y-lens-report.html');
  });

  it('cleans up after itself', () => {
    const create = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:x');
    const revoke = vi.spyOn(URL, 'revokeObjectURL').mockReturnValue();
    downloadText('a.json', 'application/json', '{}');
    expect(create).toHaveBeenCalledOnce();
    expect(revoke).toHaveBeenCalledWith('blob:x');
    expect(document.querySelector('a')).toBeNull();
  });
});

describe('safeLink', () => {
  it.each([
    ['https://example.com', 'https://example.com/'],
    ['javascript:alert(1)', undefined],
    ['data:text/html,x', undefined],
    ['http://fixtures.a11y-lens.test/shop.html', undefined],
    ['nonsense', undefined],
  ])('%s', (url, expected) => {
    expect(safeLink(url)).toBe(expected);
  });
});

describe('stores', () => {
  it('toggles filters and resets', () => {
    const store = useReportStore.getState();
    store.toggleSeverity('critical');
    store.togglePrinciple('robust');
    store.setIncludeBestPractices(false);
    store.setTab('contrast');
    expect(useReportStore.getState().severities.has('critical')).toBe(false);
    expect(useReportStore.getState().principles.has('robust')).toBe(false);
    store.toggleSeverity('critical');
    expect(useReportStore.getState().severities.has('critical')).toBe(true);
    store.reset();
    expect(useReportStore.getState().tab).toBe('issues');
    expect(isReportTab('nope')).toBe(false);
  });

  it('tracks the current step', () => {
    useScanStore.getState().setStep('keyboard');
    expect(useScanStore.getState().step).toBe('keyboard');
  });
});

describe('theme', () => {
  beforeEach(() => localStorage.clear());

  it('remembers the choice', () => {
    applyTheme('dark');
    expect(readThemeChoice()).toBe('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('falls back to the system', () => {
    localStorage.setItem(themeStorageKey, 'sepia');
    expect(readThemeChoice()).toBe('system');
    expect(['light', 'dark']).toContain(resolveTheme('system'));
    expect(isThemeChoice('light')).toBe(true);
    expect(themeScript).toContain(themeStorageKey);
  });
});
