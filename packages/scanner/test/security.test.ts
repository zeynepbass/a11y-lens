import { createServer, request, type Server } from 'node:http';
import { connect } from 'node:net';
import type { AddressInfo } from 'node:net';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createGuardedProxy, resolvePublicAddress, scan, ScanError, toScanError } from '../src';

const virtualHosts = {
  'pages.test': (path: string) => {
    const pages: Record<string, string> = {
      '/ok': '<!doctype html><html lang="tr"><title>a</title><main><h1>a</h1></main></html>',
      '/leak':
        '<!doctype html><html lang="tr"><title>a</title><main><h1>a</h1><img alt="Gizli" src="http://169.254.169.254/latest/meta-data"></main></html>',
      '/script-redirect':
        '<!doctype html><html lang="tr"><title>a</title><script>location.href="http://10.0.0.8/admin"</script></html>',
    };
    if (path === '/data') return { contentType: 'application/json', body: Buffer.from('{}') };
    if (path === '/big') {
      return { contentType: 'text/html', body: Buffer.alloc(10, 'a') };
    }
    const body = pages[path];
    return body === undefined
      ? undefined
      : { contentType: 'text/html; charset=utf-8', body: Buffer.from(body) };
  },
};

const codeOf = async (promise: Promise<unknown>): Promise<string> => {
  try {
    await promise;
    return 'resolved';
  } catch (error) {
    return error instanceof ScanError ? error.code : String(error);
  }
};

const guarded = (url: string, extra: Partial<Parameters<typeof scan>[0]> = {}) =>
  scan({ url, source: 'web', network: 'guarded', screenshots: false, virtualHosts, ...extra });

describe('resolvePublicAddress', () => {
  it('returns the first public address', async () => {
    expect(await resolvePublicAddress('example.com', async () => ['93.184.216.34'])).toBe(
      '93.184.216.34',
    );
    expect(await resolvePublicAddress('[2606:4700::1]', async () => [])).toBe('2606:4700::1');
  });

  it('rejects names that resolve to any private address', async () => {
    const resolver = async () => ['93.184.216.34', '10.0.0.1'];
    expect(await codeOf(resolvePublicAddress('rebind.example', resolver))).toBe('blocked-url');
  });

  it('reports names that do not resolve', async () => {
    const failing = () => Promise.reject(new Error('ENOTFOUND'));
    expect(await codeOf(resolvePublicAddress('missing.example', failing))).toBe('unreachable');
    expect(await codeOf(resolvePublicAddress('empty.example', async () => []))).toBe('unreachable');
  });
});

describe('scan url policy', () => {
  it.each([
    ['nonsense', 'invalid-url'],
    ['file:///etc/passwd', 'invalid-url'],
    ['https://user:secret@example.com', 'invalid-url'],
    ['http://localhost:3000', 'blocked-url'],
    ['http://169.254.169.254/latest/meta-data', 'blocked-url'],
    ['https://example.com:22', 'blocked-url'],
  ])('rejects %s as %s', async (url, code) => {
    expect(await codeOf(guarded(url))).toBe(code);
  });

  it('blocks public names that resolve to private addresses', async () => {
    expect(
      await codeOf(
        guarded('http://intranet.example.com', { resolver: async () => ['192.168.1.4'] }),
      ),
    ).toBe('blocked-url');
    expect(
      await codeOf(guarded('https://intranet.example.com', { resolver: async () => ['fd00::1'] })),
    ).toBe('blocked-url');
  });

  it('keeps scanning when only a subresource is blocked', async () => {
    const report = await guarded('http://pages.test/leak');
    expect(report.title).toBe('a');
  });

  it('never follows a script into a private network', async () => {
    expect(await codeOf(guarded('http://pages.test/script-redirect'))).toBe('blocked-url');
  });

  it('rejects content that is not a page', async () => {
    expect(await codeOf(guarded('http://pages.test/data'))).toBe('not-html');
    expect(await codeOf(guarded('http://pages.test/missing'))).toBe('unreachable');
  });

  it('stops when the deadline passes or the caller aborts', async () => {
    expect(await codeOf(guarded('http://pages.test/ok', { timeoutMs: 1 }))).toBe('timeout');
    expect(await codeOf(guarded('http://pages.test/ok', { signal: AbortSignal.timeout(5) }))).toBe(
      'timeout',
    );
  });
});

describe('guarded proxy', () => {
  let origin: Server;
  let originPort: number;

  beforeAll(async () => {
    origin = createServer((incoming, response) => {
      if (incoming.url === '/redirect') {
        response.writeHead(302, { location: 'http://127.0.0.1:1/' }).end();
        return;
      }
      response.writeHead(200, { 'content-type': 'text/html', connection: 'x-private' });
      response.end('x'.repeat(5000));
    });
    await new Promise<void>((resolve) => origin.listen(0, '127.0.0.1', resolve));
    originPort = (origin.address() as AddressInfo).port;
  });

  afterAll(() => {
    origin.close();
  });

  const fetchThrough = (proxyUrl: string, url: string): Promise<number | 'failed'> =>
    new Promise((resolve) => {
      const target = new URL(proxyUrl);
      const outgoing = request(
        { host: target.hostname, port: target.port, path: url, headers: { connection: 'close' } },
        (reply) => {
          reply.resume();
          reply.on('end', () => resolve(reply.statusCode ?? 0));
          reply.on('error', () => resolve('failed'));
        },
      );
      outgoing.on('error', () => resolve('failed'));
      outgoing.end();
    });

  const connectThrough = (proxyUrl: string, authority: string): Promise<string> =>
    new Promise((resolve) => {
      const target = new URL(proxyUrl);
      const socket = connect(Number(target.port), target.hostname, () => {
        socket.write(`CONNECT ${authority} HTTP/1.1\r\nHost: ${authority}\r\n\r\n`);
      });
      let received = '';
      socket.on('data', (chunk) => {
        received += chunk.toString();
        socket.destroy();
      });
      socket.on('error', () => undefined);
      socket.on('close', () => resolve(received));
    });

  it('serves virtual hosts without touching the network', async () => {
    const proxy = await createGuardedProxy({ maxBytes: 1000, virtualHosts });
    expect(await fetchThrough(proxy.url, 'http://pages.test/ok')).toBe(200);
    expect(await fetchThrough(proxy.url, 'http://pages.test/none')).toBe(404);
    expect(await fetchThrough(proxy.url, '/relative')).toBe(400);
    expect(await fetchThrough(proxy.url, 'ftp://example.com/')).toBe('failed');
    await proxy.close();
  });

  it('refuses private targets and remembers them', async () => {
    const proxy = await createGuardedProxy({ maxBytes: 1000 });
    expect(await fetchThrough(proxy.url, `http://127.0.0.1:${originPort}/`)).toBe('failed');
    expect(await connectThrough(proxy.url, '10.0.0.1:443')).toBe('');
    expect(await connectThrough(proxy.url, '%%%')).toBe('');
    expect(proxy.wasBlocked('127.0.0.1')).toBe(true);
    expect(proxy.wasBlocked('10.0.0.1')).toBe(true);
    expect(proxy.wasBlocked('example.com')).toBe(false);
    await proxy.close();
  });

  const reachOrigin = {
    resolver: async () => ['93.184.216.34'],
    dial: () => ({ host: '127.0.0.1', port: originPort }),
  };

  it('forwards vetted requests and hands redirects back for another check', async () => {
    const proxy = await createGuardedProxy({ maxBytes: 100_000, ...reachOrigin });
    expect(await fetchThrough(proxy.url, 'http://example.com/')).toBe(200);
    expect(await fetchThrough(proxy.url, 'http://example.com/redirect')).toBe(302);
    expect(await fetchThrough(proxy.url, 'http://127.0.0.1:1/')).toBe('failed');
    expect(await connectThrough(proxy.url, 'example.com:443')).toContain('200 Connection');
    await proxy.close();
  });

  it('cuts the connection at the byte limit', async () => {
    const proxy = await createGuardedProxy({ maxBytes: 100, ...reachOrigin });
    expect(await fetchThrough(proxy.url, 'http://example.com/')).toBe('failed');
    expect(proxy.exceededLimit()).toBe(true);
    await proxy.close();
  });

  it('fails cleanly when the target cannot be reached', async () => {
    const proxy = await createGuardedProxy({
      maxBytes: 1000,
      resolver: () => Promise.reject(new Error('ENOTFOUND')),
    });
    expect(await fetchThrough(proxy.url, 'http://missing.example/')).toBe('failed');
    expect(await connectThrough(proxy.url, 'missing.example:443')).toBe('');
    expect(proxy.wasBlocked('missing.example')).toBe(false);
    await proxy.close();
  });
});

describe('toScanError', () => {
  it.each([
    ['page.goto: Timeout 20000ms exceeded.', 'timeout'],
    ['page.goto: net::ERR_NAME_NOT_RESOLVED', 'unreachable'],
    ['something else', 'unknown'],
  ])('%s becomes %s', (message, code) => {
    expect(toScanError(new Error(message)).code).toBe(code);
  });

  it('keeps existing errors', () => {
    const error = new ScanError('busy');
    expect(toScanError(error)).toBe(error);
    expect(toScanError('text').code).toBe('unknown');
  });
});
