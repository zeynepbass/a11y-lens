import {
  severities,
  principles,
  type Principle,
  type ScanStep,
  type Severity,
} from '@a11y-lens/core';
import { create } from 'zustand';

export const reportTabs = [
  'issues',
  'keyboard',
  'headings',
  'contrast',
  'vision',
  'images',
] as const;

export type ReportTab = (typeof reportTabs)[number];

export const isReportTab = (value: string): value is ReportTab =>
  reportTabs.some((tab) => tab === value);

type ScanState = {
  step: ScanStep | undefined;
  setStep: (step: ScanStep | undefined) => void;
};

export const useScanStore = create<ScanState>()((set) => ({
  step: undefined,
  setStep: (step) => set({ step }),
}));

type ReportState = {
  tab: ReportTab;
  severities: ReadonlySet<Severity>;
  principles: ReadonlySet<Principle>;
  includeBestPractices: boolean;
  setTab: (tab: ReportTab) => void;
  toggleSeverity: (severity: Severity) => void;
  togglePrinciple: (principle: Principle) => void;
  setIncludeBestPractices: (include: boolean) => void;
  reset: () => void;
};

const toggled = <Value>(values: ReadonlySet<Value>, value: Value): ReadonlySet<Value> => {
  const next = new Set(values);
  if (!next.delete(value)) next.add(value);
  return next;
};

const initialReportState = {
  tab: 'issues',
  severities: new Set(severities),
  principles: new Set(principles),
  includeBestPractices: true,
} as const;

export const useReportStore = create<ReportState>()((set) => ({
  ...initialReportState,
  setTab: (tab) => set({ tab }),
  toggleSeverity: (severity) =>
    set((state) => ({ severities: toggled(state.severities, severity) })),
  togglePrinciple: (principle) =>
    set((state) => ({ principles: toggled(state.principles, principle) })),
  setIncludeBestPractices: (includeBestPractices) => set({ includeBestPractices }),
  reset: () => set(initialReportState),
}));
