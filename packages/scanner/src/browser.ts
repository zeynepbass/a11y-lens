import { chromium, type Browser } from 'playwright-core';

export type BrowserOptions = Readonly<{ proxyUrl: string | undefined }>;

const isServerless = (): boolean =>
  process.env.A11Y_LENS_BROWSER === 'serverless' ||
  process.env.VERCEL === '1' ||
  process.env.AWS_LAMBDA_FUNCTION_NAME !== undefined;

const networkArguments = [
  '--force-webrtc-ip-handling-policy=disable_non_proxied_udp',
  '--disable-quic',
  '--disable-background-networking',
];

const launchServerless = async (): Promise<
  Pick<Parameters<typeof chromium.launch>[0] & object, 'args' | 'executablePath'>
> => {
  const { default: serverlessChromium } = await import('@sparticuz/chromium');
  return {
    args: serverlessChromium.args,
    executablePath: await serverlessChromium.executablePath(),
  };
};

export const launchBrowser = async ({ proxyUrl }: BrowserOptions): Promise<Browser> => {
  const base = isServerless() ? await launchServerless() : { args: [] };
  return chromium.launch({
    ...base,
    args: [...(base.args ?? []), ...networkArguments],
    headless: true,
    ...(proxyUrl ? { proxy: { server: proxyUrl } } : {}),
  });
};
