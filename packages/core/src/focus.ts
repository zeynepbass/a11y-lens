import type { TabStop } from './report';

export type FocusJump = Readonly<{ from: number; to: number }>;

export type FocusWalk = Readonly<{
  selectors: readonly string[];
  reachedEnd: boolean;
  expectedCount: number;
}>;

const minimumRepeats = 3;

const findCycleLength = (selectors: readonly string[]): number | undefined => {
  const longest = Math.floor(selectors.length / minimumRepeats);
  for (let length = 1; length <= longest; length += 1) {
    const tail = selectors.slice(-length * minimumRepeats);
    if (tail.every((selector, index) => selector === tail[index % length])) return length;
  }
  return undefined;
};

export const detectFocusTrap = (walk: FocusWalk): string[] => {
  if (walk.reachedEnd) return [];
  const length = findCycleLength(walk.selectors);
  if (length === undefined) return [];
  const cycle = walk.selectors.slice(-length);
  const visited = new Set(walk.selectors).size;
  return visited < walk.expectedCount ? [...new Set(cycle)] : [];
};

const rowTolerance = 24;
const jumpThreshold = 120;

export const findFocusJumps = (stops: readonly TabStop[]): FocusJump[] =>
  stops.flatMap((stop, index) => {
    const previous = stops[index - 1];
    if (!previous || stop.fixed || previous.fixed) return [];
    const climbed = previous.box.y - stop.box.y;
    const sameColumn =
      stop.box.x < previous.box.x + previous.box.width &&
      previous.box.x < stop.box.x + stop.box.width;
    const jumpsBack = climbed > (sameColumn ? rowTolerance : jumpThreshold);
    const startsColumn = !sameColumn && stop.box.x > previous.box.x;
    return jumpsBack && !startsColumn ? [{ from: previous.index, to: stop.index }] : [];
  });
