export type UrlRejection = 'invalid' | 'scheme' | 'credentials' | 'port' | 'private';

export type UrlCheck =
  Readonly<{ ok: true; url: URL }> | Readonly<{ ok: false; reason: UrlRejection }>;

const allowedPorts = new Set(['', '80', '443', '8080', '8443']);
const blockedSuffixes = ['.localhost', '.local', '.internal', '.lan', '.home.arpa', '.intranet'];

const parseIpv4 = (host: string): number | undefined => {
  const parts = host.split('.');
  if (parts.length !== 4) return undefined;
  let value = 0;
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return undefined;
    const octet = Number(part);
    if (octet > 255) return undefined;
    value = value * 256 + octet;
  }
  return value;
};

type Range = readonly [base: string, prefix: number];

const blockedIpv4Ranges: readonly Range[] = [
  ['0.0.0.0', 8],
  ['10.0.0.0', 8],
  ['100.64.0.0', 10],
  ['127.0.0.0', 8],
  ['169.254.0.0', 16],
  ['172.16.0.0', 12],
  ['192.0.0.0', 24],
  ['192.0.2.0', 24],
  ['192.88.99.0', 24],
  ['192.168.0.0', 16],
  ['198.18.0.0', 15],
  ['198.51.100.0', 24],
  ['203.0.113.0', 24],
  ['224.0.0.0', 4],
  ['240.0.0.0', 4],
];

const isBlockedIpv4 = (value: number): boolean =>
  blockedIpv4Ranges.some(([base, prefix]) => {
    const size = 2 ** (32 - prefix);
    return Math.floor(value / size) === Math.floor((parseIpv4(base) ?? 0) / size);
  });

const expandEmbeddedIpv4 = (host: string): string | undefined => {
  const lastColon = host.lastIndexOf(':');
  const tail = host.slice(lastColon + 1);
  if (!tail.includes('.')) return host;
  const value = parseIpv4(tail);
  if (value === undefined) return undefined;
  const high = Math.floor(value / 65536).toString(16);
  const low = (value % 65536).toString(16);
  return `${host.slice(0, lastColon + 1)}${high}:${low}`;
};

const parseIpv6 = (host: string): number[] | undefined => {
  const unscoped = host.split('%')[0] ?? '';
  const expanded = expandEmbeddedIpv4(unscoped);
  if (expanded === undefined || !expanded.includes(':')) return undefined;
  const halves = expanded.split('::');
  if (halves.length > 2) return undefined;
  const toGroups = (part: string | undefined): string[] => (part ? part.split(':') : []);
  const head = toGroups(halves[0]);
  const tail = toGroups(halves[1]);
  const missing = 8 - head.length - tail.length;
  if (halves.length === 2 ? missing < 1 : missing !== 0) return undefined;
  const filler = halves.length === 2 ? Array.from({ length: missing }, () => '0') : [];
  const groups = [...head, ...filler, ...tail];
  if (!groups.every((group) => /^[0-9a-f]{1,4}$/i.test(group))) return undefined;
  return groups.map((group) => Number.parseInt(group, 16));
};

const embeddedIpv4 = (groups: readonly number[], offset: number): number =>
  (groups[offset] ?? 0) * 65536 + (groups[offset + 1] ?? 0);

const isBlockedIpv6 = (groups: readonly number[]): boolean => {
  const first = groups[0] ?? 0;
  const second = groups[1] ?? 0;
  const zeros = (count: number): boolean => groups.slice(0, count).every((group) => group === 0);
  if (zeros(6)) return true;
  if (zeros(5) && groups[5] === 0xffff) return isBlockedIpv4(embeddedIpv4(groups, 6));
  if (first === 0x64 && second === 0xff9b) return isBlockedIpv4(embeddedIpv4(groups, 6));
  if (first === 0x2002) return isBlockedIpv4(embeddedIpv4(groups, 1));
  if (first === 0x2001 && second < 0x200) return true;
  if (first === 0x2001 && second === 0xdb8) return true;
  const isGlobalUnicast = first >= 0x2000 && first <= 0x3fff;
  return !isGlobalUnicast;
};

const stripBrackets = (host: string): string => host.replace(/^\[|\]$/g, '');

export const isIpAddress = (host: string): boolean => {
  const bare = stripBrackets(host);
  return parseIpv4(bare) !== undefined || parseIpv6(bare) !== undefined;
};

export const isPrivateAddress = (address: string): boolean => {
  const bare = stripBrackets(address);
  const ipv4 = parseIpv4(bare);
  if (ipv4 !== undefined) return isBlockedIpv4(ipv4);
  const ipv6 = parseIpv6(bare);
  return ipv6 === undefined || isBlockedIpv6(ipv6);
};

export const isBlockedHostname = (hostname: string): boolean => {
  const host = hostname.toLowerCase().replace(/\.$/, '');
  if (isIpAddress(host)) return isPrivateAddress(host);
  if (host === 'localhost' || !host.includes('.')) return true;
  return blockedSuffixes.some((suffix) => host.endsWith(suffix));
};

export const isAllowedPort = (port: string): boolean => allowedPorts.has(port);

export const normalizeUrlInput = (input: string): string => {
  const trimmed = input.trim();
  return /^[a-z][a-z\d+.-]*:/i.test(trimmed) && !/^[^/:]+:\d+(\/|$)/.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
};

export const checkUrl = (input: string): UrlCheck => {
  const candidate = normalizeUrlInput(input);
  if (candidate === 'https://' || !URL.canParse(candidate)) return { ok: false, reason: 'invalid' };
  const url = new URL(candidate);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return { ok: false, reason: 'scheme' };
  if (url.username !== '' || url.password !== '') return { ok: false, reason: 'credentials' };
  if (isBlockedHostname(url.hostname)) return { ok: false, reason: 'private' };
  if (!isAllowedPort(url.port)) return { ok: false, reason: 'port' };
  return { ok: true, url };
};
