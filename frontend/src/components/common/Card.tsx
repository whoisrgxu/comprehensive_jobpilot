import React from 'react';
import { cn } from '../../lib/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: 'default' | 'muted' | 'accent';
}

const toneStyles = {
  default: 'section-surface',
  muted: 'bg-white/80 border border-mist shadow-soft',
  accent: 'bg-white border border-mist shadow-card',
};

export function Card({ className, tone = 'default', ...props }: CardProps) {
  return (
    <div
      className={cn('rounded-3xl p-6', toneStyles[tone], className)}
      {...props}
    />
  );
}
