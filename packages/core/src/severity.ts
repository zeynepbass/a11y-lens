import type { LocalizedText } from './localized';

export const severities = ['critical', 'serious', 'moderate', 'minor'] as const;
export type Severity = (typeof severities)[number];

export const severityNames: Readonly<Record<Severity, LocalizedText>> = {
  critical: { tr: 'Kritik', en: 'Critical' },
  serious: { tr: 'Ciddi', en: 'Serious' },
  moderate: { tr: 'Orta', en: 'Moderate' },
  minor: { tr: 'Düşük', en: 'Minor' },
};

export const severityFromImpact = (impact: string | null | undefined): Severity =>
  severities.find((severity) => severity === impact) ?? 'moderate';

export const compareSeverity = (left: Severity, right: Severity): number =>
  severities.indexOf(left) - severities.indexOf(right);
