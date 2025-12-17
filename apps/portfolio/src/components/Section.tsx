import { cn } from '@/lib/cn';
import type React from 'react';

export function Section({
  children,
  id,
  tone = 'default',
}: {
  children: React.ReactNode;
  id?: string;
  tone?: 'default' | 'muted';
}) {
  return (
    <section
      id={id}
      className={cn(
        'py-14 md:py-20',
        tone === 'muted' && 'bg-[hsl(var(--surface))]'
      )}
    >
      {children}
    </section>
  );
}
