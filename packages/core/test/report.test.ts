import { describe, expect, it } from 'vitest';
import {
  collectIssues,
  compareReports,
  decodeSharedReport,
  encodeSharedReport,
  escapeHtml,
  fromShareHash,
  renderHtmlReport,
  reportSchema,
  scanEventSchema,
  scanRequestSchema,
  selectorFromTarget,
  shareHashPrefix,
  toShareHash,
  type AxeViolation,
} from '../src';
import { buildIssue, buildReport } from './builders';

const violation: AxeViolation = {
  id: 'color-contrast',
  impact: 'serious',
  tags: ['wcag2aa', 'wcag143'],
  help: 'help',
  description: 'description',
  nodes: [
    {
      html: '<p>x</p>',
      target: ['#frame', ['my-app', 'p']],
      any: [
        { data: null },
        {
          data: {
            fgColor: '#999999',
            bgColor: '#ffffff',
            contrastRatio: 2.84,
            expectedContrastRatio: '4.5:1',
            fontSize: '12.0pt (16px)',
            fontWeight: 'bold',
          },
        },
      ],
    },
  ],
};

describe('collectIssues', () => {
  it('turns axe violations into catalogued issues', () => {
    const [issue] = collectIssues([violation], []);
    expect(issue).toMatchObject({ principle: 'perceivable', criteria: ['1.4.3'], count: 1 });
    expect(issue?.nodes[0]).toMatchObject({
      selector: '#frame >>> my-app >>> p',
      fix: '<p style="color: #767676">x</p>',
      contrast: { ratio: 2.84, required: 4.5, fontSize: 16, fontWeight: 700 },
    });
  });

  it('merges own findings, drops empty ones and sorts by severity', () => {
    const issues = collectIssues(
      [violation],
      [
        {
          ruleId: 'lens-focus-trap',
          severity: 'critical',
          nodes: [{ selector: 'input', html: '<input>' }],
        },
        { ruleId: 'lens-mouse-only', severity: 'critical', nodes: [] },
      ],
    );
    expect(issues.map((issue) => issue.ruleId)).toEqual(['lens-focus-trap', 'color-contrast']);
  });

  it('puts best practices after WCAG failures of the same severity', () => {
    const issues = collectIssues(
      [
        { ...violation, id: 'region', impact: 'serious' },
        { ...violation, impact: 'serious' },
      ],
      [],
    );
    expect(issues.map((issue) => issue.ruleId)).toEqual(['color-contrast', 'region']);
  });

  it('clips long markup and tolerates odd contrast data', () => {
    const [issue] = collectIssues(
      [
        {
          ...violation,
          nodes: [
            {
              html: `<p>${'x'.repeat(900)}</p>`,
              target: ['p'],
              any: [
                {
                  data: {
                    fgColor: '#999',
                    bgColor: '#fff',
                    contrastRatio: 2,
                    expectedContrastRatio: '4.5:1',
                    fontSize: 'unknown',
                    fontWeight: 'bolder',
                  },
                },
              ],
            },
          ],
        },
      ],
      [],
    );
    expect(issue?.nodes[0]?.html.length).toBe(601);
    expect(issue?.nodes[0]?.contrast).toMatchObject({ fontSize: 16, fontWeight: 400 });
  });

  it('joins nested targets', () => {
    expect(selectorFromTarget(['a', 'b'])).toBe('a >>> b');
  });
});

describe('sharing', () => {
  const report = buildReport({
    issues: [
      buildIssue(),
      buildIssue({
        ruleId: 'color-contrast',
        severity: 'serious',
        category: 'contrast',
        count: 4,
        nodes: [
          {
            selector: 'p',
            html: `<p>${'y'.repeat(400)}</p>`,
            contrast: {
              foreground: '#999999',
              background: '#ffffff',
              ratio: 2.84,
              required: 4.5,
              fontSize: 16,
              fontWeight: 400,
            },
          },
        ],
      }),
      buildIssue({ ruleId: 'future-rule', title: { tr: 'Yeni', en: 'New' } }),
    ],
  });

  it('survives a round trip', () => {
    const restored = fromShareHash(toShareHash(report));
    expect(restored).toMatchObject({ url: report.url, title: 'Örnek', partial: true });
    expect(restored?.issues.map((issue) => issue.ruleId)).toEqual([
      'image-alt',
      'color-contrast',
      'future-rule',
    ]);
    expect(restored?.issues[1]?.nodes[0]?.contrast?.foreground).toBe('#999999');
    expect(restored?.issues[2]?.title.en).toBe('New');
    expect(restored?.headings).toEqual([{ level: 1, text: 'Merhaba', selector: '' }]);
    expect(reportSchema.safeParse(restored).success).toBe(true);
  });

  it('keeps the link short', () => {
    expect(encodeSharedReport(report).length).toBeLessThan(2000);
  });

  it.each(['', 'not-valid', 'x'.repeat(60_001), 'N4IgDg9gTg'])('rejects %#', (input) => {
    expect(decodeSharedReport(input)).toBeUndefined();
  });

  it('requires the prefix', () => {
    expect(fromShareHash('#other')).toBeUndefined();
    expect(shareHashPrefix).toBe('#r=');
  });
});

describe('compareReports', () => {
  it('separates fixed, new, improved and worsened issues', () => {
    const before = buildReport({
      issues: [
        buildIssue({ ruleId: 'label', count: 2 }),
        buildIssue({ ruleId: 'image-alt', count: 5 }),
        buildIssue({ ruleId: 'link-name', count: 1 }),
        buildIssue({ ruleId: 'region', count: 1 }),
      ],
    });
    const after = buildReport({
      issues: [
        buildIssue({ ruleId: 'image-alt', count: 2 }),
        buildIssue({ ruleId: 'link-name', count: 3 }),
        buildIssue({ ruleId: 'region', count: 1 }),
        buildIssue({ ruleId: 'button-name', count: 1 }),
      ],
    });
    const result = compareReports(before, after);
    const ids = (changes: typeof result.fixed): string[] =>
      changes.map((change) => change.issue.ruleId);
    expect(ids(result.fixed)).toEqual(['label']);
    expect(ids(result.introduced)).toEqual(['button-name']);
    expect(ids(result.improved)).toEqual(['image-alt']);
    expect(ids(result.worsened)).toEqual(['link-name']);
    expect(ids(result.unchanged)).toEqual(['region']);
    expect(result.scoreDelta).toBe(after.score.value - before.score.value);
  });
});

describe('renderHtmlReport', () => {
  it('escapes everything that came from the page', () => {
    const html = renderHtmlReport(
      buildReport({
        title: '<script>alert(1)</script>',
        issues: [
          buildIssue({
            nodes: [
              {
                selector: 'img',
                html: '<img onerror="x">',
                snapshot: 'data:image/jpeg;base64,AA==',
              },
            ],
          }),
          buildIssue({ ruleId: 'region', bestPractice: true, criteria: ['9.9.9'] }),
        ],
      }),
      'tr',
    );
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;img onerror=&quot;x&quot;&gt;');
    expect(html).toContain('data:image/jpeg;base64,AA==');
    expect(html).toContain('lang="tr"');
    expect(html).toContain('İyi uygulama');
  });

  it('drops snapshots that are not images', () => {
    const html = renderHtmlReport(
      buildReport({
        issues: [buildIssue({ nodes: [{ selector: 'a', html: '<a>', snapshot: 'javascript:1' }] })],
      }),
      'en',
    );
    expect(html).not.toContain('javascript:1');
  });

  it('celebrates clean pages', () => {
    expect(renderHtmlReport(buildReport({ issues: [], title: '' }), 'en')).toContain(
      'Automated checks found no issues.',
    );
  });

  it('escapes quotes', () => {
    expect(escapeHtml(`&<>"'`)).toBe('&amp;&lt;&gt;&quot;&#39;');
  });
});

describe('scan protocol', () => {
  it('accepts urls and fixtures but not both', () => {
    expect(scanRequestSchema.safeParse({ url: 'https://example.com' }).success).toBe(true);
    expect(scanRequestSchema.safeParse({ fixture: 'shop' }).success).toBe(true);
    expect(scanRequestSchema.safeParse({ fixture: '../etc' }).success).toBe(false);
    expect(scanRequestSchema.safeParse({ url: 'a', fixture: 'shop' }).success).toBe(false);
  });

  it('validates streamed events', () => {
    expect(scanEventSchema.safeParse({ type: 'progress', step: 'rules' }).success).toBe(true);
    expect(scanEventSchema.safeParse({ type: 'result', report: buildReport() }).success).toBe(true);
    expect(scanEventSchema.safeParse({ type: 'error', code: 'boom' }).success).toBe(false);
  });
});
