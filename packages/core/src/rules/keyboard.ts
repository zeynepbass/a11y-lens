import { defineRules } from './define';

export const keyboardRules = defineRules('keyboard', {
  'lens-focus-trap': {
    criteria: '2.1.2',
    groups: 'keyboard blind motor',
    tr: [
      'Klavye odağı tuzağa düşüyor',
      'Tab tuşuna basıldıkça odak aynı öğelerde dönüyor ve sayfanın geri kalanına ulaşılamıyor. Fare kullanamayan biri burada sıkışıp kalır.',
    ],
    en: [
      'Keyboard focus is trapped',
      'Pressing Tab keeps cycling through the same elements and the rest of the page cannot be reached. Anyone who cannot use a mouse gets stuck here.',
    ],
    example:
      "field.addEventListener('keydown', (event) => {\n  if (event.key === 'Tab') return;\n  handleShortcut(event);\n});",
  },
  'lens-focus-invisible': {
    criteria: '2.4.7',
    groups: 'keyboard lowVision motor',
    tr: [
      'Klavye odağı görünmüyor',
      'Öğe odaklandığında görünümünde hiçbir değişiklik olmuyor. Klavyeyle gezen biri nerede olduğunu göremez.',
    ],
    en: [
      'Keyboard focus is not visible',
      'Nothing changes visually when this element receives focus, so keyboard users cannot see where they are.',
    ],
    example: 'a:focus-visible {\n  outline: 3px solid #1f4fd8;\n  outline-offset: 3px;\n}',
  },
  'lens-focus-order': {
    criteria: '2.4.3',
    groups: 'keyboard blind cognitive',
    tr: [
      'Odak sırası görsel sırayla uyuşmuyor',
      'Odak sayfada geriye sıçrıyor. Pozitif tabindex değerleri ya da CSS ile değiştirilen sıralama buna yol açar.',
    ],
    en: [
      'Focus order does not match the visual order',
      'Focus jumps backwards on the page. Positive tabindex values or CSS reordering usually cause this.',
    ],
    example: '<button type="submit">Kaydet</button>',
  },
  'lens-mouse-only': {
    criteria: '2.1.1',
    groups: 'keyboard blind motor voice',
    tr: [
      'Öğe yalnızca fareyle kullanılabiliyor',
      'Tıklama olayı olan bu öğe klavyeyle odaklanamıyor. Düğme davranışı için button öğesi kullanın.',
    ],
    en: [
      'Element only works with a mouse',
      'This element reacts to clicks but cannot receive keyboard focus. Use a button element instead.',
    ],
    example: '<button type="button">Sepete ekle</button>',
  },
  accesskeys: {
    criteria: '2.1.4',
    groups: 'keyboard blind',
    bestPractice: true,
    tr: [
      'Aynı kısayol birden çok öğede kullanılmış',
      'accesskey değerleri çakıştığında hangi öğenin çalışacağı belirsizdir.',
    ],
    en: [
      'Access key is used more than once',
      'When accesskey values collide it is unclear which element will be activated.',
    ],
    example: '<button accesskey="k">Kaydet</button>',
  },
  bypass: {
    criteria: '2.4.1',
    groups: 'keyboard blind motor',
    tr: [
      'Tekrarlanan bloklar atlanamıyor',
      'Her sayfada aynı menüyü baştan geçmek zorunda kalmamak için bir içeriğe atla bağlantısı ya da main bölgesi gerekir.',
    ],
    en: [
      'Repeated blocks cannot be bypassed',
      'A skip link or a main landmark is needed so that users do not have to pass through the same menu on every page.',
    ],
    example: '<a class="skip-link" href="#icerik">İçeriğe atla</a>\n<main id="icerik">…</main>',
  },
  'skip-link': {
    criteria: '2.4.1',
    groups: 'keyboard blind',
    bestPractice: true,
    tr: [
      'İçeriğe atla bağlantısı çalışmıyor',
      'Bağlantının hedefi sayfada yok ya da odaklanamıyor.',
    ],
    en: [
      'Skip link does not work',
      'The target of the link does not exist or cannot receive focus.',
    ],
    example: '<a href="#icerik">İçeriğe atla</a>\n<main id="icerik" tabindex="-1">…</main>',
  },
  tabindex: {
    criteria: '2.4.3',
    groups: 'keyboard blind',
    bestPractice: true,
    tr: [
      'Pozitif tabindex kullanılmış',
      'Sıfırdan büyük tabindex doğal odak sırasını bozar ve odağın beklenmedik yerlere atlamasına neden olur.',
    ],
    en: [
      'Positive tabindex is used',
      'A tabindex greater than zero breaks the natural focus order and makes focus jump unexpectedly.',
    ],
    example: '<button tabindex="0">Devam et</button>',
  },
  'scrollable-region-focusable': {
    criteria: '2.1.1 2.1.3',
    groups: 'keyboard',
    tr: [
      'Kaydırılabilir alana klavyeyle ulaşılamıyor',
      'Fare tekerleği olmadan bu alanın içeriği görülemez.',
    ],
    en: [
      'Scrollable region is not keyboard accessible',
      'The content of this area cannot be reached without a mouse wheel.',
    ],
    example: '<div role="region" aria-label="Sipariş listesi" tabindex="0">…</div>',
  },
  'frame-focusable-content': {
    criteria: '2.1.1',
    groups: 'keyboard blind',
    tr: [
      'Çerçevenin içeriğine klavyeyle ulaşılamıyor',
      'tabindex="-1" verilen çerçevede odaklanabilir öğeler var ama klavye kullanıcısı onlara erişemez.',
    ],
    en: [
      'Frame content cannot be reached by keyboard',
      'The frame has tabindex="-1" although it contains focusable elements.',
    ],
    example: '<iframe src="/form" title="İletişim formu"></iframe>',
  },
  'nested-interactive': {
    criteria: '4.1.2',
    groups: 'blind keyboard',
    tr: [
      'Etkileşimli öğeler iç içe',
      'Düğme içinde bağlantı gibi iç içe denetimler ekran okuyucuda kaybolur ve odak davranışı tutarsızlaşır.',
    ],
    en: [
      'Interactive controls are nested',
      'Nested controls such as a link inside a button are lost to screen readers and behave inconsistently.',
    ],
    example: '<a href="/urun">Ürünü incele</a>\n<button type="button">Sepete ekle</button>',
  },
  'target-size': {
    criteria: '2.5.8',
    groups: 'motor lowVision',
    tr: [
      'Dokunma hedefi çok küçük',
      'Hedef 24×24 pikselden küçük ve çevresinde yeterli boşluk yok. Eli titreyen kullanıcılar yanlış öğeye dokunabilir.',
    ],
    en: [
      'Touch target is too small',
      'The target is smaller than 24×24 pixels and lacks spacing. People with tremor may hit the wrong control.',
    ],
    example: 'button {\n  min-width: 24px;\n  min-height: 24px;\n}',
  },
});
