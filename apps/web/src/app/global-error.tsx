'use client';

import { Button } from '@a11y-lens/ui';
import './globals.css';

const GlobalError = ({ reset }: { error: Error; reset: () => void }) => (
  <html lang="tr">
    <body>
      <title>Bir şeyler ters gitti</title>
      <main className="page py-16">
        <h1 className="text-3xl font-bold">Bir şeyler ters gitti</h1>
        <p className="mt-4">Uygulama yüklenemedi.</p>
        <p className="mt-8">
          <Button variant="primary" onClick={reset}>
            Yeniden dene
          </Button>
        </p>
      </main>
    </body>
  </html>
);

export default GlobalError;
