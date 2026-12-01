import { Button, TextField } from '@a11y-lens/ui';
import { useEffect, useState, type FormEvent } from 'react';
import { defaultWebUrl, normalizeWebUrl } from '../shared/web-url';
import { loadWebUrl, saveWebUrl } from './settings-storage';
import { texts } from './texts';

export const Settings = () => {
  const [value, setValue] = useState(defaultWebUrl);
  const [status, setStatus] = useState<'editing' | 'invalid' | 'saved'>('editing');

  useEffect(() => {
    let current = true;
    void loadWebUrl().then((stored) => {
      if (current) setValue(stored);
    });
    return () => {
      current = false;
    };
  }, []);

  const submit = (event: FormEvent): void => {
    event.preventDefault();
    const normalized = normalizeWebUrl(value);
    if (normalized === undefined) {
      setStatus('invalid');
      return;
    }
    void saveWebUrl(normalized).then(() => setStatus('saved'));
  };

  return (
    <details className="panel__settings">
      <summary>{texts.settings}</summary>
      <form onSubmit={submit} noValidate>
        <TextField
          label={texts.webUrl}
          type="url"
          value={value}
          error={status === 'invalid' ? texts.webUrlError : undefined}
          onChange={(event) => {
            setValue(event.target.value);
            setStatus('editing');
          }}
        />
        <Button type="submit">{texts.save}</Button>
        <p role="status">{status === 'saved' ? texts.saved : ''}</p>
      </form>
    </details>
  );
};
