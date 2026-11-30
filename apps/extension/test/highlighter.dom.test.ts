import { afterEach, describe, expect, it, vi } from 'vitest';
import { clearHighlights, focusTarget, showHighlights } from '../src/content/highlighter';

const target = { selector: '#first', severity: 'critical', label: 'Kritik' } as const;
const host = () => document.getElementById('a11y-lens-highlights');

afterEach(() => {
  clearHighlights();
  document.body.innerHTML = '';
});

describe('highlighter', () => {
  it('draws one box per element and ignores unknown selectors', () => {
    document.body.innerHTML = '<p id="first"></p><p id="second"></p>';
    const drawn = showHighlights([
      target,
      { ...target, selector: '#second', severity: 'minor' },
      { ...target, selector: '#missing' },
      { ...target, selector: ':::' },
    ]);
    expect(drawn).toBe(2);
    expect(host()?.shadowRoot?.children).toHaveLength(2);
    expect(host()?.getAttribute('aria-hidden')).toBe('true');
  });

  it('scrolls to a single element', () => {
    document.body.innerHTML = '<p id="first"></p>';
    const element = document.getElementById('first');
    const scroll = vi.fn();
    if (element) element.scrollIntoView = scroll;
    expect(focusTarget(target)).toBe(true);
    expect(scroll).toHaveBeenCalledOnce();
    expect(focusTarget({ ...target, selector: '#missing' })).toBe(false);
  });

  it('removes itself', () => {
    document.body.innerHTML = '<p id="first"></p>';
    showHighlights([target]);
    clearHighlights();
    expect(host()).toBeNull();
  });
});
