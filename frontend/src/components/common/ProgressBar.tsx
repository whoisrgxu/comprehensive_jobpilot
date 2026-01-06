import React from 'react';
import { cn } from '../../lib/cn';
import { clampScore } from '../../lib/format';

interface ProgressBarProps {
  value: number;
  className?: string;
}

export function ProgressBar({ value, className }: ProgressBarProps) {
  const width = clampScore(value);

  return (
    <div className={cn('h-2 w-full rounded-full bg-mist', className)}>
      <div
        className="h-2 rounded-full bg-gradient-to-r from-jade via-sea to-coral"
        style={{ width: `${width}%` }}
      />
    </div>
  );
}
