import { describe, expect, it } from 'vitest';
import { calculateScore, gradeOf, issuePenalty } from '../src';
import { buildIssue } from './builders';

describe('issuePenalty', () => {
  it('weights severity', () => {
    const penalties = (['critical', 'serious', 'moderate', 'minor'] as const).map((severity) =>
      issuePenalty(buildIssue({ severity })),
    );
    expect(penalties).toEqual([10, 6, 3, 1]);
  });

  it('grows logarithmically with repetition', () => {
    expect(issuePenalty(buildIssue({ count: 4 }))).toBe(20);
    expect(issuePenalty(buildIssue({ count: 16 }))).toBe(30);
  });

  it('halves best practices', () => {
    expect(issuePenalty(buildIssue({ bestPractice: true }))).toBe(5);
  });
});

describe('calculateScore', () => {
  it('gives a flawless page 100', () => {
    expect(calculateScore([])).toEqual({
      value: 100,
      penalty: 0,
      byPrinciple: { perceivable: 100, operable: 100, understandable: 100, robust: 100 },
    });
  });

  it('only lowers the principles that have issues', () => {
    const score = calculateScore([buildIssue({ principle: 'operable' })]);
    expect(score.value).toBe(85);
    expect(score.byPrinciple.operable).toBe(85);
    expect(score.byPrinciple.robust).toBe(100);
  });

  it('never goes below zero', () => {
    const issues = Array.from({ length: 60 }, () => buildIssue({ count: 500 }));
    expect(calculateScore(issues).value).toBe(0);
  });

  it('is monotonic', () => {
    const one = calculateScore([buildIssue()]).value;
    const two = calculateScore([buildIssue(), buildIssue({ ruleId: 'label' })]).value;
    expect(two).toBeLessThan(one);
  });
});

describe('gradeOf', () => {
  it.each([
    [100, 'excellent'],
    [95, 'excellent'],
    [94, 'good'],
    [80, 'good'],
    [79, 'fair'],
    [50, 'fair'],
    [49, 'poor'],
    [0, 'poor'],
  ] as const)('%d is %s', (value, grade) => {
    expect(gradeOf(value)).toBe(grade);
  });
});
