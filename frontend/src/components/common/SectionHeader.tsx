import React from 'react';
import { cn } from '../../lib/cn';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({ title, subtitle, align = 'left' }: SectionHeaderProps) {
  return (
    <div className={cn('space-y-2', align === 'center' && 'text-center')}>
      <h2 className="font-display text-3xl font-semibold text-ink">{title}</h2>
      {subtitle ? <p className="text-sm text-slate/70">{subtitle}</p> : null}
    </div>
  );
}
