import { criteriaFromTags } from '../wcag';
import { contrastRules } from './contrast';
import type { RuleDefinition } from './define';
import { formRules } from './forms';
import { headingRules } from './headings';
import { keyboardRules } from './keyboard';
import { landmarkRules } from './landmarks';
import { nameRules } from './names';
import { languageRules, mediaRules, structureRules } from './structure';
import { textAlternativeRules } from './text-alternatives';

export type { RuleDefinition } from './define';

export const ruleCatalog: readonly RuleDefinition[] = [
  ...contrastRules,
  ...textAlternativeRules,
  ...headingRules,
  ...keyboardRules,
  ...landmarkRules,
  ...formRules,
  ...nameRules,
  ...structureRules,
  ...mediaRules,
  ...languageRules,
];

const rulesById = new Map(ruleCatalog.map((rule) => [rule.id, rule]));

export const findRule = (id: string): RuleDefinition | undefined => rulesById.get(id);

export type RuleFallback = Readonly<{ help: string; description: string; tags: readonly string[] }>;

export const resolveRule = (id: string, fallback: RuleFallback): RuleDefinition => {
  const known = rulesById.get(id);
  if (known) return known;
  const criteria = criteriaFromTags(fallback.tags);
  return {
    id,
    category: 'structure',
    criteria: criteria.length > 0 ? criteria : ['4.1.2'],
    bestPractice: criteria.length === 0,
    groups: ['blind'],
    title: { tr: fallback.help, en: fallback.help },
    explanation: { tr: fallback.description, en: fallback.description },
    example: '',
  };
};
