import {
  isLargeText,
  suggestContrastFixes,
  type ContrastData,
  type ContrastFix,
  type Report,
} from '@a11y-lens/core';

export type ContrastGroup = Readonly<{
  key: string;
  contrast: ContrastData;
  large: boolean;
  count: number;
  fixes: readonly ContrastFix[];
}>;

export const groupContrast = (report: Report): ContrastGroup[] => {
  const groups = new Map<string, ContrastGroup>();
  const nodes = report.issues.flatMap((issue) => issue.nodes);
  for (const { contrast } of nodes) {
    if (!contrast) continue;
    const large = isLargeText(contrast.fontSize, contrast.fontWeight);
    const key = `${contrast.foreground}-${contrast.background}-${large}`;
    const existing = groups.get(key);
    groups.set(
      key,
      existing
        ? { ...existing, count: existing.count + 1 }
        : {
            key,
            contrast,
            large,
            count: 1,
            fixes: suggestContrastFixes(contrast.foreground, contrast.background, large),
          },
    );
  }
  return [...groups.values()].sort((left, right) => left.contrast.ratio - right.contrast.ratio);
};
