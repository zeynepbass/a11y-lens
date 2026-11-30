import axe from 'axe-core';
import { describe, expect, it } from 'vitest';
import {
  affectedGroupNames,
  affectedGroups,
  axeTags,
  categories,
  categoryNames,
  compareSeverity,
  criteria,
  criteriaFromTags,
  criterionFromTag,
  exampleFor,
  findCriterion,
  findRule,
  isLocale,
  principleOf,
  resolveRule,
  ruleCatalog,
  severityFromImpact,
} from '../src';

const activeRules = axe
  .getRules([...axeTags])
  .filter((rule) => !rule.tags.includes('experimental') && !rule.tags.includes('deprecated'));

describe('criteria', () => {
  it('lists every WCAG 2.2 A and AA success criterion', () => {
    expect(criteria.filter((criterion) => criterion.level !== 'AAA')).toHaveLength(55);
    expect(new Set(criteria.map((criterion) => criterion.number)).size).toBe(criteria.length);
  });

  it('omits the removed parsing criterion', () => {
    expect(findCriterion('4.1.1')).toBeUndefined();
  });

  it('derives the principle from the number', () => {
    expect(findCriterion('1.4.3')?.principle).toBe('perceivable');
    expect(findCriterion('2.4.11')?.principle).toBe('operable');
    expect(findCriterion('3.3.8')?.principle).toBe('understandable');
    expect(findCriterion('4.1.2')?.principle).toBe('robust');
  });

  it('reads axe tags', () => {
    expect(criterionFromTag('wcag143')).toBe('1.4.3');
    expect(criterionFromTag('wcag1412')).toBe('1.4.12');
    expect(criterionFromTag('wcag2aa')).toBeUndefined();
    expect(criteriaFromTags(['wcag2a', 'wcag111', 'wcag411', 'cat.color'])).toEqual(['1.1.1']);
  });

  it('falls back to robust for unknown criteria', () => {
    expect(principleOf(['9.9.9'])).toBe('robust');
  });
});

describe('rule catalog', () => {
  it.each(activeRules.map((rule) => rule.ruleId))('describes axe rule %s', (ruleId) => {
    expect(findRule(ruleId)).toBeDefined();
  });

  it.each(activeRules.map((rule) => [rule.ruleId, rule.tags] as const))(
    'agrees with axe about the criteria of %s',
    (ruleId, tags) => {
      const expected = criteriaFromTags(tags);
      const rule = findRule(ruleId);
      expect(rule?.criteria).toEqual(expect.arrayContaining(expected));
      expect(rule?.bestPractice).toBe(expected.length === 0);
    },
  );

  it.each(ruleCatalog.map((rule) => [rule.id, rule] as const))(
    '%s is complete in both languages',
    (_id, rule) => {
      expect(rule.title.tr.length).toBeGreaterThan(5);
      expect(rule.title.en.length).toBeGreaterThan(5);
      expect(rule.explanation.tr.length).toBeGreaterThan(10);
      expect(rule.explanation.en.length).toBeGreaterThan(10);
      expect(rule.groups.length).toBeGreaterThan(0);
      expect(rule.example).not.toBe('');
      for (const number of rule.criteria) expect(findCriterion(number)).toBeDefined();
    },
  );

  it('has unique identifiers', () => {
    expect(new Set(ruleCatalog.map((rule) => rule.id)).size).toBe(ruleCatalog.length);
  });

  it('builds a definition for unknown rules', () => {
    const rule = resolveRule('future-rule', {
      help: 'Help',
      description: 'Description',
      tags: ['wcag258'],
    });
    expect(rule).toMatchObject({ criteria: ['2.5.8'], bestPractice: false });
    expect(resolveRule('x', { help: 'h', description: 'd', tags: [] })).toMatchObject({
      criteria: ['4.1.2'],
      bestPractice: true,
    });
  });

  it('returns examples by rule', () => {
    expect(exampleFor('image-alt')).toContain('alt=');
    expect(exampleFor('missing')).toBe('');
  });
});

describe('labels', () => {
  it('names every group and category', () => {
    for (const group of affectedGroups) expect(affectedGroupNames[group].tr).toBeTruthy();
    for (const category of categories) expect(categoryNames[category].en).toBeTruthy();
  });

  it('orders and reads severities', () => {
    expect(compareSeverity('critical', 'minor')).toBeLessThan(0);
    expect(severityFromImpact('serious')).toBe('serious');
    expect(severityFromImpact(null)).toBe('moderate');
  });

  it('recognizes locales', () => {
    expect(isLocale('tr')).toBe(true);
    expect(isLocale('de')).toBe(false);
    expect(isLocale(3)).toBe(false);
  });
});
