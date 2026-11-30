import type { KeyboardAudit, TabStop } from '@a11y-lens/core';

export type StopFlag = 'invisible' | 'positive' | 'trap' | 'jump';

export const flagsOf = (stop: TabStop, keyboard: KeyboardAudit): StopFlag[] => {
  const flags: StopFlag[] = [];
  if (keyboard.trap.includes(stop.selector)) flags.push('trap');
  if (!stop.focusVisible) flags.push('invisible');
  if (stop.positiveTabindex) flags.push('positive');
  if (keyboard.jumps.some((jump) => jump.to === stop.index)) flags.push('jump');
  return flags;
};
