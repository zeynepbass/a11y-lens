import { principles, type Issue, type Principle, type Severity } from '@a11y-lens/core';

export type IssueFilters = Readonly<{
  severities: ReadonlySet<Severity>;
  principles: ReadonlySet<Principle>;
  includeBestPractices: boolean;
}>;

export const filterIssues = (issues: readonly Issue[], filters: IssueFilters): Issue[] =>
  issues.filter(
    (issue) =>
      filters.severities.has(issue.severity) &&
      filters.principles.has(issue.principle) &&
      (filters.includeBestPractices || !issue.bestPractice),
  );

export type PrincipleGroup = Readonly<{ principle: Principle; issues: readonly Issue[] }>;

export const groupByPrinciple = (issues: readonly Issue[]): PrincipleGroup[] =>
  principles
    .map((principle) => ({
      principle,
      issues: issues.filter((issue) => issue.principle === principle),
    }))
    .filter((group) => group.issues.length > 0);

export const countBy = <Key extends string>(
  issues: readonly Issue[],
  key: (issue: Issue) => Key,
  value: Key,
): number => issues.filter((issue) => key(issue) === value).length;
