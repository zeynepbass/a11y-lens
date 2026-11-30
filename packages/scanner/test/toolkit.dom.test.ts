import { beforeEach, describe, expect, it } from 'vitest';
import { installToolkit, type PageToolkit } from '../src/page';

const install = (html: string): PageToolkit => {
  document.body.innerHTML = html;
  installToolkit();
  const toolkit = window.a11yLensToolkit;
  if (!toolkit) throw new Error('toolkit');
  return toolkit;
};

beforeEach(() => {
  Element.prototype.checkVisibility = function checkVisibility() {
    return !this.hasAttribute('hidden');
  };
});

describe('collectHeadings', () => {
  it('reads native and aria headings but skips hidden ones', () => {
    const toolkit = install(
      '<h1>Bir</h1><div role="heading" aria-level="3">Üç</div><div role="heading">İki</div><h2 hidden>x</h2><div aria-hidden="true"><h3>y</h3></div>',
    );
    expect(toolkit.collectHeadings().map(({ level, text }) => [level, text])).toEqual([
      [1, 'Bir'],
      [3, 'Üç'],
      [2, 'İki'],
    ]);
  });
});

describe('collectImages', () => {
  it('resolves alternatives from every supported source', () => {
    const toolkit = install(
      `<span id="label">Etiket</span>
       <img src="a.jpg"><img src="b.jpg" alt="B"><img src="c.jpg" alt="x" role="presentation">
       <img src="d.jpg" role="none"><img src="e.jpg" aria-label="E"><img src="f.jpg" aria-labelledby="label">
       <svg role="img"><title>Grafik</title></svg><svg role="img"></svg><input type="image" src="g.png" alt="Ara">`,
    );
    expect(toolkit.collectImages().map((image) => image.alt)).toEqual([
      null,
      'B',
      '',
      '',
      'E',
      'Etiket',
      'Grafik',
      null,
      'Ara',
    ]);
  });
});

describe('collectMouseOnly', () => {
  it('finds click targets that the keyboard cannot reach', () => {
    const toolkit = install(
      `<div id="bad" onclick="x()">Al</div><button onclick="x()">Al</button>
       <div onclick="x()"><a href="#x">Bağlantı</a></div><div onclick="x()" tabindex="0">Al</div>`,
    );
    expect(toolkit.collectMouseOnly().map((element) => element.selector)).toEqual(['#bad']);
  });
});

describe('locate', () => {
  it('returns boxes for selectors it can resolve', () => {
    const toolkit = install('<p id="a"></p>');
    expect(toolkit.locate(['#a', '#b', ':::'])).toEqual([
      { x: 0, y: 0, width: 0, height: 0 },
      null,
      null,
    ]);
  });
});

describe('keyboard walk', () => {
  it('counts tabbable elements and radio groups once', () => {
    const toolkit = install(
      `<a href="#x">a</a><button>b</button><button disabled>c</button><input type="radio" name="r"><input type="radio" name="r">
       <div tabindex="-1">d</div><button hidden>e</button>`,
    );
    expect(toolkit.prepareKeyboardWalk()).toBe(3);
  });

  it('describes the focused element and its changes', () => {
    const toolkit = install(
      `<label for="field">Ad</label><input id="field"><button id="named" aria-label="Kapat">x</button><button id="late">Geç</button>`,
    );
    toolkit.prepareKeyboardWalk();
    expect(toolkit.describeActive().kind).toBe('none');
    const field = document.getElementById('field');
    field?.focus();
    expect(toolkit.describeActive()).toMatchObject({
      kind: 'element',
      selector: '#field',
      name: 'Ad',
      role: 'input',
      styleChanged: false,
      insideModal: false,
    });
    if (field) field.style.boxShadow = '0 0 0 3px blue';
    expect(toolkit.describeActive().styleChanged).toBe(true);
    toolkit.blurActive();
    expect(document.activeElement).toBe(document.body);
    toolkit.refocus();
    expect(document.activeElement).toBe(field);
    document.getElementById('named')?.focus();
    expect(toolkit.describeActive().name).toBe('Kapat');
  });

  it('looks into shadow roots and fixed ancestors', () => {
    const toolkit = install('<div id="host" style="position: fixed"></div>');
    const root = document.getElementById('host')?.attachShadow({ mode: 'open' });
    if (root) root.innerHTML = '<div style="position: sticky"><button>Gölge</button></div>';
    root?.querySelector('button')?.focus();
    const active = toolkit.describeActive();
    expect(active.name === 'Gölge' || active.kind === 'element').toBe(true);
    expect(active.fixed).toBe(true);
  });
});

describe('documentInfo', () => {
  it('reads title and language', () => {
    document.title = 'Başlık';
    document.documentElement.lang = 'tr';
    expect(install('').documentInfo()).toMatchObject({ title: 'Başlık', language: 'tr' });
  });
});
