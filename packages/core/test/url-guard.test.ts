import { describe, expect, it } from 'vitest';
import {
  checkUrl,
  isAllowedPort,
  isBlockedHostname,
  isIpAddress,
  isPrivateAddress,
  normalizeUrlInput,
} from '../src';

describe('isPrivateAddress', () => {
  it.each([
    '0.0.0.0',
    '10.0.0.1',
    '10.255.255.255',
    '100.64.0.1',
    '127.0.0.1',
    '127.255.255.254',
    '169.254.169.254',
    '172.16.0.1',
    '172.31.255.255',
    '192.168.1.1',
    '198.18.0.1',
    '224.0.0.1',
    '255.255.255.255',
    '::',
    '::1',
    '[::1]',
    'fc00::1',
    'fd12:3456::1',
    'fe80::1',
    'fe80::1%en0',
    'ff02::1',
    '::ffff:127.0.0.1',
    '::ffff:7f00:1',
    '::ffff:10.0.0.1',
    '64:ff9b::7f00:1',
    '2002:7f00:1::',
    '2001:db8::1',
    '2001::1',
    'not-an-address',
    '1:2:3',
    '1::2::3',
    'gggg::1',
    '::ffff:999.1.1.1',
  ])('blocks %s', (address) => {
    expect(isPrivateAddress(address)).toBe(true);
  });

  it.each([
    '8.8.8.8',
    '1.1.1.1',
    '172.15.255.255',
    '172.32.0.1',
    '192.167.255.255',
    '100.63.255.255',
    '2606:4700:4700::1111',
    '2a00:1450:4017:80f::200e',
    '::ffff:8.8.8.8',
    '64:ff9b::808:808',
  ])('allows %s', (address) => {
    expect(isPrivateAddress(address)).toBe(false);
  });
});

describe('isIpAddress', () => {
  it('distinguishes addresses from names', () => {
    expect(isIpAddress('8.8.8.8')).toBe(true);
    expect(isIpAddress('[2606:4700::1]')).toBe(true);
    expect(isIpAddress('example.com')).toBe(false);
    expect(isIpAddress('256.1.1.1')).toBe(false);
  });
});

describe('isBlockedHostname', () => {
  it.each([
    'localhost',
    'LOCALHOST.',
    'app.localhost',
    'printer.local',
    'metadata.google.internal',
    'router.lan',
    'intranet',
    '10.0.0.5',
  ])('blocks %s', (host) => {
    expect(isBlockedHostname(host)).toBe(true);
  });

  it('allows public names', () => {
    expect(isBlockedHostname('www.w3.org')).toBe(false);
  });
});

describe('checkUrl', () => {
  it.each([
    ['', 'invalid'],
    ['https://', 'invalid'],
    ['http://exa mple.com', 'invalid'],
    ['ftp://example.com', 'scheme'],
    ['file:///etc/passwd', 'scheme'],
    ['javascript:alert(1)', 'scheme'],
    ['https://user:pass@example.com', 'credentials'],
    ['http://localhost:3000', 'private'],
    ['http://127.0.0.1', 'private'],
    ['http://2130706433', 'private'],
    ['http://0x7f.1', 'private'],
    ['http://017700000001', 'private'],
    ['http://[::1]/', 'private'],
    ['http://[::ffff:169.254.169.254]/', 'private'],
    ['http://169.254.169.254/latest/meta-data', 'private'],
    ['https://example.com:22', 'port'],
    ['https://example.com:6379', 'port'],
  ])('rejects %s as %s', (input, reason) => {
    expect(checkUrl(input)).toEqual({ ok: false, reason });
  });

  it.each([
    ['example.com', 'https://example.com/'],
    ['  https://example.com/a?b=c ', 'https://example.com/a?b=c'],
    ['http://example.com:8080/', 'http://example.com:8080/'],
    ['example.com:8443/x', 'https://example.com:8443/x'],
  ])('accepts %s', (input, href) => {
    const result = checkUrl(input);
    expect(result.ok && result.url.href).toBe(href);
  });

  it('exposes the helpers it relies on', () => {
    expect(isAllowedPort('443')).toBe(true);
    expect(isAllowedPort('25')).toBe(false);
    expect(normalizeUrlInput('w3.org')).toBe('https://w3.org');
  });
});
