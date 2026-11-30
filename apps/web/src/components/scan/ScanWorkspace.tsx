'use client';

import type { ScanRequest } from '@a11y-lens/core';
import { useState, type ReactNode } from 'react';
import { ScanFailure } from '@/client/scan-stream';
import { useRouter } from '@/i18n/navigation';
import { ScanContext } from './scan-context';
import { ScanErrorPanel } from './ScanErrorPanel';
import { ScanForm } from './ScanForm';
import { ScanProgress } from './ScanProgress';
import { useScan } from './use-scan';

type Target = Readonly<{ request: ScanRequest; label: string }>;

const toFailure = (error: Error): ScanFailure =>
  error instanceof ScanFailure ? error : new ScanFailure('unknown');

export const ScanWorkspace = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const [target, setTarget] = useState<Target | undefined>();
  const scan = useScan((report) => router.push(`/report?id=${report.id}`));

  const start = (request: ScanRequest, label: string): void => {
    setTarget({ request, label });
    scan.mutate(request);
  };

  const label = target?.label ?? '';

  if (scan.isPending || scan.isSuccess) {
    return <ScanProgress target={label} onCancel={scan.cancel} />;
  }

  if (scan.isError) {
    return (
      <ScanErrorPanel
        failure={toFailure(scan.error)}
        target={label}
        onRetry={() => target && start(target.request, target.label)}
        onBack={scan.cancel}
      />
    );
  }

  return (
    <ScanContext value={start}>
      <ScanForm />
      {children}
    </ScanContext>
  );
};
