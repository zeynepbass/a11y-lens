export const defaultWebUrl: string = import.meta.env.VITE_WEB_URL ?? 'http://localhost:3000';

export const normalizeWebUrl = (value: string): string | undefined => {
  if (!URL.canParse(value)) return undefined;
  const url = new URL(value);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return undefined;
  return `${url.origin}${url.pathname.replace(/\/+$/, '')}`;
};
