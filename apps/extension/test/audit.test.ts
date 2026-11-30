import { fromShareHash, reportSchema, toShareHash } from '@a11y-lens/core';
import { describe, expect, it } from 'vitest';
import { rawAuditSchema, toReport } from '../src/shared/audit';
import { defaultWebUrl, normalizeWebUrl } from '../src/shared/web-url';
import { detectLocale, texts } from '../src/panel/texts';

const box = { x: 0, y: 0, width: 10, height: 10 };

const raw = rawAuditSchema.parse({
  url: 'https://example.com/',
  title: 'Örnek',
  language: 'tr',
  durationMs: 12,
  axe: {
    engine: 'axe-core 4',
    passCount: 3,
    reviewCount: 1,
    violations: [
      {
        id: 'image-alt',
        impact: 'critical',
        tags: ['wcag111'],
        help: 'h',
        description: 'd',
        nodes: [{ html: '<img>', target: ['img'] }],
      },
    ],
  },
  headings: [{ level: 1, text: 'Başlık', selector: 'h1' }],
  images: [
    { selector: '#a', html: '<img>', source: 'a.jpg', alt: 'IMG_123.jpg', box },
    { selector: '#b', html: '<img>', source: 'b.jpg', alt: 'image', box },
    { selector: '#c', html: '<img>', source: 'c.jpg', alt: 'photo of a cup', box },
    { selector: '#d', html: '<img>', source: 'd.jpg', alt: 'Bir fincan kahve', box },
  ],
  mouseOnly: [{ selector: '#e', html: '<div onclick="x()">', box }],
});

describe('toReport', () => {
  const report = toReport(raw, 'id-1', '2026-12-01T00:00:00.000Z');

  it('combines axe results with own checks', () => {
    expect(reportSchema.safeParse(report).success).toBe(true);
    expect(report.source).toBe('extension');
    expect(report.issues.map((issue) => issue.ruleId).sort()).toEqual([
      'image-alt',
      'lens-alt-filename',
      'lens-alt-placeholder',
      'lens-alt-redundant',
      'lens-mouse-only',
    ]);
    expect(report.images.map((image) => image.verdict)).toEqual([
      'filename',
      'placeholder',
      'redundant',
      'ok',
    ]);
  });

  it('can be opened in the web app', () => {
    expect(fromShareHash(toShareHash(report))?.score.value).toBe(report.score.value);
  });
});

describe('normalizeWebUrl', () => {
  it.each([
    ['https://example.com/', 'https://example.com'],
    ['http://localhost:3000', 'http://localhost:3000'],
    ['https://example.com/app//?x=1#y', 'https://example.com/app'],
    ['javascript:alert(1)', undefined],
    ['nonsense', undefined],
  ])('%s', (input, expected) => {
    expect(normalizeWebUrl(input)).toBe(expected);
  });

  it('has a local default', () => {
    expect(normalizeWebUrl(defaultWebUrl)).toBe(defaultWebUrl);
  });
});

describe('texts', () => {
  it('follows the browser language', () => {
    expect(detectLocale('tr-TR')).toBe('tr');
    expect(detectLocale('de')).toBe('en');
    expect(Object.keys(texts.tr)).toEqual(Object.keys(texts.en));
  });
});
