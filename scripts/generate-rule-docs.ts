import { mkdirSync, writeFileSync } from 'node:fs';
import {
  affectedGroupNames,
  categories,
  categoryNames,
  findCriterion,
  ruleCatalog,
  type RuleDefinition,
} from '../packages/core/src';

const directory = 'docs/rules';

const describeCriteria = (rule: RuleDefinition): string =>
  rule.criteria
    .map((number) => {
      const criterion = findCriterion(number);
      return criterion
        ? `[${number} ${criterion.name} (${criterion.level})](${criterion.url})`
        : number;
    })
    .join(', ');

const describeRule = (rule: RuleDefinition): string =>
  [
    `## ${rule.title}`,
    '',
    `- **Kural:** \`${rule.id}\``,
    `- **WCAG:** ${describeCriteria(rule)}`,
    `- **Tür:** ${rule.bestPractice ? 'İyi uygulama' : 'WCAG ihlali'}`,
    `- **Etkilenenler:** ${rule.groups.map((group) => affectedGroupNames[group]).join(', ')}`,
    '',
    rule.explanation,
    '',
    '```html',
    rule.example,
    '```',
    '',
  ].join('\n');

mkdirSync(directory, { recursive: true });

for (const category of categories) {
  const rules = ruleCatalog.filter((rule) => rule.category === category);
  const text = [`# ${categoryNames[category]}`, '', ...rules.map(describeRule)].join('\n');
  writeFileSync(`${directory}/${category}.md`, text);
}

const index = categories.map((category) => {
  const count = ruleCatalog.filter((rule) => rule.category === category).length;
  return `- [${categoryNames[category]}](${category}.md): ${count} kural`;
});

writeFileSync(
  `${directory}/README.md`,
  ['# Kural kataloğu', '', `Toplam ${ruleCatalog.length} kural.`, '', ...index, ''].join('\n'),
);
