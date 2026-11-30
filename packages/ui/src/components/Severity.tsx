import type { Severity } from '@a11y-lens/core';

const shapes: Readonly<Record<Severity, string>> = {
  critical: 'M6.2 1h7.6L19 6.2v7.6L13.8 19H6.2L1 13.8V6.2Z',
  serious: 'M10 1.5 19 18H1Z',
  moderate: 'M10 1 19 10l-9 9-9-9Z',
  minor: 'M10 1.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17Z',
};

const marks: Readonly<Record<Severity, string>> = {
  critical: 'M6.5 6.5l7 7M13.5 6.5l-7 7',
  serious: 'M10 7v5.5M10 14.6v1.4',
  moderate: 'M10 5.5v5.5M10 13v1.6',
  minor: 'M6 10h8',
};

export const SeverityIcon = ({ severity }: { severity: Severity }) => (
  <svg
    className="al-severity__icon"
    viewBox="0 0 20 20"
    aria-hidden="true"
    focusable="false"
    data-shape={severity}
  >
    <path d={shapes[severity]} fill="currentColor" />
    <path
      d={marks[severity]}
      fill="none"
      stroke={`var(--${severity}-surface)`}
      strokeWidth="2.2"
      strokeLinecap="square"
    />
  </svg>
);

export const SeverityBadge = ({ severity, label }: { severity: Severity; label: string }) => (
  <span className={`al-severity al-severity--${severity}`}>
    <SeverityIcon severity={severity} />
    {label}
  </span>
);
