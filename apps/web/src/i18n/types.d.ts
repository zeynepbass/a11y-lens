import type { Locale } from '@a11y-lens/core';
import type messages from '../messages/tr.json';

declare module 'next-intl' {
  interface AppConfig {
    Locale: Locale;
    Messages: typeof messages;
  }
}
