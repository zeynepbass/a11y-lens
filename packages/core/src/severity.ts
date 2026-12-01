export const severities = ['critical', 'serious', 'moderate', 'minor'] as const;
export type Severity = (typeof severities)[number];

export const severityNames: Readonly<Record<Severity, string>> = {
  critical: 'Kritik',
  serious: 'Ciddi',
  moderate: 'Orta',
  minor: 'Düşük',
};

export const severityFromImpact = (impact: string | null | undefined): Severity =>
  severities.find((severity) => severity === impact) ?? 'moderate';

export const compareSeverity = (left: Severity, right: Severity): number =>
  severities.indexOf(left) - severities.indexOf(right);
