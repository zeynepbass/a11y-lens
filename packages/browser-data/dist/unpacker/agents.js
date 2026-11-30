const emptyAgent = () => ({
  usage_global: {},
  versions: [],
  release_date: {},
  prefix: '',
  prefix_exceptions: {},
  browser: '',
});

const browsers = [
  'and_chr',
  'and_ff',
  'chrome',
  'edge',
  'firefox',
  'ie',
  'ie_mob',
  'ios_saf',
  'op_mini',
  'op_mob',
  'opera',
  'safari',
  'samsung',
  'android',
  'and_qq',
  'and_uc',
  'and_ucmob',
  'baidu',
  'bb',
  'kaios',
];

exports.agents = Object.fromEntries(browsers.map((name) => [name, emptyAgent()]));
