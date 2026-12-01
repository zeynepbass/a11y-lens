export const visionTypes = ['protanopia', 'deuteranopia', 'tritanopia', 'achromatopsia'] as const;
export type VisionType = (typeof visionTypes)[number];

export const visionNames: Readonly<Record<VisionType, string>> = {
  protanopia: 'Protanopi',
  deuteranopia: 'Deuteranopi',
  tritanopia: 'Tritanopi',
  achromatopsia: 'Akromatopsi',
};

export const visionDescriptions: Readonly<Record<VisionType, string>> = {
  protanopia: 'Kırmızı ışığa duyarlı koniler çalışmaz; kırmızılar koyulaşır.',
  deuteranopia: 'Yeşil ışığa duyarlı koniler çalışmaz; en yaygın renk körlüğüdür.',
  tritanopia: 'Mavi ışığa duyarlı koniler çalışmaz; mavi ve sarı karışır.',
  achromatopsia: 'Renkler hiç algılanmaz; yalnızca açıklık farkı görülür.',
};

type Matrix = readonly number[];

export const visionMatrices: Readonly<Record<VisionType, Matrix>> = {
  protanopia: [
    0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998,
  ],
  deuteranopia: [
    0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.04294, 0.968881,
  ],
  tritanopia: [
    1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733, 0.691367, 0.3039,
  ],
  achromatopsia: [0.2126, 0.7152, 0.0722, 0.2126, 0.7152, 0.0722, 0.2126, 0.7152, 0.0722],
};

export const toFilterMatrix = (type: VisionType): string => {
  const matrix = visionMatrices[type];
  const rows = [0, 3, 6].map((offset) => [...matrix.slice(offset, offset + 3), 0, 0].join(' '));
  return [...rows, '0 0 0 1 0'].join(' ');
};
