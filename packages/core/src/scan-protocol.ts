import { z } from 'zod';
import { reportSchema } from './report';

export const scanSteps = [
  'launching',
  'opening',
  'rules',
  'structure',
  'keyboard',
  'screenshots',
  'scoring',
] as const;

export type ScanStep = (typeof scanSteps)[number];

export const scanErrorCodes = [
  'invalid-url',
  'blocked-url',
  'unreachable',
  'timeout',
  'too-large',
  'not-html',
  'rate-limited',
  'busy',
  'unknown',
] as const;

export type ScanErrorCode = (typeof scanErrorCodes)[number];

export const scanEventSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('progress'), step: z.enum(scanSteps) }),
  z.object({ type: z.literal('result'), report: reportSchema }),
  z.object({
    type: z.literal('error'),
    code: z.enum(scanErrorCodes),
    retryAfterSeconds: z.number().optional(),
  }),
]);

export type ScanEvent = z.infer<typeof scanEventSchema>;

export const scanRequestSchema = z.union([
  z.object({ url: z.string().min(1).max(2048) }).strict(),
  z.object({ fixture: z.string().regex(/^[a-z-]{1,40}$/) }).strict(),
]);

export type ScanRequest = z.infer<typeof scanRequestSchema>;
