import { defineRules } from './define';

export const keyboardRules = defineRules('keyboard', {
  'lens-focus-trap': {
    criteria: '2.1.2',
    groups: 'keyboard blind motor',
    text: [
      'Klavye odağı tuzağa düşüyor',
      'Tab tuşuna basıldıkça odak aynı öğelerde dönüyor ve sayfanın geri kalanına ulaşılamıyor. Fare kullanamayan biri burada sıkışıp kalır.',
    ],
    example:
      "field.addEventListener('keydown', (event) => {\n  if (event.key === 'Tab') return;\n  handleShortcut(event);\n});",
  },
  'lens-focus-invisible': {
    criteria: '2.4.7',
    groups: 'keyboard lowVision motor',
    text: [
      'Klavye odağı görünmüyor',
      'Öğe odaklandığında görünümünde hiçbir değişiklik olmuyor. Klavyeyle gezen biri nerede olduğunu göremez.',
    ],
    example: 'a:focus-visible {\n  outline: 3px solid #1f4fd8;\n  outline-offset: 3px;\n}',
  },
  'lens-focus-order': {
    criteria: '2.4.3',
    groups: 'keyboard blind cognitive',
    text: [
      'Odak sırası görsel sırayla uyuşmuyor',
      'Odak sayfada geriye sıçrıyor. Pozitif tabindex değerleri ya da CSS ile değiştirilen sıralama buna yol açar.',
    ],
    example: '<button type="submit">Kaydet</button>',
  },
  'lens-mouse-only': {
    criteria: '2.1.1',
    groups: 'keyboard blind motor voice',
    text: [
      'Öğe yalnızca fareyle kullanılabiliyor',
      'Tıklama olayı olan bu öğe klavyeyle odaklanamıyor. Düğme davranışı için button öğesi kullanın.',
    ],
    example: '<button type="button">Sepete ekle</button>',
  },
  accesskeys: {
    criteria: '2.1.4',
    groups: 'keyboard blind',
    bestPractice: true,
    text: [
      'Aynı kısayol birden çok öğede kullanılmış',
      'accesskey değerleri çakıştığında hangi öğenin çalışacağı belirsizdir.',
    ],
    example: '<button accesskey="k">Kaydet</button>',
  },
  bypass: {
    criteria: '2.4.1',
    groups: 'keyboard blind motor',
    text: [
      'Tekrarlanan bloklar atlanamıyor',
      'Her sayfada aynı menüyü baştan geçmek zorunda kalmamak için bir içeriğe atla bağlantısı ya da main bölgesi gerekir.',
    ],
    example: '<a class="skip-link" href="#icerik">İçeriğe atla</a>\n<main id="icerik">…</main>',
  },
  'skip-link': {
    criteria: '2.4.1',
    groups: 'keyboard blind',
    bestPractice: true,
    text: [
      'İçeriğe atla bağlantısı çalışmıyor',
      'Bağlantının hedefi sayfada yok ya da odaklanamıyor.',
    ],
    example: '<a href="#icerik">İçeriğe atla</a>\n<main id="icerik" tabindex="-1">…</main>',
  },
  tabindex: {
    criteria: '2.4.3',
    groups: 'keyboard blind',
    bestPractice: true,
    text: [
      'Pozitif tabindex kullanılmış',
      'Sıfırdan büyük tabindex doğal odak sırasını bozar ve odağın beklenmedik yerlere atlamasına neden olur.',
    ],
    example: '<button tabindex="0">Devam et</button>',
  },
  'scrollable-region-focusable': {
    criteria: '2.1.1 2.1.3',
    groups: 'keyboard',
    text: [
      'Kaydırılabilir alana klavyeyle ulaşılamıyor',
      'Fare tekerleği olmadan bu alanın içeriği görülemez.',
    ],
    example: '<div role="region" aria-label="Sipariş listesi" tabindex="0">…</div>',
  },
  'frame-focusable-content': {
    criteria: '2.1.1',
    groups: 'keyboard blind',
    text: [
      'Çerçevenin içeriğine klavyeyle ulaşılamıyor',
      'tabindex="-1" verilen çerçevede odaklanabilir öğeler var ama klavye kullanıcısı onlara erişemez.',
    ],
    example: '<iframe src="/form" title="İletişim formu"></iframe>',
  },
  'nested-interactive': {
    criteria: '4.1.2',
    groups: 'blind keyboard',
    text: [
      'Etkileşimli öğeler iç içe',
      'Düğme içinde bağlantı gibi iç içe denetimler ekran okuyucuda kaybolur ve odak davranışı tutarsızlaşır.',
    ],
    example: '<a href="/urun">Ürünü incele</a>\n<button type="button">Sepete ekle</button>',
  },
  'target-size': {
    criteria: '2.5.8',
    groups: 'motor lowVision',
    text: [
      'Dokunma hedefi çok küçük',
      'Hedef 24×24 pikselden küçük ve çevresinde yeterli boşluk yok. Eli titreyen kullanıcılar yanlış öğeye dokunabilir.',
    ],
    example: 'button {\n  min-width: 24px;\n  min-height: 24px;\n}',
  },
});
