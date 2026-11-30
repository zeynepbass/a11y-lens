import type { HighlightTarget } from '../content/highlighter';
import { rawAuditSchema, toReport } from '../shared/audit';
import type { Report } from '@a11y-lens/core';

const explicitTab = (): number | undefined => {
  const value = Number(new URLSearchParams(window.location.search).get('tab'));
  return Number.isInteger(value) && value > 0 ? value : undefined;
};

const activeTab = async (): Promise<number> => {
  const requested = explicitTab();
  if (requested !== undefined) return requested;
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab?.id === undefined) throw new Error('no-tab');
  return tab.id;
};

const execute = async <Arguments extends unknown[]>(
  func: (...args: Arguments) => unknown,
  args: Arguments,
): Promise<unknown> => {
  const tabId = await activeTab();
  const [injection] = await chrome.scripting.executeScript({ target: { tabId }, func, args });
  return injection?.result;
};

export const auditActiveTab = async (): Promise<Report> => {
  const tabId = await activeTab();
  await chrome.scripting.executeScript({ target: { tabId }, files: ['content.js'] });
  const raw = await execute(() => window.a11yLensContent?.audit(), []);
  return toReport(rawAuditSchema.parse(raw), crypto.randomUUID(), new Date().toISOString());
};

export const highlightAll = (targets: HighlightTarget[]): Promise<unknown> =>
  execute((list: HighlightTarget[]) => window.a11yLensContent?.showHighlights(list), [targets]);

export const highlightOne = (target: HighlightTarget): Promise<unknown> =>
  execute((item: HighlightTarget) => window.a11yLensContent?.focusTarget(item), [target]);

export const removeHighlights = (): Promise<unknown> =>
  execute(() => window.a11yLensContent?.clearHighlights(), []);
