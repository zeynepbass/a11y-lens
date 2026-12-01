import { affectedGroups, type AffectedGroup } from '../affected-groups';
import type { Category } from '../category';

export type RuleDefinition = Readonly<{
  id: string;
  category: Category;
  criteria: readonly string[];
  bestPractice: boolean;
  groups: readonly AffectedGroup[];
  title: string;
  explanation: string;
  example: string;
}>;

type RuleInput = Readonly<{
  criteria: string;
  groups: string;
  text: readonly [title: string, explanation: string];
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
    title: input.text[0],
    explanation: input.text[1],
    example: input.example,
  }));
