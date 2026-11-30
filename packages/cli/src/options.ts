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
    return invalid(error instanceof Error ? error.message : 'Invalid arguments');
  }
  const { values, positionals } = parsed;
  if (values.help) return { kind: 'help' };
  if (values.version) return { kind: 'version' };

  const [target] = positionals;
  if (!target || positionals.length > 1) return invalid('Exactly one URL is required');
  const threshold = parseNumber(values.threshold, 0, 100);
  if (threshold === undefined) return invalid('--threshold must be between 0 and 100');
  const timeout = parseNumber(values.timeout, 1, 600);
  if (timeout === undefined) return invalid('--timeout must be between 1 and 600 seconds');
  if (!isFormat(values.format))
    return invalid(`--format must be one of ${outputFormats.join(', ')}`);
  if (!isLocale(values.locale)) return invalid('--locale must be tr or en');
  const url = normalizeTarget(target);
  if (!URL.canParse(url)) return invalid(`Not a valid URL: ${target}`);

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

export const usage = `a11y-lens <url> [options]

  --threshold <0-100>     exit with code 1 when the score is lower
  --format <text|json|html>
  --output, -o <file>     write the report to a file
  --locale <tr|en>        language of the report
  --timeout <seconds>     time limit, 60 by default
  --dark                  scan with the dark color scheme
  --help, -h
  --version, -v
`;
