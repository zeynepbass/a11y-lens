import { describe, expect, it } from 'vitest';
import en from '../src/messages/en.json';
import tr from '../src/messages/tr.json';

type Tree = { [key: string]: string | Tree };

const flatten = (tree: Tree, prefix = ''): string[] =>
  Object.entries(tree).flatMap(([key, value]) =>
    typeof value === 'string' ? [`${prefix}${key}`] : flatten(value, `${prefix}${key}.`),
  );

describe('messages', () => {
  it('has the same keys in both languages', () => {
    expect(flatten(en)).toEqual(flatten(tr));
  });
});
