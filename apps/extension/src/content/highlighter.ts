import type { Severity } from '@a11y-lens/core';

export type HighlightTarget = Readonly<{
  selector: string;
  severity: Severity;
  label: string;
}>;

const hostId = 'a11y-lens-highlights';

const colors: Readonly<Record<Severity, string>> = {
  critical: '#8c1212',
  serious: '#7c3600',
  moderate: '#564500',
  minor: '#2c4557',
};

const borderStyles: Readonly<Record<Severity, string>> = {
  critical: 'solid',
  serious: 'dashed',
  moderate: 'dotted',
  minor: 'double',
};

const find = (selector: string): Element | null => {
  try {
    return document.querySelector(selector);
  } catch {
    return null;
  }
};

export const clearHighlights = (): void => {
  document.getElementById(hostId)?.remove();
};

const createBox = (target: HighlightTarget, element: Element): HTMLElement => {
  const rectangle = element.getBoundingClientRect();
  const box = document.createElement('div');
  box.dataset.selector = target.selector;
  Object.assign(box.style, {
    position: 'absolute',
    left: `${rectangle.x + window.scrollX - 4}px`,
    top: `${rectangle.y + window.scrollY - 4}px`,
    width: `${rectangle.width + 8}px`,
    height: `${rectangle.height + 8}px`,
    border: `4px ${borderStyles[target.severity]} ${colors[target.severity]}`,
    boxShadow: '0 0 0 2px #ffffff',
    boxSizing: 'border-box',
  });
  const tag = document.createElement('span');
  tag.textContent = target.label;
  Object.assign(tag.style, {
    position: 'absolute',
    left: '-4px',
    top: '-4px',
    padding: '1px 6px',
    background: colors[target.severity],
    color: '#ffffff',
    font: '700 13px/1.4 system-ui, sans-serif',
    whiteSpace: 'nowrap',
  });
  box.append(tag);
  return box;
};

export const showHighlights = (targets: readonly HighlightTarget[]): number => {
  clearHighlights();
  const host = document.createElement('div');
  host.id = hostId;
  host.setAttribute('aria-hidden', 'true');
  Object.assign(host.style, {
    position: 'absolute',
    inset: '0 auto auto 0',
    zIndex: '2147483647',
    pointerEvents: 'none',
  });
  const root = host.attachShadow({ mode: 'open' });
  const boxes = targets.flatMap((target) => {
    const element = find(target.selector);
    return element ? [createBox(target, element)] : [];
  });
  root.append(...boxes);
  document.documentElement.append(host);
  return boxes.length;
};

export const focusTarget = (target: HighlightTarget): boolean => {
  const element = find(target.selector);
  if (!element) return false;
  element.scrollIntoView({ block: 'center' });
  showHighlights([target]);
  return true;
};
