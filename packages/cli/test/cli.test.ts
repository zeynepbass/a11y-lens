import type { Report } from '@a11y-lens/core';
import { ScanError, type ScanOptions } from '@a11y-lens/scanner';
import { describe, expect, it, vi } from 'vitest';
import { buildIssue, buildReport } from '../../core/test/builders';
import { formatReport, formatText } from '../src/format';
import { parseCommand } from '../src/options';
import { runCli } from '../src/run';

const createEnvironment = (scan: (options: ScanOptions) => Promise<Report>) => ({
  version: '1.2.3',
  scan: vi.fn(scan),
  writeOut: vi.fn<(text: string) => void>(),
  writeError: vi.fn<(text: string) => void>(),
  writeFile: vi.fn<(path: string, text: string) => Promise<void>>(async () => undefined),
});

const passing = () => createEnvironment(async () => buildReport());

describe('parseCommand', () => {
  it('reads options', () => {
    expect(
      parseCommand([
        'example.com',
        '--threshold',
        '90',
        '--format',
        'html',
        '-o',
        'r.html',
        '--locale',
        'en',
        '--dark',
        '--timeout',
        '30',
      ]),
    ).toEqual({
      kind: 'scan',
      options: {
        url: 'https://example.com',
        threshold: 90,
        format: 'html',
        output: 'r.html',
        locale: 'en',
        timeoutMs: 30_000,
        colorScheme: 'dark',
      },
    });
  });

  it.each([
    [[]],
    [['a.com', 'b.com']],
    [['a.com', '--threshold', '101']],
    [['a.com', '--threshold', 'x']],
    [['a.com', '--threshold', ' ']],
    [['a.com', '--timeout', '0']],
    [['a.com', '--format', 'pdf']],
    [['a.com', '--locale', 'de']],
    [['http://exa mple']],
    [['a.com', '--unknown']],
  ])('rejects %j', (argv) => {
    expect(parseCommand(argv).kind).toBe('invalid');
  });
});

describe('runCli', () => {
  it('prints help and version', async () => {
    const environment = passing();
    expect(await runCli(['--help'], environment)).toBe(0);
    expect(await runCli(['-v'], environment)).toBe(0);
    expect(environment.writeOut).toHaveBeenCalledWith('1.2.3\n');
  });

  it('explains invalid usage', async () => {
    const environment = passing();
    expect(await runCli([], environment)).toBe(2);
    expect(environment.writeError.mock.calls[0]?.[0]).toContain('URL is required');
  });

  it('passes when the score reaches the threshold', async () => {
    const environment = passing();
    expect(await runCli(['example.com', '--threshold', '85'], environment)).toBe(0);
    expect(environment.scan.mock.calls[0]?.[0]).toMatchObject({
      network: 'open',
      screenshots: false,
    });
    expect(environment.writeOut.mock.calls[0]?.[0]).toContain('85/100');
  });

  it('fails below the threshold', async () => {
    const environment = passing();
    expect(await runCli(['example.com', '--threshold', '86'], environment)).toBe(1);
    expect(environment.writeError.mock.calls[0]?.[0]).toContain('below the threshold 86');
  });

  it('writes files', async () => {
    const environment = passing();
    expect(await runCli(['example.com', '--format', 'json', '-o', 'r.json'], environment)).toBe(0);
    expect(environment.writeFile.mock.calls[0]?.[0]).toBe('r.json');
    expect(JSON.parse(environment.writeFile.mock.calls[0]?.[1] ?? '')).toMatchObject({
      version: 1,
    });
  });

  it('reports scan failures', async () => {
    const environment = createEnvironment(() => Promise.reject(new ScanError('timeout')));
    expect(await runCli(['example.com'], environment)).toBe(2);
    expect(environment.writeError).toHaveBeenCalledWith('Scan failed (timeout)\n');
  });

  it('keeps the underlying reason', async () => {
    const environment = createEnvironment(() =>
      Promise.reject(new Error('net::ERR_NAME_NOT_RESOLVED\nmore')),
    );
    await runCli(['example.com'], environment);
    expect(environment.writeError).toHaveBeenCalledWith(
      'Scan failed (unreachable): net::ERR_NAME_NOT_RESOLVED\n',
    );
  });

  it('explains a missing browser', async () => {
    const environment = createEnvironment(() =>
      Promise.reject(new Error("Executable doesn't exist at /x")),
    );
    await runCli(['example.com'], environment);
    expect(environment.writeError.mock.calls[0]?.[0]).toContain('install chromium');
  });
});

describe('formatting', () => {
  it('lists issues and clean pages', () => {
    const report = buildReport({
      issues: [buildIssue({ count: 9, criteria: ['1.1.1', '9.9.9'] })],
    });
    expect(formatText(report, 'tr')).toContain('[Kritik] Görselin alternatif metni yok (9)');
    expect(formatText(report, 'tr')).toContain('+8 öğe daha');
    expect(formatText(buildReport({ issues: [] }), 'en')).toContain('found no issues');
  });

  it('renders html', () => {
    expect(formatReport(buildReport(), 'html', 'en')).toContain('<!doctype html>');
    expect(formatReport(buildReport(), 'text', 'en')).toContain('Score');
  });
});
