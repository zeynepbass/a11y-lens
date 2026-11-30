'use client';

import type { Report, ScanRequest } from '@a11y-lens/core';
import { useMutation } from '@tanstack/react-query';
import { useRef } from 'react';
import { saveReport } from '@/client/report-storage';
import { requestScan } from '@/client/scan-stream';
import { useScanStore } from '@/client/stores';

export const useScan = (onFinished: (report: Report) => void) => {
  const controller = useRef<AbortController | null>(null);
  const setStep = useScanStore((state) => state.setStep);

  const mutation = useMutation<Report, Error, ScanRequest>({
    mutationFn: async (request) => {
      const current = new AbortController();
      controller.current = current;
      setStep('launching');
      const report = await requestScan(request, current.signal, setStep);
      await saveReport(report);
      return report;
    },
    onSuccess: onFinished,
  });

  const cancel = (): void => {
    controller.current?.abort();
    mutation.reset();
    setStep(undefined);
  };

  return { ...mutation, cancel };
};
