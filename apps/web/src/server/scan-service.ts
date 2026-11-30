import {
  createRateLimiter,
  type ScanErrorCode,
  type ScanEvent,
  type ScanRequest,
} from '@a11y-lens/core';
import { findFixture, fixtureHost, fixtureUrl, readFixtureFile } from '@a11y-lens/fixtures';
import { scan, ScanError, toScanError } from '@a11y-lens/scanner';

const readLimit = (value: string | undefined, fallback: number): number => {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
};

const maximumConcurrentScans = readLimit(process.env.A11Y_LENS_MAX_CONCURRENT, 2);
const requestsPerWindow = readLimit(process.env.A11Y_LENS_RATE_LIMIT, 10);
const windowMs = 5 * 60 * 1000;

const limiter = createRateLimiter({ limit: requestsPerWindow, windowMs });
let activeScans = 0;

export const clientKey = (headers: Headers): string =>
  process.env.VERCEL === '1' ? (headers.get('x-real-ip') ?? 'unknown') : 'local';

export const consumeQuota = (key: string) => limiter.consume(key, Date.now());

const targetOf = (request: ScanRequest): string => {
  if ('url' in request) return request.url;
  const fixture = findFixture(request.fixture);
  if (!fixture) throw new ScanError('invalid-url');
  return fixtureUrl(fixture);
};

const errorEvent = (code: ScanErrorCode): ScanEvent => ({ type: 'error', code });

export const runScan = async (
  request: ScanRequest,
  signal: AbortSignal,
  emit: (event: ScanEvent) => void,
): Promise<void> => {
  if (activeScans >= maximumConcurrentScans) {
    emit(errorEvent('busy'));
    return;
  }
  activeScans += 1;
  try {
    const report = await scan({
      url: targetOf(request),
      source: 'web',
      network: 'guarded',
      signal,
      ...('fixture' in request ? { virtualHosts: { [fixtureHost]: readFixtureFile } } : {}),
      onStep: (step) => emit({ type: 'progress', step }),
    });
    emit({ type: 'result', report });
  } catch (error) {
    emit(errorEvent(toScanError(error).code));
  } finally {
    activeScans -= 1;
  }
};
