import { readFileSync } from 'node:fs';
import { contrastRatio, parseColor } from '@a11y-lens/core';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');

const readTheme = (selector: string): Map<string, string> => {
  const start = css.indexOf(`${selector} {`);
  const block = css.slice(start, css.indexOf('}', start));
  return new Map(
    [...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((match) => [match[1] ?? '', match[2] ?? '']),
  );
};

const ratio = (theme: Map<string, string>, text: string, surface: string): number => {
  const foreground = parseColor(theme.get(text) ?? '');
  const background = parseColor(theme.get(surface) ?? '');
  return foreground && background ? contrastRatio(foreground, background) : 0;
};

const enhancedPairs = [
  ['ink', 'paper'],
  ['ink', 'surface'],
  ['ink', 'sunken'],
  ['ink-muted', 'paper'],
  ['ink-muted', 'sunken'],
  ['accent-text', 'paper'],
  ['accent-text', 'surface'],
  ['critical', 'critical-surface'],
  ['serious', 'serious-surface'],
  ['moderate', 'moderate-surface'],
  ['minor', 'minor-surface'],
  ['critical', 'surface'],
  ['success', 'surface'],
] as const;

describe.each([':root', "[data-theme='dark']"])('%s', (selector) => {
  const theme = readTheme(selector);

  it.each(enhancedPairs)('%s on %s meets AAA', (text, surface) => {
    expect(ratio(theme, text, surface)).toBeGreaterThanOrEqual(7);
  });

  it('keeps button labels above AA', () => {
    expect(ratio(theme, 'on-accent', 'accent')).toBeGreaterThanOrEqual(4.5);
  });

  it.each(['accent', 'focus', 'line-strong'])('%s is visible as a non-text element', (token) => {
    expect(ratio(theme, token, 'paper')).toBeGreaterThanOrEqual(3);
    expect(ratio(theme, token, 'surface')).toBeGreaterThanOrEqual(3);
  });
});
