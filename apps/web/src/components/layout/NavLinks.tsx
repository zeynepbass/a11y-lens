'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type NavItem = Readonly<{ href: '/' | '/history' | '/method'; label: string }>;

export const NavLinks = ({ items }: { items: readonly NavItem[] }) => {
  const pathname = usePathname();
  return (
    <ul className="flex flex-wrap gap-x-6">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="nav-link"
            {...(pathname === item.href ? { 'aria-current': 'page' as const } : {})}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
};
