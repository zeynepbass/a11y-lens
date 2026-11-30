import type { Box, Heading } from '@a11y-lens/core';

export type PageImage = Readonly<{
  selector: string;
  html: string;
  source: string;
  alt: string | null;
  box: Box;
}>;

export type PageElement = Readonly<{ selector: string; html: string; box: Box }>;

export type ActiveElement = Readonly<{
  kind: 'element' | 'frame' | 'none';
  selector: string;
  html: string;
  role: string;
  name: string;
  box: Box;
  fixed: boolean;
  positiveTabindex: boolean;
  insideModal: boolean;
  styleChanged: boolean;
}>;

export type PageToolkit = Readonly<{
  collectHeadings: () => Heading[];
  collectImages: () => PageImage[];
  collectMouseOnly: () => PageElement[];
  locate: (selectors: readonly string[]) => (Box | null)[];
  prepareKeyboardWalk: () => number;
  describeActive: () => ActiveElement;
  blurActive: () => void;
  refocus: () => void;
  documentInfo: () => Readonly<{ title: string; language: string; width: number; height: number }>;
}>;

declare global {
  interface Window {
    a11yLensToolkit?: PageToolkit;
  }
}

export const installToolkit = (): void => {
  const tabbableQuery = [
    'a[href]',
    'area[href]',
    'button:not([disabled])',
    'input:not([disabled]):not([type="hidden"])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    'summary',
    'iframe',
    'audio[controls]',
    'video[controls]',
    '[contenteditable]:not([contenteditable="false"])',
    '[tabindex]',
  ].join(',');

  const interactiveQuery = `${tabbableQuery},label,option`;

  const matchesOnce = (selector: string, element: Element): boolean => {
    const found = document.querySelectorAll(selector);
    return found.length === 1 && found[0] === element;
  };

  const segmentOf = (element: Element): string => {
    const tag = CSS.escape(element.localName);
    const siblings = element.parentElement
      ? [...element.parentElement.children].filter(
          (sibling) => sibling.localName === element.localName,
        )
      : [];
    return siblings.length > 1 ? `${tag}:nth-of-type(${siblings.indexOf(element) + 1})` : tag;
  };

  const selectorOf = (element: Element): string => {
    const segments: string[] = [];
    let current: Element | null = element;
    while (current) {
      if (current.id) {
        segments.unshift(`#${CSS.escape(current.id)}`);
      } else {
        segments.unshift(segmentOf(current));
      }
      const selector = segments.join(' > ');
      if (matchesOnce(selector, element)) return selector;
      current = current.parentElement;
    }
    return segments.join(' > ');
  };

  const boxOf = (element: Element): Box => {
    const rectangle = element.getBoundingClientRect();
    return {
      x: Math.round(rectangle.x + window.scrollX),
      y: Math.round(rectangle.y + window.scrollY),
      width: Math.round(rectangle.width),
      height: Math.round(rectangle.height),
    };
  };

  const isRendered = (element: Element): boolean =>
    element.checkVisibility({ visibilityProperty: true });

  const isExposed = (element: Element): boolean =>
    isRendered(element) && element.closest('[aria-hidden="true"]') === null;

  const htmlOf = (element: Element): string => {
    const clone = element.cloneNode(element.childElementCount < 4);
    return clone instanceof Element ? clone.outerHTML.slice(0, 600) : '';
  };

  const textOf = (element: Element | null): string =>
    (element?.textContent ?? '').replace(/\s+/g, ' ').trim();

  const labelledText = (element: Element): string =>
    (element.getAttribute('aria-labelledby') ?? '')
      .split(/\s+/)
      .filter(Boolean)
      .map((id) => textOf(document.getElementById(id)))
      .join(' ')
      .trim();

  const formLabel = (element: Element): string =>
    element instanceof HTMLInputElement ||
    element instanceof HTMLSelectElement ||
    element instanceof HTMLTextAreaElement
      ? [...(element.labels ?? [])].map(textOf).join(' ').trim()
      : '';

  const nameOf = (element: Element): string => {
    const image = element.querySelector('img[alt]');
    const candidates = [
      labelledText(element),
      element.getAttribute('aria-label'),
      formLabel(element),
      element.getAttribute('alt'),
      textOf(element),
      image?.getAttribute('alt'),
      element.getAttribute('title'),
      element.getAttribute('placeholder'),
    ];
    return (candidates.find((candidate) => candidate && candidate.trim() !== '') ?? '')
      .trim()
      .slice(0, 80);
  };

  const collectHeadings = (): Heading[] =>
    [...document.querySelectorAll('h1,h2,h3,h4,h5,h6,[role="heading"]')]
      .filter(isExposed)
      .map((element) => {
        const declared = Number(element.getAttribute('aria-level'));
        const native = /^h[1-6]$/.test(element.localName) ? Number(element.localName[1]) : 2;
        const level = declared >= 1 && declared <= 6 ? declared : native;
        return { level, text: nameOf(element).slice(0, 160), selector: selectorOf(element) };
      });

  const altOf = (element: Element): string | null => {
    const label = labelledText(element) || element.getAttribute('aria-label');
    if (label) return label;
    if (element.getAttribute('role') === 'presentation') return '';
    if (element.getAttribute('role') === 'none') return '';
    if (element instanceof SVGElement) {
      return element.querySelector(':scope > title')?.textContent ?? null;
    }
    return element.getAttribute('alt');
  };

  const sourceOf = (element: Element): string => {
    if (element instanceof HTMLImageElement) return element.currentSrc || element.src;
    return element.getAttribute('src') ?? element.localName;
  };

  const collectImages = (): PageImage[] =>
    [...document.querySelectorAll('img,svg[role="img"],input[type="image"],area[href]')]
      .filter(isExposed)
      .map((element) => ({
        selector: selectorOf(element),
        html: htmlOf(element),
        source: sourceOf(element).slice(0, 300),
        alt: altOf(element),
        box: boxOf(element),
      }));

  const collectMouseOnly = (): PageElement[] =>
    [...document.querySelectorAll<HTMLElement>('body *')]
      .filter(
        (element) =>
          (typeof element.onclick === 'function' || element.hasAttribute('onclick')) &&
          isExposed(element) &&
          element.closest(interactiveQuery) === null &&
          element.querySelector(interactiveQuery) === null,
      )
      .map((element) => ({
        selector: selectorOf(element),
        html: htmlOf(element),
        box: boxOf(element),
      }));

  const locate = (selectors: readonly string[]): (Box | null)[] =>
    selectors.map((selector) => {
      try {
        const element = document.querySelector(selector);
        return element ? boxOf(element) : null;
      } catch {
        return null;
      }
    });

  const styleProperties = [
    'outlineStyle',
    'outlineWidth',
    'outlineColor',
    'boxShadow',
    'backgroundColor',
    'backgroundImage',
    'color',
    'borderTopColor',
    'borderTopWidth',
    'borderBottomColor',
    'borderBottomWidth',
    'borderLeftColor',
    'textDecorationLine',
    'textDecorationColor',
    'textDecorationThickness',
    'opacity',
    'transform',
    'clipPath',
    'filter',
    'fontWeight',
    'left',
    'top',
    'width',
    'height',
    'visibility',
  ] as const;

  const declarationsOf = (element: Element, pseudo: string | null): string => {
    const style = getComputedStyle(element, pseudo);
    if (style.outlineStyle === 'none') {
      return styleProperties
        .filter((property) => !property.startsWith('outline'))
        .map((property) => style[property])
        .join('|');
    }
    return styleProperties.map((property) => style[property]).join('|');
  };

  const signatureOf = (element: Element): string => {
    const parts = [
      declarationsOf(element, null),
      declarationsOf(element, '::before'),
      declarationsOf(element, '::after'),
    ];
    let ancestor = element.parentElement;
    for (let depth = 0; ancestor && depth < 2; depth += 1) {
      parts.push(declarationsOf(ancestor, null));
      ancestor = ancestor.parentElement;
    }
    const label = element instanceof HTMLInputElement ? (element.labels?.[0] ?? null) : null;
    if (label) parts.push(declarationsOf(label, null));
    return parts.join('~');
  };

  const isFixed = (element: Element): boolean => {
    let current: Element | null = element;
    while (current) {
      const position = getComputedStyle(current).position;
      if (position === 'fixed' || position === 'sticky') return true;
      current = current.parentElement;
    }
    return false;
  };

  type Baseline = Readonly<{ signature: string; box: Box }>;
  const baselines = new Map<Element, Baseline>();
  let lastActive: HTMLElement | null = null;

  const isTabbable = (element: Element): boolean =>
    element instanceof HTMLElement &&
    element.tabIndex >= 0 &&
    isRendered(element) &&
    element.closest('[inert]') === null;

  const radioGroupKey = (element: Element): string =>
    element instanceof HTMLInputElement && element.type === 'radio' && element.name
      ? `${element.form?.id ?? ''}:${element.name}`
      : '';

  const prepareKeyboardWalk = (): number => {
    const freeze = document.createElement('style');
    freeze.textContent =
      '*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}';
    document.head.append(freeze);
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    window.scrollTo(0, 0);
    const tabbable = [...document.querySelectorAll(tabbableQuery)].filter(isTabbable);
    for (const element of tabbable) {
      baselines.set(element, { signature: signatureOf(element), box: boxOf(element) });
    }
    const groups = new Set(tabbable.map(radioGroupKey).filter(Boolean));
    const single = tabbable.filter((element) => radioGroupKey(element) === '');
    return single.length + groups.size;
  };

  const deepActive = (): Element | null => {
    let active = document.activeElement;
    while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement;
    return active;
  };

  const emptyBox: Box = { x: 0, y: 0, width: 0, height: 0 };

  const describeActive = (): ActiveElement => {
    const active = deepActive();
    if (!active || active === document.body || active === document.documentElement) {
      return {
        kind: 'none',
        selector: '',
        html: '',
        role: '',
        name: '',
        box: emptyBox,
        fixed: false,
        positiveTabindex: false,
        insideModal: false,
        styleChanged: true,
      };
    }
    lastActive = active instanceof HTMLElement ? active : null;
    const baseline = baselines.get(active);
    const current = boxOf(active);
    const wasVisible =
      baseline !== undefined &&
      baseline.box.width > 1 &&
      baseline.box.height > 1 &&
      baseline.box.x + baseline.box.width > 0 &&
      baseline.box.y + baseline.box.height > 0;
    return {
      kind: active instanceof HTMLIFrameElement ? 'frame' : 'element',
      selector: selectorOf(active),
      html: htmlOf(active),
      role: active.getAttribute('role') ?? active.localName,
      name: nameOf(active),
      box: wasVisible ? baseline.box : current,
      fixed: isFixed(active),
      positiveTabindex: active instanceof HTMLElement && active.tabIndex > 0,
      insideModal: active.closest('dialog[open],[aria-modal="true"]') !== null,
      styleChanged: baseline === undefined || baseline.signature !== signatureOf(active),
    };
  };

  window.a11yLensToolkit = {
    collectHeadings,
    collectImages,
    collectMouseOnly,
    locate,
    prepareKeyboardWalk,
    describeActive,
    blurActive: () => lastActive?.blur(),
    refocus: () => lastActive?.focus(),
    documentInfo: () => ({
      title: document.title,
      language: document.documentElement.lang,
      width: document.documentElement.scrollWidth,
      height: document.documentElement.scrollHeight,
    }),
  };
};
