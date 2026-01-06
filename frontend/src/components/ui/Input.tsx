import React from 'react';
import { cn } from '../../lib/cn';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        'w-full rounded-2xl border border-mist bg-white px-4 py-2 text-sm text-ink shadow-sm placeholder:text-slate/50 focus:border-jade/40 focus:outline-none focus:ring-2 focus:ring-jade/15',
        className
      )}
      {...props}
    />
  );
}
