import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from 'next';

const isDevelopment = process.env.NODE_ENV === 'development';

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDevelopment ? ' ws:' : ''}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const config: NextConfig = {
  poweredByHeader: false,
  transpilePackages: [
    '@a11y-lens/core',
    '@a11y-lens/fixtures',
    '@a11y-lens/scanner',
    '@a11y-lens/ui',
  ],
  serverExternalPackages: ['@sparticuz/chromium', 'axe-core', 'playwright-core'],
  outputFileTracingIncludes: {
    '/api/scan': [
      './node_modules/@sparticuz/chromium/bin/**',
      './node_modules/playwright-core/**/*.json',
      './node_modules/axe-core/axe.min.js',
    ],
  },
  images: { unoptimized: true },
  compiler: { removeConsole: true },
  headers: async () => [{ source: '/:path*', headers: securityHeaders }],
};

export default createNextIntlPlugin('./src/i18n/request.ts')(config);
