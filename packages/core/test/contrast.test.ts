import { describe, expect, it } from 'vitest';
import {
  colorDistance,
  contrastRatio,
  fromOklch,
  isLargeText,
  parseColor,
  requiredRatio,
  roundRatio,
  suggestColor,
  suggestContrastFixes,
  toHex,
  toOklch,
  type Rgb,
} from '../src';

const color = (value: string): Rgb => {
  const parsed = parseColor(value);
  if (!parsed) throw new Error(value);
  return parsed;
};

describe('parseColor', () => {
  it.each([
    ['#fff', { red: 255, green: 255, blue: 255 }],
    ['#1F4FD8', { red: 31, green: 79, blue: 216 }],
    ['#1f4fd880', { red: 31, green: 79, blue: 216 }],
    ['#f00f', { red: 255, green: 0, blue: 0 }],
    ['rgb(1, 2, 3)', { red: 1, green: 2, blue: 3 }],
    ['rgba(255 128 0 / 0.5)', { red: 255, green: 128, blue: 0 }],
  ])('reads %s', (input, expected) => {
    expect(parseColor(input)).toEqual(expected);
  });

  it.each(['', 'red', '#12', '#12345', 'hsl(0, 0%, 0%)'])('rejects %s', (input) => {
    expect(parseColor(input)).toBeUndefined();
  });
});

describe('contrastRatio', () => {
  it('matches the WCAG reference values', () => {
    expect(contrastRatio(color('#000'), color('#fff'))).toBeCloseTo(21, 5);
    expect(contrastRatio(color('#777'), color('#fff'))).toBeCloseTo(4.48, 2);
    expect(contrastRatio(color('#fff'), color('#fff'))).toBe(1);
  });

  it('never rounds a failing ratio up', () => {
    expect(roundRatio(4.499)).toBe(4.49);
  });
});

describe('OKLCH conversion', () => {
  it.each(['#1f4fd8', '#ff0000', '#00ff88', '#888888', '#000000', '#ffffff'])(
    'round-trips %s',
    (hex) => {
      expect(toHex(fromOklch(toOklch(color(hex))))).toBe(hex);
    },
  );

  it('reduces chroma instead of clipping out-of-gamut colors', () => {
    const vivid = fromOklch({ lightness: 0.95, chroma: 0.4, hue: 264 });
    expect(toOklch(vivid).hue).toBeGreaterThan(250);
    expect(toOklch(vivid).hue).toBeLessThan(290);
  });

  it('measures zero distance between identical colors', () => {
    expect(colorDistance(color('#abc'), color('#abc'))).toBe(0);
  });
});

describe('thresholds', () => {
  it('recognizes large text', () => {
    expect(isLargeText(24, 400)).toBe(true);
    expect(isLargeText(18.66, 700)).toBe(true);
    expect(isLargeText(18.66, 400)).toBe(false);
  });

  it('returns the required ratio per level', () => {
    expect(requiredRatio('AA', false)).toBe(4.5);
    expect(requiredRatio('AA', true)).toBe(3);
    expect(requiredRatio('AAA', false)).toBe(7);
    expect(requiredRatio('AAA', true)).toBe(4.5);
  });
});

describe('suggestColor', () => {
  const pairs = [
    ['#999999', '#ffffff'],
    ['#ff7a00', '#fff4e5'],
    ['#5b8def', '#eaf1ff'],
    ['#3a3a3a', '#111111'],
    ['#2e8b57', '#333333'],
    ['#ffff00', '#ffffff'],
    ['#c0392b', '#2c3e50'],
  ] as const;

  it.each(
    pairs.flatMap(([text, surface]) => [3, 4.5].map((target) => [text, surface, target] as const)),
  )('%s on %s reaches %d with the same hue', (text, surface, target) => {
    const suggestion = suggestColor(color(text), color(surface), target);
    expect(suggestion).toBeDefined();
    if (!suggestion) return;
    expect(contrastRatio(color(suggestion.color), color(surface))).toBeGreaterThanOrEqual(target);
    const before = toOklch(color(text));
    const after = toOklch(color(suggestion.color));
    if (before.chroma > 0.02 && after.chroma > 0.03) {
      const difference = Math.abs(before.hue - after.hue);
      expect(Math.min(difference, 360 - difference)).toBeLessThan(12);
    }
  });

  it('stays close to the threshold instead of jumping to black', () => {
    const suggestion = suggestColor(color('#999999'), color('#ffffff'), 4.5);
    expect(suggestion?.color).toBe('#767676');
  });

  it('keeps a color that already passes', () => {
    expect(suggestColor(color('#000'), color('#fff'), 7)).toMatchObject({
      color: '#000000',
      ratio: 21,
      distance: 0,
    });
  });

  it('returns nothing when no lightness can reach the target', () => {
    expect(suggestColor(color('#808080'), color('#777777'), 7)).toBeUndefined();
  });
});

describe('suggestContrastFixes', () => {
  it('offers AA and AAA fixes for both text and background', () => {
    const [aa, aaa] = suggestContrastFixes('#999', '#fff', false);
    expect(aa?.required).toBe(4.5);
    expect(aaa?.required).toBe(7);
    expect(aa?.foreground?.ratio).toBeGreaterThanOrEqual(4.5);
    expect(aaa?.foreground?.ratio).toBeGreaterThanOrEqual(7);
    expect(aa?.background?.ratio).toBeGreaterThanOrEqual(4.5);
    expect(aaa?.background?.ratio).toBeGreaterThanOrEqual(7);
  });

  it('ignores colors it cannot read', () => {
    expect(suggestContrastFixes('currentColor', '#fff', false)).toEqual([]);
  });
});
