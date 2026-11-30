import {
  colorDistance,
  contrastRatio,
  fromOklch,
  parseColor,
  toHex,
  toOklch,
  type Rgb,
} from './color';

export type ContrastLevel = 'AA' | 'AAA';

export type ColorSuggestion = Readonly<{
  color: string;
  ratio: number;
  distance: number;
}>;

export type ContrastFix = Readonly<{
  level: ContrastLevel;
  required: number;
  foreground: ColorSuggestion | undefined;
  background: ColorSuggestion | undefined;
}>;

export const isLargeText = (fontSizePx: number, fontWeight: number): boolean =>
  fontSizePx >= 24 || (fontSizePx >= 18.66 && fontWeight >= 700);

export const requiredRatio = (level: ContrastLevel, largeText: boolean): number => {
  if (level === 'AA') return largeText ? 3 : 4.5;
  return largeText ? 4.5 : 7;
};

export const roundRatio = (ratio: number): number => Math.floor(ratio * 100) / 100;

const searchSteps = 30;

const searchTowards = (color: Rgb, against: Rgb, target: number, limit: 0 | 1): Rgb | undefined => {
  const origin = toOklch(color);
  const at = (lightness: number): Rgb => fromOklch({ ...origin, lightness });
  const passes = (lightness: number): boolean => contrastRatio(at(lightness), against) >= target;
  if (!passes(limit)) return undefined;

  let failing = origin.lightness;
  let passing: number = limit;
  for (let step = 0; step < searchSteps; step += 1) {
    const middle = (failing + passing) / 2;
    if (passes(middle)) passing = middle;
    else failing = middle;
  }
  return at(passing);
};

export const suggestColor = (
  color: Rgb,
  against: Rgb,
  target: number,
): ColorSuggestion | undefined => {
  const describe = (candidate: Rgb): ColorSuggestion => ({
    color: toHex(candidate),
    ratio: roundRatio(contrastRatio(candidate, against)),
    distance: colorDistance(color, candidate),
  });
  if (contrastRatio(color, against) >= target) return describe(color);
  return ([0, 1] as const)
    .map((limit) => searchTowards(color, against, target, limit))
    .filter((candidate): candidate is Rgb => candidate !== undefined)
    .map(describe)
    .sort((left, right) => left.distance - right.distance)[0];
};

export const suggestContrastFixes = (
  foreground: string,
  background: string,
  largeText: boolean,
): ContrastFix[] => {
  const text = parseColor(foreground);
  const surface = parseColor(background);
  if (!text || !surface) return [];
  return (['AA', 'AAA'] as const).map((level) => {
    const required = requiredRatio(level, largeText);
    return {
      level,
      required,
      foreground: suggestColor(text, surface, required),
      background: suggestColor(surface, text, required),
    };
  });
};
