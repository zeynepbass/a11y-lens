import { parseArgs } from 'node:util';
import { isLocale, type Locale } from '@a11y-lens/core';

export const outputFormats = ['text', 'json', 'html'] as const;
export type OutputFormat = (typeof outputFormats)[number];

export type CliOptions = Readonly<{
  url: string;
  threshold: number;
  format: OutputFormat;
  output: string | undefined;
  locale: Locale;
  timeoutMs: number;
  colorScheme: 'light' | 'dark';
}>;

export type ParsedCommand =
  | Readonly<{ kind: 'scan'; options: CliOptions }>
  | Readonly<{ kind: 'help' }>
  | Readonly<{ kind: 'version' }>
  | Readonly<{ kind: 'invalid'; message: string }>;

const isFormat = (value: string): value is OutputFormat =>
  outputFormats.some((format) => format === value);

const invalid = (message: string): ParsedCommand => ({ kind: 'invalid', message });

const parseNumber = (value: string, minimum: number, maximum: number): number | undefined => {
  const parsed = Number(value);
  return value.trim() !== '' && parsed >= minimum && parsed <= maximum ? parsed : undefined;
};

const normalizeTarget = (target: string): string =>
  /^https?:\/\//i.test(target) ? target : `https://${target}`;

const readArguments = (argv: readonly string[]) =>
  parseArgs({
    args: [...argv],
    allowPositionals: true,
    options: {
      threshold: { type: 'string', default: '0' },
      format: { type: 'string', default: 'text' },
      output: { type: 'string', short: 'o' },
      locale: { type: 'string', default: 'tr' },
      timeout: { type: 'string', default: '60' },
      dark: { type: 'boolean', default: false },
      help: { type: 'boolean', short: 'h', default: false },
      version: { type: 'boolean', short: 'v', default: false },
    },
  });

export const parseCommand = (argv: readonly string[]): ParsedCommand => {
  let parsed: ReturnType<typeof readArguments>;
  try {
    parsed = readArguments(argv);
  } catch (error) {
    return invalid(error instanceof Error ? error.message : 'Geçersiz seçenek');
  }
  const { values, positionals } = parsed;
  if (values.help) return { kind: 'help' };
  if (values.version) return { kind: 'version' };

  const [target] = positionals;
  if (!target || positionals.length > 1) return invalid('Tek bir adres verilmelidir');
  const threshold = parseNumber(values.threshold, 0, 100);
  if (threshold === undefined) return invalid('--threshold 0 ile 100 arasında olmalıdır');
  const timeout = parseNumber(values.timeout, 1, 600);
  if (timeout === undefined) return invalid('--timeout 1 ile 600 saniye arasında olmalıdır');
  if (!isFormat(values.format))
    return invalid(`--format şunlardan biri olmalıdır: ${outputFormats.join(', ')}`);
  if (!isLocale(values.locale)) return invalid('--locale tr ya da en olmalıdır');
  const url = normalizeTarget(target);
  if (!URL.canParse(url)) return invalid(`Geçerli bir adres değil: ${target}`);

  return {
    kind: 'scan',
    options: {
      url,
      threshold,
      format: values.format,
      output: values.output,
      locale: values.locale,
      timeoutMs: timeout * 1000,
      colorScheme: values.dark ? 'dark' : 'light',
    },
  };
};

export const usage = `a11y-lens <adres> [seçenekler]

  --threshold <0-100>        skor daha düşükse 1 koduyla çıkar
  --format <text|json|html>  çıktı biçimi
  --output, -o <dosya>       raporu dosyaya yazar
  --locale <tr|en>           rapor dili, varsayılan tr
  --timeout <saniye>         süre sınırı, varsayılan 60
  --dark                     koyu renk düzeniyle tarar
  --help, -h                 bu yardımı gösterir
  --version, -v              sürümü gösterir
`;
