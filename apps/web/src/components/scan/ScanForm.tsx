'use client';

import { checkUrl, type UrlRejection } from '@a11y-lens/core';
import { Button, TextField } from '@a11y-lens/ui';
import { useTranslations } from 'next-intl';
import { useRef, useState, type FormEvent } from 'react';
import { useStartScan } from './scan-context';

export const ScanForm = () => {
  const translate = useTranslations('home');
  const start = useStartScan();
  const [value, setValue] = useState('');
  const [rejection, setRejection] = useState<UrlRejection | undefined>();
  const form = useRef<HTMLFormElement>(null);

  const submit = (event: FormEvent): void => {
    event.preventDefault();
    const check = checkUrl(value);
    if (!check.ok) {
      setRejection(check.reason);
      form.current?.querySelector('input')?.focus();
      return;
    }
    start({ url: check.url.href }, check.url.href);
  };

  const change = (next: string): void => {
    setValue(next);
    setRejection(undefined);
  };

  return (
    <section className="pt-6 lg:pt-14">
      <h1 className="max-w-[15ch] text-[length:var(--text-display)] font-bold tracking-tight">
        {translate('title')}
      </h1>
      <p className="mt-6 max-w-[58ch] text-xl">{translate('lead')}</p>
      <form ref={form} noValidate onSubmit={submit} className="mt-10 max-w-4xl">
        <div className="grid items-start gap-4 md:grid-cols-[1fr_auto]">
          <TextField
            label={translate('field')}
            hint={translate('hint')}
            error={rejection ? translate(`errors.${rejection}`) : undefined}
            name="url"
            type="url"
            inputMode="url"
            autoComplete="url"
            placeholder="https://"
            value={value}
            onChange={(event) => change(event.target.value)}
          />
          <Button type="submit" variant="primary" className="min-h-14 text-lg md:mt-9">
            {translate('submit')}
          </Button>
        </div>
      </form>
      <div className="mt-2 flex flex-wrap items-center gap-4">
        <p>{translate('or')}</p>
        <Button onClick={() => start({ fixture: 'shop' }, 'fixtures/shop.html')}>
          {translate('demo')}
        </Button>
      </div>
    </section>
  );
};
