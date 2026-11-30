import {
  createServer,
  request as httpRequest,
  type IncomingMessage,
  type ServerResponse,
} from 'node:http';
import { connect, type AddressInfo, type Socket } from 'node:net';
import { Transform, type Duplex } from 'node:stream';
import { checkUrl } from '@a11y-lens/core';
import { ScanError } from '../errors';
import { resolvePublicAddress, systemResolver, type AddressResolver } from './resolve';

export type VirtualFile = Readonly<{ contentType: string; body: Buffer }>;
export type VirtualHosts = Readonly<Record<string, (path: string) => VirtualFile | undefined>>;

export type Endpoint = Readonly<{ host: string; port: number }>;
export type Dial = (endpoint: Endpoint) => Endpoint;

export type GuardedProxyOptions = Readonly<{
  maxBytes: number;
  resolver?: AddressResolver;
  virtualHosts?: VirtualHosts;
  dial?: Dial;
}>;

export type GuardedProxy = Readonly<{
  url: string;
  wasBlocked: (hostname: string) => boolean;
  exceededLimit: () => boolean;
  close: () => Promise<void>;
}>;

const connectTimeoutMs = 10_000;

const removeHopByHop = (headers: IncomingMessage['headers']): IncomingMessage['headers'] => {
  const connectionTokens = String(headers.connection ?? '')
    .split(',')
    .map((token) => token.trim().toLowerCase());
  const dropped = new Set([
    'connection',
    'proxy-connection',
    'proxy-authorization',
    'keep-alive',
    'te',
    'trailer',
    'upgrade',
    ...connectionTokens,
  ]);
  return Object.fromEntries(Object.entries(headers).filter(([name]) => !dropped.has(name)));
};

export const createGuardedProxy = async ({
  maxBytes,
  resolver = systemResolver,
  virtualHosts = {},
  dial = (endpoint) => endpoint,
}: GuardedProxyOptions): Promise<GuardedProxy> => {
  const blocked = new Set<string>();
  const sockets = new Set<Duplex>();
  let transferred = 0;
  let exceeded = false;

  const track = <Stream extends Duplex>(stream: Stream): Stream => {
    sockets.add(stream);
    stream.once('close', () => sockets.delete(stream));
    stream.on('error', () => stream.destroy());
    return stream;
  };

  const destroyAll = (): void => {
    for (const socket of sockets) socket.destroy();
  };

  const createMeter = (): Transform =>
    track(
      new Transform({
        transform: (chunk: Buffer, _encoding, done) => {
          transferred += chunk.length;
          if (transferred > maxBytes) {
            exceeded = true;
            destroyAll();
            return;
          }
          done(null, chunk);
        },
      }),
    );

  const authorize = async (url: URL): Promise<string> => {
    const check = checkUrl(url.href);
    if (!check.ok) {
      blocked.add(url.hostname);
      throw new ScanError('blocked-url');
    }
    try {
      return await resolvePublicAddress(url.hostname, resolver);
    } catch (error) {
      if (error instanceof ScanError && error.code === 'blocked-url') blocked.add(url.hostname);
      throw error;
    }
  };

  const serveVirtual = (url: URL, response: ServerResponse): boolean => {
    const host = virtualHosts[url.hostname];
    if (!host) return false;
    const file = host(url.pathname);
    if (!file) {
      response.writeHead(404).end();
      return true;
    }
    response.writeHead(200, { 'content-type': file.contentType }).end(file.body);
    return true;
  };

  const forward = async (request: IncomingMessage, response: ServerResponse): Promise<void> => {
    if (!request.url || !URL.canParse(request.url)) {
      response.writeHead(400).end();
      return;
    }
    const url = new URL(request.url);
    if (url.protocol !== 'http:') throw new ScanError('blocked-url');
    if (serveVirtual(url, response)) return;
    const address = await authorize(url);
    const upstream = httpRequest(
      {
        ...dial({ host: address, port: Number(url.port || 80) }),
        method: request.method,
        path: `${url.pathname}${url.search}`,
        headers: { ...removeHopByHop(request.headers), host: url.host },
        timeout: connectTimeoutMs,
      },
      (reply) => {
        response.writeHead(reply.statusCode ?? 502, removeHopByHop(reply.headers));
        reply.pipe(createMeter()).pipe(response);
        reply.on('error', () => response.destroy());
      },
    );
    upstream.on('timeout', () => upstream.destroy());
    upstream.on('error', () => response.destroy());
    response.on('close', () => upstream.destroy());
    request.pipe(upstream);
  };

  const tunnel = async (request: IncomingMessage, client: Duplex, head: Buffer): Promise<void> => {
    const target = `https://${request.url ?? ''}`;
    if (!URL.canParse(target)) throw new ScanError('blocked-url');
    const url = new URL(target);
    const address = await authorize(url);
    const server: Socket = track(connect(dial({ host: address, port: Number(url.port || 443) })));
    server.setTimeout(connectTimeoutMs, () => server.destroy());
    server.once('connect', () => {
      server.setTimeout(0);
      client.write('HTTP/1.1 200 Connection Established\r\n\r\n');
      if (head.length > 0) server.write(head);
      server.pipe(createMeter()).pipe(client);
      client.pipe(server);
    });
    server.once('close', () => client.destroy());
    client.once('close', () => server.destroy());
  };

  const server = createServer((request, response) => {
    forward(request, response).catch(() => response.destroy());
  });
  server.on('connection', track);
  server.on('connect', (request: IncomingMessage, client: Duplex, head: Buffer) => {
    track(client);
    tunnel(request, client, head).catch(() => client.destroy());
  });

  await new Promise<void>((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  const { port } = server.address() as AddressInfo;

  return {
    url: `http://127.0.0.1:${port}`,
    wasBlocked: (hostname) => blocked.has(hostname),
    exceededLimit: () => exceeded,
    close: () =>
      new Promise((resolve) => {
        destroyAll();
        server.close(() => resolve());
      }),
  };
};
