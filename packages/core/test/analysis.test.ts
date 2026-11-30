import { describe, expect, it } from 'vitest';
import {
  altRuleFor,
  buildHeadingOutline,
  classifyAlt,
  createRateLimiter,
  detectFocusTrap,
  findFocusJumps,
  suggestMarkupFix,
  toFilterMatrix,
  visionMatrices,
  visionTypes,
  type TabStop,
} from '../src';

describe('classifyAlt', () => {
  it.each([
    [null, 'missing'],
    ['', 'empty'],
    ['   ', 'empty'],
    ['IMG_123.jpg', 'filename'],
    ['kahve-fincani.webp', 'filename'],
    ['DSC_0042', 'filename'],
    ['image', 'placeholder'],
    ['IMAGE', 'placeholder'],
    ['Resim 3', 'placeholder'],
    ['GÖRSEL', 'placeholder'],
    ['alt_text', 'placeholder'],
    ['image of a cat', 'redundant'],
    ['Gün batımı fotoğrafı', 'redundant'],
    ['x '.repeat(90), 'too-long'],
    ['Ahşap masada filtre kahve', 'ok'],
  ])('%s is %s', (alt, verdict) => {
    expect(classifyAlt(alt)).toBe(verdict);
  });

  it('maps verdicts to rules', () => {
    expect(altRuleFor('filename')).toBe('lens-alt-filename');
    expect(altRuleFor('placeholder')).toBe('lens-alt-placeholder');
    expect(altRuleFor('redundant')).toBe('lens-alt-redundant');
    expect(altRuleFor('missing')).toBeUndefined();
  });
});

describe('buildHeadingOutline', () => {
  const heading = (level: number, text = `h${level}`) => ({ level, text, selector: `h${level}` });

  it('nests headings by level', () => {
    const outline = buildHeadingOutline([heading(1), heading(2), heading(3), heading(2)]);
    expect(outline.roots).toHaveLength(1);
    expect(outline.roots[0]?.children.map((child) => child.children.length)).toEqual([1, 0]);
    expect(outline).toMatchObject({ total: 4, missingH1: false, problemCount: 0 });
  });

  it('flags skipped levels, empty text and repeated h1', () => {
    const outline = buildHeadingOutline([heading(1), heading(4), heading(2, '  '), heading(1)]);
    expect(outline.roots[0]?.children[0]).toMatchObject({
      problems: ['skipped'],
      expectedLevel: 2,
    });
    expect(outline.roots[0]?.children[1]?.problems).toEqual(['empty']);
    expect(outline.roots[1]?.problems).toEqual(['duplicate-h1']);
    expect(outline.problemCount).toBe(3);
  });

  it('flags pages that do not start with h1', () => {
    const outline = buildHeadingOutline([heading(3)]);
    expect(outline.missingH1).toBe(true);
    expect(outline.roots[0]?.problems).toEqual(['skipped']);
  });

  it('handles pages without headings', () => {
    expect(buildHeadingOutline([])).toEqual({
      roots: [],
      total: 0,
      missingH1: true,
      problemCount: 0,
    });
  });
});

describe('detectFocusTrap', () => {
  it('finds a cycle that never leaves', () => {
    const selectors = ['a', 'b', 'c', 'd', 'c', 'd', 'c', 'd'];
    expect(detectFocusTrap({ selectors, reachedEnd: false, expectedCount: 9 })).toEqual(['c', 'd']);
  });

  it('finds an element that swallows Tab', () => {
    expect(
      detectFocusTrap({ selectors: ['a', 'x', 'x', 'x'], reachedEnd: false, expectedCount: 5 }),
    ).toEqual(['x']);
  });

  it('accepts pages whose focus wraps around', () => {
    const selectors = ['a', 'b', 'a', 'b', 'a', 'b'];
    expect(detectFocusTrap({ selectors, reachedEnd: false, expectedCount: 2 })).toEqual([]);
    expect(detectFocusTrap({ selectors, reachedEnd: true, expectedCount: 9 })).toEqual([]);
  });

  it('does not guess without a cycle', () => {
    expect(
      detectFocusTrap({ selectors: ['a', 'b', 'c'], reachedEnd: false, expectedCount: 9 }),
    ).toEqual([]);
  });
});

describe('findFocusJumps', () => {
  const stop = (index: number, x: number, y: number, fixed = false): TabStop => ({
    index,
    selector: `s${index}`,
    role: 'link',
    name: '',
    box: { x, y, width: 80, height: 20 },
    fixed,
    focusVisible: true,
    positiveTabindex: false,
  });

  it('accepts reading order and new columns', () => {
    expect(
      findFocusJumps([stop(1, 0, 0), stop(2, 100, 0), stop(3, 0, 60), stop(4, 400, 0)]),
    ).toEqual([]);
  });

  it('flags focus that climbs back', () => {
    expect(findFocusJumps([stop(1, 0, 400), stop(2, 0, 10)])).toEqual([{ from: 1, to: 2 }]);
  });

  it('ignores fixed elements', () => {
    expect(findFocusJumps([stop(1, 0, 400), stop(2, 0, 10, true)])).toEqual([]);
  });
});

describe('suggestMarkupFix', () => {
  it.each([
    ['image-alt', '<img src="a.jpg">', '<img src="a.jpg" alt="…">'],
    ['image-alt', '<img src="a.jpg"/>', '<img src="a.jpg" alt="…"/>'],
    ['lens-alt-filename', '<img alt="IMG_1.jpg" src="a.jpg">', '<img src="a.jpg" alt="…">'],
    ['tabindex', '<a href="#" tabindex="5">x</a>', '<a href="#" tabindex="0">x</a>'],
    ['html-has-lang', '<html>', '<html lang="tr">'],
    [
      'label',
      '<input type="text">',
      '<label for="alan">Etiket</label>\n<input type="text" id="alan">',
    ],
    [
      'lens-mouse-only',
      '<div onclick="x()">Al</div>',
      '<button onclick="x()" type="button">Al</button>',
    ],
  ])('%s', (ruleId, html, expected) => {
    expect(suggestMarkupFix(ruleId, html)).toBe(expected);
  });

  it('uses the contrast algorithm', () => {
    const contrast = {
      foreground: '#999999',
      background: '#ffffff',
      ratio: 2.84,
      required: 4.5,
      fontSize: 16,
      fontWeight: 400,
    };
    expect(suggestMarkupFix('color-contrast', '<p>x</p>', contrast)).toBe(
      '<p style="color: #767676">x</p>',
    );
    expect(
      suggestMarkupFix('color-contrast', '<p>x</p>', { ...contrast, foreground: 'none' }),
    ).toBeUndefined();
  });

  it('stays silent when it has no recipe', () => {
    expect(suggestMarkupFix('region', '<p>x</p>')).toBeUndefined();
    expect(suggestMarkupFix('image-alt', 'plain')).toBeUndefined();
  });
});

describe('color blindness matrices', () => {
  it.each(visionTypes)('%s preserves white', (type) => {
    const matrix = visionMatrices[type];
    for (const row of [0, 3, 6]) {
      const sum = matrix.slice(row, row + 3).reduce((total, value) => total + value, 0);
      expect(sum).toBeCloseTo(1, 3);
    }
    expect(toFilterMatrix(type).split(' ')).toHaveLength(20);
  });
});

describe('createRateLimiter', () => {
  it('limits within a sliding window', () => {
    const limiter = createRateLimiter({ limit: 2, windowMs: 1000 });
    expect(limiter.consume('a', 0).allowed).toBe(true);
    expect(limiter.consume('a', 100).allowed).toBe(true);
    expect(limiter.consume('a', 200)).toEqual({ allowed: false, retryAfterSeconds: 1 });
    expect(limiter.consume('b', 200).allowed).toBe(true);
    expect(limiter.consume('a', 1001).allowed).toBe(true);
  });

  it('bounds its memory', () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 1000, maxKeys: 2 });
    limiter.consume('a', 0);
    limiter.consume('b', 1);
    limiter.consume('c', 2);
    expect(limiter.consume('a', 3).allowed).toBe(true);
    expect(limiter.consume('d', 5000).allowed).toBe(true);
  });
});
