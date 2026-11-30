import { affectedGroups, type AffectedGroup } from '../affected-groups';
import type { Category } from '../category';
import type { LocalizedText } from '../localized';

export type RuleDefinition = Readonly<{
  id: string;
  category: Category;
  criteria: readonly string[];
  bestPractice: boolean;
  groups: readonly AffectedGroup[];
  title: LocalizedText;
  explanation: LocalizedText;
  example: string;
}>;

type RuleInput = Readonly<{
  criteria: string;
  groups: string;
  tr: readonly [title: string, explanation: string];
  en: readonly [title: string, explanation: string];
  example: string;
  bestPractice?: boolean;
}>;

const isGroup = (value: string): value is AffectedGroup =>
  affectedGroups.some((group) => group === value);

export const defineRules = (
  category: Category,
  inputs: Readonly<Record<string, RuleInput>>,
): RuleDefinition[] =>
  Object.entries(inputs).map(([id, input]) => ({
    id,
    category,
    criteria: input.criteria.split(' '),
    bestPractice: input.bestPractice ?? false,
    groups: input.groups.split(' ').filter(isGroup),
    title: { tr: input.tr[0], en: input.en[0] },
    explanation: { tr: input.tr[1], en: input.en[1] },
    example: input.example,
  }));
