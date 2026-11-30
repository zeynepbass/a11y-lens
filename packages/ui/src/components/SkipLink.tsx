import type { ReactNode } from 'react';

export const SkipLink = ({ targetId, children }: { targetId: string; children: ReactNode }) => (
  <a className="al-skip-link" href={`#${targetId}`}>
    {children}
  </a>
);
