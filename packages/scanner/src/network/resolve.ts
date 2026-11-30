import { lookup } from 'node:dns/promises';
import { isIpAddress, isPrivateAddress } from '@a11y-lens/core';
import { ScanError } from '../errors';

export type AddressResolver = (hostname: string) => Promise<readonly string[]>;

export const systemResolver: AddressResolver = async (hostname) => {
  const records = await lookup(hostname, { all: true, order: 'ipv4first' });
  return records.map((record) => record.address);
};

const bareHost = (hostname: string): string => hostname.replace(/^\[|\]$/g, '');

const lookupAddresses = async (
  host: string,
  resolver: AddressResolver,
): Promise<readonly string[]> => {
  if (isIpAddress(host)) return [host];
  try {
    return await resolver(host);
  } catch (error) {
    throw new ScanError('unreachable', { cause: error });
  }
};

export const resolvePublicAddress = async (
  hostname: string,
  resolver: AddressResolver,
): Promise<string> => {
  const addresses = await lookupAddresses(bareHost(hostname), resolver);
  const [first] = addresses;
  if (first === undefined) throw new ScanError('unreachable');
  if (addresses.some(isPrivateAddress)) throw new ScanError('blocked-url');
  return first;
};
