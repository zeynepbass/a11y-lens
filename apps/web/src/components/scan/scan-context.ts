'use client';

import type { ScanRequest } from '@a11y-lens/core';
import { createContext, useContext } from 'react';

export type StartScan = (request: ScanRequest, label: string) => void;

export const ScanContext = createContext<StartScan>(() => undefined);

export const useStartScan = (): StartScan => useContext(ScanContext);
