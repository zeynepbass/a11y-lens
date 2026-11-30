import { defineRules } from './define';

const landmark = { criteria: '1.3.1', groups: 'blind', bestPractice: true } as const;

export const landmarkRules = defineRules('landmarks', {
  'landmark-one-main': {
    ...landmark,
    tr: [
      'Ana içerik bölgesi yok',
      'Ekran okuyucu kullanıcıları main bölgesine tek tuşla atlar. Bu bölge olmadan içeriği aramak zorunda kalırlar.',
    ],
    en: [
      'There is no main landmark',
      'Screen reader users jump to the main landmark with one key. Without it they have to hunt for the content.',
    ],
    example: '<main>…</main>',
  },
  region: {
    ...landmark,
    tr: [
      'İçerik bir landmark bölgesinin dışında',
      'Hiçbir bölgeye ait olmayan içerik, bölgeler arasında gezen ekran okuyucu kullanıcıları tarafından kolayca kaçırılır.',
    ],
    en: [
      'Content is outside of landmarks',
      'Content that belongs to no landmark is easily missed by people who navigate by regions.',
    ],
    example: '<main><p>İçerik</p></main>',
  },
  'landmark-banner-is-top-level': {
    ...landmark,
    tr: ['Banner bölgesi başka bir bölgenin içinde', 'Site üst bilgisi en üst düzeyde olmalıdır.'],
    en: ['Banner landmark is nested', 'The site banner must be a top-level landmark.'],
    example: '<body><header>…</header><main>…</main></body>',
  },
  'landmark-contentinfo-is-top-level': {
    ...landmark,
    tr: [
      'Contentinfo bölgesi başka bir bölgenin içinde',
      'Site alt bilgisi en üst düzeyde olmalıdır.',
    ],
    en: ['Contentinfo landmark is nested', 'The site footer must be a top-level landmark.'],
    example: '<body><main>…</main><footer>…</footer></body>',
  },
  'landmark-main-is-top-level': {
    ...landmark,
    tr: [
      'Main bölgesi başka bir bölgenin içinde',
      'Ana içerik bölgesi başka bir landmark içine yerleştirilmemelidir.',
    ],
    en: [
      'Main landmark is nested',
      'The main landmark must not be placed inside another landmark.',
    ],
    example: '<body><nav>…</nav><main>…</main></body>',
  },
  'landmark-no-duplicate-banner': {
    ...landmark,
    tr: ['Birden fazla banner bölgesi var', 'Sayfada yalnızca bir site üst bilgisi olmalıdır.'],
    en: ['There is more than one banner', 'A page must have only one site banner.'],
    example: '<header>…</header>',
  },
  'landmark-no-duplicate-contentinfo': {
    ...landmark,
    tr: [
      'Birden fazla contentinfo bölgesi var',
      'Sayfada yalnızca bir site alt bilgisi olmalıdır.',
    ],
    en: ['There is more than one contentinfo', 'A page must have only one site footer.'],
    example: '<footer>…</footer>',
  },
  'landmark-no-duplicate-main': {
    ...landmark,
    tr: ['Birden fazla main bölgesi var', 'Ana içerik bölgesi tek olmalıdır.'],
    en: ['There is more than one main landmark', 'A page must have a single main landmark.'],
    example: '<main>…</main>',
  },
  'landmark-unique': {
    ...landmark,
    tr: [
      'Aynı türde bölgeler ayırt edilemiyor',
      'Aynı role sahip bölgelere farklı adlar verilmelidir.',
    ],
    en: ['Landmarks cannot be told apart', 'Landmarks that share a role need distinct names.'],
    example: '<nav aria-label="Ana menü">…</nav>\n<nav aria-label="Alt menü">…</nav>',
  },
});
