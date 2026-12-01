import { defineRules } from './define';

const landmark = { criteria: '1.3.1', groups: 'blind', bestPractice: true } as const;

export const landmarkRules = defineRules('landmarks', {
  'landmark-one-main': {
    ...landmark,
    text: [
      'Ana içerik bölgesi yok',
      'Ekran okuyucu kullanıcıları main bölgesine tek tuşla atlar. Bu bölge olmadan içeriği aramak zorunda kalırlar.',
    ],
    example: '<main>…</main>',
  },
  region: {
    ...landmark,
    text: [
      'İçerik bir landmark bölgesinin dışında',
      'Hiçbir bölgeye ait olmayan içerik, bölgeler arasında gezen ekran okuyucu kullanıcıları tarafından kolayca kaçırılır.',
    ],
    example: '<main><p>İçerik</p></main>',
  },
  'landmark-banner-is-top-level': {
    ...landmark,
    text: [
      'Banner bölgesi başka bir bölgenin içinde',
      'Site üst bilgisi en üst düzeyde olmalıdır.',
    ],
    example: '<body><header>…</header><main>…</main></body>',
  },
  'landmark-contentinfo-is-top-level': {
    ...landmark,
    text: [
      'Contentinfo bölgesi başka bir bölgenin içinde',
      'Site alt bilgisi en üst düzeyde olmalıdır.',
    ],
    example: '<body><main>…</main><footer>…</footer></body>',
  },
  'landmark-main-is-top-level': {
    ...landmark,
    text: [
      'Main bölgesi başka bir bölgenin içinde',
      'Ana içerik bölgesi başka bir landmark içine yerleştirilmemelidir.',
    ],
    example: '<body><nav>…</nav><main>…</main></body>',
  },
  'landmark-no-duplicate-banner': {
    ...landmark,
    text: ['Birden fazla banner bölgesi var', 'Sayfada yalnızca bir site üst bilgisi olmalıdır.'],
    example: '<header>…</header>',
  },
  'landmark-no-duplicate-contentinfo': {
    ...landmark,
    text: [
      'Birden fazla contentinfo bölgesi var',
      'Sayfada yalnızca bir site alt bilgisi olmalıdır.',
    ],
    example: '<footer>…</footer>',
  },
  'landmark-no-duplicate-main': {
    ...landmark,
    text: ['Birden fazla main bölgesi var', 'Ana içerik bölgesi tek olmalıdır.'],
    example: '<main>…</main>',
  },
  'landmark-unique': {
    ...landmark,
    text: [
      'Aynı türde bölgeler ayırt edilemiyor',
      'Aynı role sahip bölgelere farklı adlar verilmelidir.',
    ],
    example: '<nav aria-label="Ana menü">…</nav>\n<nav aria-label="Alt menü">…</nav>',
  },
});
