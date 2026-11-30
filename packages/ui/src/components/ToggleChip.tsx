'use client';

import { Toggle } from 'radix-ui';
import type { ReactNode } from 'react';

type ToggleChipProps = {
  pressed: boolean;
  onPressedChange: (pressed: boolean) => void;
  children: ReactNode;
};

export const ToggleChip = ({ pressed, onPressedChange, children }: ToggleChipProps) => (
  <Toggle.Root className="al-toggle" pressed={pressed} onPressedChange={onPressedChange}>
    <span className="al-toggle__mark" aria-hidden="true" />
    {children}
  </Toggle.Root>
);
