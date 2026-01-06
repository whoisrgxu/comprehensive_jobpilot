import React from 'react';
import { cn } from '../../lib/cn';

interface StepIndicatorProps {
  steps: string[];
  activeIndex: number;
}

export function StepIndicator({ steps, activeIndex }: StepIndicatorProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {steps.map((step, index) => (
        <div
          key={step}
          className={cn(
            'flex items-center gap-3 rounded-full border px-4 py-2 text-xs uppercase tracking-[0.18em]',
            index <= activeIndex
              ? 'border-jade/30 bg-jade text-white'
              : 'border-mist bg-white text-slate/60'
          )}
        >
          <span className="font-semibold">{index + 1}</span>
          <span>{step}</span>
        </div>
      ))}
    </div>
  );
}
