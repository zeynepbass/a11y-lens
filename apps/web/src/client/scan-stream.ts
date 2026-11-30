import {
  scanEventSchema,
  type Report,
  type ScanErrorCode,
  type ScanEvent,
  type ScanRequest,
  type ScanStep,
} from '@a11y-lens/core';

export class ScanFailure extends Error {
  readonly code: ScanErrorCode;
  readonly retryAfterSeconds: number;

  constructor(code: ScanErrorCode, retryAfterSeconds = 0) {
    super(code);
    this.name = 'ScanFailure';
    this.code = code;
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

const parseEvent = (line: string): ScanEvent | undefined => {
  try {
    const parsed = scanEventSchema.safeParse(JSON.parse(line));
    return parsed.success ? parsed.data : undefined;
  } catch {
    return undefined;
  }
};

async function* readLines(body: ReadableStream<Uint8Array>): AsyncGenerator<string> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() ?? '';
    yield* lines;
  }
  if (buffer !== '') yield buffer;
}

const send = async (request: ScanRequest, signal: AbortSignal): Promise<Response> => {
  try {
    return await fetch('/api/scan', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(request),
      signal,
    });
  } catch (error) {
    if (signal.aborted) throw error;
    throw new ScanFailure('unknown');
  }
};

export const requestScan = async (
  request: ScanRequest,
  signal: AbortSignal,
  onStep: (step: ScanStep) => void,
): Promise<Report> => {
  const response = await send(request, signal);
  if (!response.body) throw new ScanFailure('unknown');
  for await (const line of readLines(response.body)) {
    const event = parseEvent(line);
    if (event?.type === 'progress') onStep(event.step);
    if (event?.type === 'result') return event.report;
    if (event?.type === 'error') throw new ScanFailure(event.code, event.retryAfterSeconds);
  }
  throw new ScanFailure('timeout');
};
