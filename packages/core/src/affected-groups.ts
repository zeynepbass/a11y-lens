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

export const affectedGroupNames: Readonly<Record<AffectedGroup, string>> = {
  blind: 'Ekran okuyucu kullananlar',
  lowVision: 'Az gören kullanıcılar',
  colorBlind: 'Renk körü kullanıcılar',
  deaf: 'Sağır ve işitme engelli kullanıcılar',
  motor: 'Motor engelli kullanıcılar',
  keyboard: 'Yalnızca klavye kullananlar',
  voice: 'Sesli komut kullananlar',
  cognitive: 'Bilişsel ve öğrenme güçlüğü olanlar',
};
