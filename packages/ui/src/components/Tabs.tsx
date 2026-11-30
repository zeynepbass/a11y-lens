'use client';

import { Tabs as RadixTabs } from 'radix-ui';
import type { ReactNode } from 'react';

export type TabItem = Readonly<{ value: string; label: string; content: ReactNode }>;

type TabsProps = {
  label: string;
  items: readonly TabItem[];
  value: string;
  onValueChange: (value: string) => void;
};

export const Tabs = ({ label, items, value, onValueChange }: TabsProps) => (
  <RadixTabs.Root value={value} onValueChange={onValueChange} activationMode="manual">
    <RadixTabs.List className="al-tabs__list" aria-label={label}>
      {items.map((item) => (
        <RadixTabs.Trigger key={item.value} className="al-tabs__trigger" value={item.value}>
          {item.label}
        </RadixTabs.Trigger>
      ))}
    </RadixTabs.List>
    {items.map((item) => (
      <RadixTabs.Content key={item.value} className="al-tabs__panel" value={item.value}>
        {item.content}
      </RadixTabs.Content>
    ))}
  </RadixTabs.Root>
);
