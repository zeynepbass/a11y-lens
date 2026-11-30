export type HeadingInput = Readonly<{ level: number; text: string; selector: string }>;

export const headingProblems = ['skipped', 'empty', 'duplicate-h1'] as const;
export type HeadingProblem = (typeof headingProblems)[number];

export type HeadingNode = HeadingInput &
  Readonly<{
    index: number;
    problems: readonly HeadingProblem[];
    expectedLevel: number;
    children: readonly HeadingNode[];
  }>;

export type HeadingOutline = Readonly<{
  roots: readonly HeadingNode[];
  total: number;
  missingH1: boolean;
  problemCount: number;
}>;

type MutableNode = Omit<HeadingNode, 'children'> & { children: MutableNode[] };

const findProblems = (
  heading: HeadingInput,
  previousLevel: number,
  hasH1Before: boolean,
): HeadingProblem[] => {
  const problems: HeadingProblem[] = [];
  if (heading.level > previousLevel + 1) problems.push('skipped');
  if (heading.text.trim() === '') problems.push('empty');
  if (heading.level === 1 && hasH1Before) problems.push('duplicate-h1');
  return problems;
};

export const buildHeadingOutline = (headings: readonly HeadingInput[]): HeadingOutline => {
  const roots: MutableNode[] = [];
  const ancestors: MutableNode[] = [];
  let previousLevel = 0;
  let h1Count = 0;
  let problemCount = 0;

  headings.forEach((heading, index) => {
    const problems = findProblems(heading, previousLevel, h1Count > 0);
    problemCount += problems.length;
    if (heading.level === 1) h1Count += 1;
    const node: MutableNode = {
      ...heading,
      index,
      problems,
      expectedLevel: Math.min(heading.level, previousLevel + 1),
      children: [],
    };
    while ((ancestors.at(-1)?.level ?? 0) >= heading.level) ancestors.pop();
    const parent = ancestors.at(-1);
    if (parent) parent.children.push(node);
    else roots.push(node);
    ancestors.push(node);
    previousLevel = heading.level;
  });

  return { roots, total: headings.length, missingH1: h1Count === 0, problemCount };
};
