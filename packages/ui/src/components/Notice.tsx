import type { ReactNode } from 'react';
import { classNames } from './class-names';

type NoticeProps = {
  title: string;
  tone?: 'info' | 'error' | 'success';
  children?: ReactNode;
};

export const Notice = ({ title, tone = 'info', children }: NoticeProps) => (
  <div className={classNames('al-notice', tone !== 'info' && `al-notice--${tone}`)}>
    <p className="al-notice__title" style={{ margin: 0 }}>
      {title}
    </p>
    {children}
  </div>
);
