'use client';

import { fromShareHash, type Report } from '@a11y-lens/core';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import { useSyncExternalStore } from 'react';
import { loadReport } from '@/client/report-storage';

const subscribeToHash = (listener: () => void): (() => void) => {
  window.addEventListener('hashchange', listener);
  return () => window.removeEventListener('hashchange', listener);
};

const readHash = (): string => window.location.hash;
const serverHash = (): string => '';

export const useReport = () => {
  const id = useSearchParams().get('id');
  const hash = useSyncExternalStore(subscribeToHash, readHash, serverHash);
  return useQuery<Report | null>({
    queryKey: ['report', id, hash],
    queryFn: () => (id ? loadReport(id) : (fromShareHash(hash) ?? null)),
  });
};
