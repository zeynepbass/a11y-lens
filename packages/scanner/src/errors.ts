import type { ScanErrorCode } from '@a11y-lens/core';

export class ScanError extends Error {
  readonly code: ScanErrorCode;

  constructor(code: ScanErrorCode, options?: ErrorOptions) {
    super(code, options);
    this.name = 'ScanError';
    this.code = code;
  }
}

export const toScanError = (error: unknown): ScanError => {
  if (error instanceof ScanError) return error;
  const message = error instanceof Error ? error.message : '';
  if (/Timeout .* exceeded/.test(message)) return new ScanError('timeout', { cause: error });
  if (/net::ERR_/.test(message)) return new ScanError('unreachable', { cause: error });
  return new ScanError('unknown', { cause: error });
};
