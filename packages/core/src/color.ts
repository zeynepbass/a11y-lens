export type Rgb = Readonly<{ red: number; green: number; blue: number }>;
export type Oklch = Readonly<{ lightness: number; chroma: number; hue: number }>;

type Triple = readonly [number, number, number];

const clampChannel = (value: number): number => Math.min(255, Math.max(0, Math.round(value)));

export const parseColor = (input: string): Rgb | undefined => {
  const value = input.trim().toLowerCase();
  const hex = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(value)?.[1];
  if (hex) {
    const full = hex.length < 6 ? [...hex].map((digit) => digit + digit).join('') : hex;
    const channel = (offset: number): number => Number.parseInt(full.slice(offset, offset + 2), 16);
    return { red: channel(0), green: channel(2), blue: channel(4) };
  }
  const match = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(value);
  if (!match) return undefined;
  return {
    red: clampChannel(Number(match[1])),
    green: clampChannel(Number(match[2])),
    blue: clampChannel(Number(match[3])),
  };
};

export const toHex = ({ red, green, blue }: Rgb): string =>
  `#${[red, green, blue].map((value) => clampChannel(value).toString(16).padStart(2, '0')).join('')}`;

const decodeGamma = (channel: number): number => {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
};

const encodeGamma = (value: number): number =>
  255 * (value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055);

export const relativeLuminance = ({ red, green, blue }: Rgb): number =>
  0.2126 * decodeGamma(red) + 0.7152 * decodeGamma(green) + 0.0722 * decodeGamma(blue);

export const contrastRatio = (left: Rgb, right: Rgb): number => {
  const first = relativeLuminance(left);
  const second = relativeLuminance(right);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
};

const toOklab = ({ red, green, blue }: Rgb): Triple => {
  const r = decodeGamma(red);
  const g = decodeGamma(green);
  const b = decodeGamma(blue);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
};

const oklabToLinear = ([lightness, a, b]: Triple): Triple => {
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
};

const achromaticChroma = 0.001;

export const toOklch = (color: Rgb): Oklch => {
  const [lightness, a, b] = toOklab(color);
  const hue = (Math.atan2(b, a) * 180) / Math.PI;
  const chroma = Math.hypot(a, b);
  return {
    lightness,
    chroma: chroma < achromaticChroma ? 0 : chroma,
    hue: hue < 0 ? hue + 360 : hue,
  };
};

const oklchToLinear = ({ lightness, chroma, hue }: Oklch): Triple => {
  const radians = (hue * Math.PI) / 180;
  return oklabToLinear([lightness, chroma * Math.cos(radians), chroma * Math.sin(radians)]);
};

const gamutTolerance = 0.0001;

const isInGamut = (linear: Triple): boolean =>
  linear.every((value) => value >= -gamutTolerance && value <= 1 + gamutTolerance);

const fitChroma = (color: Oklch): Oklch => {
  if (isInGamut(oklchToLinear(color))) return color;
  let low = 0;
  let high = color.chroma;
  for (let step = 0; step < 24; step += 1) {
    const middle = (low + high) / 2;
    if (isInGamut(oklchToLinear({ ...color, chroma: middle }))) low = middle;
    else high = middle;
  }
  return { ...color, chroma: low };
};

export const fromOklch = (color: Oklch): Rgb => {
  const [red, green, blue] = oklchToLinear(fitChroma(color));
  const encode = (value: number): number => clampChannel(encodeGamma(Math.max(0, value)));
  return { red: encode(red), green: encode(green), blue: encode(blue) };
};

export const colorDistance = (left: Rgb, right: Rgb): number => {
  const first = toOklab(left);
  const second = toOklab(right);
  return Math.hypot(first[0] - second[0], first[1] - second[1], first[2] - second[2]);
};
