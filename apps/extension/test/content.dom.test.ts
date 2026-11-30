import { describe, expect, it, vi } from 'vitest';

vi.mock('axe-core', () => ({
  default: {
    run: async () => ({
      testEngine: { version: '4' },
      passes: [1],
      incomplete: [],
      violations: [
        {
          id: 'image-alt',
          impact: undefined,
          tags: [],
          help: 'h',
          description: 'd',
          nodes: [{ html: '<img>', target: ['img', ['a', 'b']], any: [{ data: null }] }],
        },
      ],
    }),
  },
}));

describe('content script', () => {
  it('audits the document with the shared toolkit', async () => {
    document.documentElement.lang = 'tr';
    document.title = 'Sayfa';
    await import('../src/content');
    const result = await window.a11yLensContent?.audit();
    expect(result).toMatchObject({
      title: 'Sayfa',
      language: 'tr',
      axe: {
        engine: 'axe-core 4',
        violations: [{ impact: null, nodes: [{ target: ['img', ['a', 'b']] }] }],
      },
    });
  });
});
