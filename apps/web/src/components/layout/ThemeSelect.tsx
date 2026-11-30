'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useId, useSyncExternalStore } from 'react';
import {
  applyTheme,
  isThemeChoice,
  readThemeChoice,
  showTheme,
  themeChoices,
  type ThemeChoice,
} from '@/client/theme';

const listeners = new Set<() => void>();

const subscribe = (listener: () => void): (() => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const serverChoice = (): ThemeChoice => 'system';

const choose = (value: string): void => {
  if (!isThemeChoice(value)) return;
  applyTheme(value);
  for (const listener of listeners) listener();
};

export const ThemeSelect = () => {
  const translate = useTranslations('site');
  const id = useId();
  const choice = useSyncExternalStore(subscribe, readThemeChoice, serverChoice);

  useEffect(() => {
    showTheme(choice);
    if (choice !== 'system') return undefined;
    const preference = matchMedia('(prefers-color-scheme: dark)');
    const follow = (): void => showTheme('system');
    preference.addEventListener('change', follow);
    return () => preference.removeEventListener('change', follow);
  }, [choice]);

  return (
    <div className="flex items-center gap-2">
      <label htmlFor={id}>{translate('theme')}</label>
      <select
        id={id}
        className="select"
        value={choice}
        onChange={(event) => choose(event.target.value)}
      >
        {themeChoices.map((option) => (
          <option key={option} value={option}>
            {translate(`themes.${option}`)}
          </option>
        ))}
      </select>
    </div>
  );
};
