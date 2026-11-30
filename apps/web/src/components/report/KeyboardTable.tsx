'use client';

import type { KeyboardAudit } from '@a11y-lens/core';
import { useTranslations } from 'next-intl';
import { flagsOf } from './keyboard-flags';

export const KeyboardTable = ({ keyboard }: { keyboard: KeyboardAudit }) => {
  const translate = useTranslations('keyboard');
  return (
    <div
      className="scroll-region border-0"
      role="region"
      aria-label={translate('table')}
      tabIndex={0}
    >
      <table className="data-table">
        <caption>{translate('table')}</caption>
        <thead>
          <tr>
            <th scope="col">{translate('order')}</th>
            <th scope="col">{translate('element')}</th>
            <th scope="col">{translate('role')}</th>
            <th scope="col">{translate('notes')}</th>
          </tr>
        </thead>
        <tbody>
          {keyboard.stops.map((stop) => {
            const flags = flagsOf(stop, keyboard);
            return (
              <tr key={stop.index}>
                <th scope="row" className="font-mono">
                  {stop.index}
                </th>
                <td>
                  {stop.name || <em>{translate('unnamed')}</em>}
                  <br />
                  <code className="font-mono break-all">{stop.selector}</code>
                </td>
                <td className="font-mono">{stop.role}</td>
                <td>
                  {flags.length === 0
                    ? translate('flags.ok')
                    : flags.map((flag) => translate(`flags.${flag}`)).join(', ')}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
