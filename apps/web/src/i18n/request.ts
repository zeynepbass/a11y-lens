import { getRequestConfig } from 'next-intl/server';
import messages from '../messages/tr.json';

export default getRequestConfig(() => ({ locale: 'tr', messages, timeZone: 'Europe/Istanbul' }));
