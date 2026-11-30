import { defaultWebUrl, normalizeWebUrl } from '../shared/web-url';

const key = 'webUrl';

export const loadWebUrl = async (): Promise<string> => {
  const stored = await chrome.storage.local.get(key);
  const value: unknown = stored[key];
  return typeof value === 'string' ? (normalizeWebUrl(value) ?? defaultWebUrl) : defaultWebUrl;
};

export const saveWebUrl = (value: string): Promise<void> =>
  chrome.storage.local.set({ [key]: value });
