import { scanRequestSchema, type ScanEvent } from '@a11y-lens/core';
import { clientKey, consumeQuota, runScan } from '@/server/scan-service';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const maximumBodyLength = 4096;

const encode = (event: ScanEvent): string => `${JSON.stringify(event)}\n`;

const single = (event: ScanEvent, status: number, headers: HeadersInit = {}): Response =>
  new Response(encode(event), {
    status,
    headers: { 'content-type': 'application/x-ndjson', ...headers },
  });

const readBody = async (request: Request): Promise<unknown> => {
  const text = await request.text();
  if (text.length > maximumBodyLength) return undefined;
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
};

export const POST = async (request: Request): Promise<Response> => {
  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    return single({ type: 'error', code: 'invalid-url' }, 415);
  }
  const parsed = scanRequestSchema.safeParse(await readBody(request));
  if (!parsed.success) return single({ type: 'error', code: 'invalid-url' }, 400);

  const quota = consumeQuota(clientKey(request.headers));
  if (!quota.allowed) {
    return single(
      { type: 'error', code: 'rate-limited', retryAfterSeconds: quota.retryAfterSeconds },
      429,
      { 'retry-after': String(quota.retryAfterSeconds) },
    );
  }

  const controller = new AbortController();
  request.signal.addEventListener('abort', () => controller.abort(), { once: true });

  const stream = new ReadableStream<Uint8Array>({
    start: async (sink) => {
      const encoder = new TextEncoder();
      const emit = (event: ScanEvent): void => {
        if (!controller.signal.aborted) sink.enqueue(encoder.encode(encode(event)));
      };
      await runScan(parsed.data, controller.signal, emit);
      if (!controller.signal.aborted) sink.close();
    },
    cancel: () => controller.abort(),
  });

  return new Response(stream, {
    headers: {
      'content-type': 'application/x-ndjson',
      'cache-control': 'no-store, no-transform',
      'x-accel-buffering': 'no',
    },
  });
};
