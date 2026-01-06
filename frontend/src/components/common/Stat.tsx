import React from 'react';
import { cn } from '../../lib/cn';

interface StatProps {
  label: string;
  value: string;
  highlight?: boolean;
}

export function Stat({ label, value, highlight = false }: StatProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-mist bg-white px-4 py-3 shadow-soft',
        highlight && 'border-sea/50 bg-mint'
      )}
    >
      <p className="text-xs uppercase tracking-[0.2em] text-slate/60">{label}</p>
      <p className="mt-2 font-display text-2xl text-ink">{value}</p>
    </div>
  );
}
