import { cn } from '@/lib/cn';
import type React from 'react';

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
};

export function Button({ href, children, variant = 'primary' }: Props) {
  const base =
    'inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold tracking-tight transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent-2))] focus-visible:ring-offset-2 focus-visible:ring-offset-[hsl(var(--bg))]';

  const styles =
    variant === 'primary'
      ? 'bg-[hsl(var(--text))] text-[hsl(var(--bg))] hover:bg-[hsl(var(--text)/0.92)]'
      : 'border border-[hsl(var(--border))] bg-[hsl(var(--bg))] text-[hsl(var(--text))] hover:border-[hsl(var(--text)/0.25)]';

  return (
    <a href={href} className={cn(base, styles)}>
      {children}
    </a>
  );
}
