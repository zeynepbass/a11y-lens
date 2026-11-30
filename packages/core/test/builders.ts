import { calculateScore, type Issue, type Report } from '../src';

export const buildIssue = (overrides: Partial<Issue> = {}): Issue => ({
  ruleId: 'image-alt',
  severity: 'critical',
  principle: 'perceivable',
  category: 'text-alternatives',
  criteria: ['1.1.1'],
  bestPractice: false,
  groups: ['blind', 'cognitive'],
  title: { tr: 'Görselin alternatif metni yok', en: 'Image has no alternative text' },
  explanation: { tr: 'Açıklama', en: 'Explanation' },
  example: '<img alt="x">',
  count: 1,
  nodes: [{ selector: 'img', html: '<img src="a.jpg">', fix: '<img src="a.jpg" alt="…">' }],
  ...overrides,
});

export const buildReport = (overrides: Partial<Report> = {}): Report => {
  const issues = overrides.issues ?? [buildIssue()];
  return {
    version: 1,
    id: 'report-1',
    source: 'web',
    url: 'https://example.com/',
    title: 'Örnek',
    language: 'tr',
    scannedAt: '2026-12-01T10:00:00.000Z',
    durationMs: 1200,
    engine: 'axe-core 4.14.1',
    score: calculateScore(issues),
    issues,
    passCount: 20,
    reviewCount: 2,
    headings: [{ level: 1, text: 'Merhaba', selector: 'h1' }],
    keyboard: { stops: [], expectedCount: 0, reachedEnd: true, trap: [], jumps: [] },
    images: [],
    partial: false,
    ...overrides,
  };
};
