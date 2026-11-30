import type { Issue, Score } from './report';
import type { Severity } from './severity';
import { principles, type Principle } from './wcag';

export const severityWeights: Readonly<Record<Severity, number>> = {
  critical: 10,
  serious: 6,
  moderate: 3,
  minor: 1,
};

export const bestPracticeFactor = 0.5;
export const decayConstant = 60;

export type ScorableIssue = Pick<Issue, 'severity' | 'bestPractice' | 'count' | 'principle'>;

export const issuePenalty = (issue: ScorableIssue): number => {
  const repetition = 1 + Math.log2(Math.max(1, issue.count)) / 2;
  const factor = issue.bestPractice ? bestPracticeFactor : 1;
  return severityWeights[issue.severity] * factor * repetition;
};

const toScore = (penalty: number): number => Math.round(100 * Math.exp(-penalty / decayConstant));

const totalPenalty = (issues: readonly ScorableIssue[]): number =>
  issues.reduce((total, issue) => total + issuePenalty(issue), 0);

export const calculateScore = (issues: readonly ScorableIssue[]): Score => {
  const penalty = totalPenalty(issues);
  const scoreFor = (principle: Principle): number =>
    toScore(totalPenalty(issues.filter((issue) => issue.principle === principle)));
  return {
    value: toScore(penalty),
    penalty: Math.round(penalty * 100) / 100,
    byPrinciple: Object.fromEntries(
      principles.map((principle) => [principle, scoreFor(principle)]),
    ) as Record<Principle, number>,
  };
};

export type Grade = 'excellent' | 'good' | 'fair' | 'poor';

export const gradeOf = (score: number): Grade => {
  if (score >= 95) return 'excellent';
  if (score >= 80) return 'good';
  if (score >= 50) return 'fair';
  return 'poor';
};
