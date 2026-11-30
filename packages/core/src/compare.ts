import type { Issue, Report } from './report';

export type IssueChange = Readonly<{
  issue: Issue;
  before: number;
  after: number;
}>;

export type Comparison = Readonly<{
  scoreDelta: number;
  fixed: readonly IssueChange[];
  introduced: readonly IssueChange[];
  improved: readonly IssueChange[];
  worsened: readonly IssueChange[];
  unchanged: readonly IssueChange[];
}>;

export const compareReports = (before: Report, after: Report): Comparison => {
  const earlier = new Map(before.issues.map((issue) => [issue.ruleId, issue]));
  const later = new Map(after.issues.map((issue) => [issue.ruleId, issue]));
  const ruleIds = [...new Set([...earlier.keys(), ...later.keys()])];

  const changes = ruleIds.flatMap((ruleId): IssueChange[] => {
    const issue = later.get(ruleId) ?? earlier.get(ruleId);
    if (!issue) return [];
    return [
      {
        issue,
        before: earlier.get(ruleId)?.count ?? 0,
        after: later.get(ruleId)?.count ?? 0,
      },
    ];
  });

  return {
    scoreDelta: after.score.value - before.score.value,
    fixed: changes.filter((change) => change.after === 0),
    introduced: changes.filter((change) => change.before === 0),
    improved: changes.filter((change) => change.after > 0 && change.after < change.before),
    worsened: changes.filter((change) => change.before > 0 && change.after > change.before),
    unchanged: changes.filter((change) => change.before === change.after),
  };
};
