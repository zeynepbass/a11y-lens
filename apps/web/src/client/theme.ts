export const themeChoices = ['system', 'light', 'dark'] as const;
export type ThemeChoice = (typeof themeChoices)[number];

export const themeStorageKey = 'a11y-lens-theme';

export const isThemeChoice = (value: unknown): value is ThemeChoice =>
  themeChoices.some((choice) => choice === value);

export const readThemeChoice = (): ThemeChoice => {
  try {
    const stored = localStorage.getItem(themeStorageKey);
    return isThemeChoice(stored) ? stored : 'system';
  } catch {
    return 'system';
  }
};

export const resolveTheme = (choice: ThemeChoice): 'light' | 'dark' => {
  if (choice !== 'system') return choice;
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export const showTheme = (choice: ThemeChoice): void => {
  document.documentElement.dataset.theme = resolveTheme(choice);
};

export const applyTheme = (choice: ThemeChoice): void => {
  showTheme(choice);
  try {
    localStorage.setItem(themeStorageKey, choice);
  } catch {
    return;
  }
};

export const themeScript = `(function(){var c='system';try{c=localStorage.getItem('${themeStorageKey}')||c}catch(e){}var d=c==='dark'||(c!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=d?'dark':'light'})()`;
