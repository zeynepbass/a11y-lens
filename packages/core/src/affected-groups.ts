import type { LocalizedText } from './localized';

export const affectedGroups = [
  'blind',
  'lowVision',
  'colorBlind',
  'deaf',
  'motor',
  'keyboard',
  'voice',
  'cognitive',
] as const;

export type AffectedGroup = (typeof affectedGroups)[number];

export const affectedGroupNames: Readonly<Record<AffectedGroup, LocalizedText>> = {
  blind: { tr: 'Ekran okuyucu kullananlar', en: 'Screen reader users' },
  lowVision: { tr: 'Az gören kullanıcılar', en: 'People with low vision' },
  colorBlind: { tr: 'Renk körü kullanıcılar', en: 'People with color blindness' },
  deaf: { tr: 'Sağır ve işitme engelli kullanıcılar', en: 'Deaf and hard of hearing people' },
  motor: { tr: 'Motor engelli kullanıcılar', en: 'People with motor disabilities' },
  keyboard: { tr: 'Yalnızca klavye kullananlar', en: 'Keyboard-only users' },
  voice: { tr: 'Sesli komut kullananlar', en: 'Speech input users' },
  cognitive: {
    tr: 'Bilişsel ve öğrenme güçlüğü olanlar',
    en: 'People with cognitive and learning disabilities',
  },
};
