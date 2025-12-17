import { cn } from '@/lib/cn';
import type React from 'react';

export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('mx-auto w-full max-w-5xl px-5 md:px-8', className)}>
      {children}
    </div>
  );
}
