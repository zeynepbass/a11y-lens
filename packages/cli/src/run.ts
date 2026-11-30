import type { Report } from '@a11y-lens/core';
import { toScanError, type ScanOptions } from '@a11y-lens/scanner';
import { formatReport } from './format';
import { parseCommand, usage } from './options';

export type CliEnvironment = Readonly<{
  version: string;
  scan: (options: ScanOptions) => Promise<Report>;
  writeOut: (text: string) => void;
  writeError: (text: string) => void;
  writeFile: (path: string, text: string) => Promise<void>;
}>;

export const exitCodes = { success: 0, belowThreshold: 1, failure: 2 } as const;

const describeFailure = (error: unknown): string => {
  const failure = toScanError(error);
  const cause = failure.cause instanceof Error ? failure.cause.message : '';
  if (cause.includes("Executable doesn't exist")) {
    return 'Chromium kurulu değil. Şu komutu çalıştırın: npx playwright-core install chromium';
  }
  const detail = cause.split('\n')[0];
  return detail
    ? `Tarama başarısız (${failure.code}): ${detail}`
    : `Tarama başarısız (${failure.code})`;
};

export const runCli = async (
  argv: readonly string[],
  environment: CliEnvironment,
): Promise<number> => {
  const { writeOut, writeError } = environment;
  const command = parseCommand(argv);
  if (command.kind === 'help') {
    writeOut(usage);
    return exitCodes.success;
  }
  if (command.kind === 'version') {
    writeOut(`${environment.version}\n`);
    return exitCodes.success;
  }
  if (command.kind === 'invalid') {
    writeError(`${command.message}\n\n${usage}`);
    return exitCodes.failure;
  }

  const { options } = command;
  try {
    const report = await environment.scan({
      url: options.url,
      source: 'cli',
      network: 'open',
      timeoutMs: options.timeoutMs,
      colorScheme: options.colorScheme,
      screenshots: options.format !== 'text',
    });
    const text = formatReport(report, options.format, options.locale);
    if (options.output === undefined) writeOut(text);
    else {
      await environment.writeFile(options.output, text);
      writeOut(`${report.score.value}/100 ${options.output}\n`);
    }
    if (report.score.value >= options.threshold) return exitCodes.success;
    writeError(`Skor ${report.score.value}, eşik olan ${options.threshold} değerinin altında\n`);
    return exitCodes.belowThreshold;
  } catch (error) {
    writeError(`${describeFailure(error)}\n`);
    return exitCodes.failure;
  }
};
