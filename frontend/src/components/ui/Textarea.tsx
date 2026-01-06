import React from 'react';
import { cn } from '../../lib/cn';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(
        'w-full rounded-2xl border border-mist bg-white px-4 py-3 text-sm text-ink shadow-sm placeholder:text-slate/50 focus:border-jade/40 focus:outline-none focus:ring-2 focus:ring-jade/15',
        className
      )}
      {...props}
    />
  );
}
