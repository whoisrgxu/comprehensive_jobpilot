import React from 'react';
import { cn } from '../../lib/cn';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: 'neutral' | 'positive' | 'warning';
}

const toneStyles = {
  neutral: 'bg-slate/10 text-slate/70',
  positive: 'bg-sea/20 text-jade',
  warning: 'bg-coral/25 text-ink',
};

export function Badge({ tone = 'neutral', className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em]',
        toneStyles[tone],
        className
      )}
      {...props}
    />
  );
}
