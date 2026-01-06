import React from 'react';
import { summarizeText } from '../../lib/format';

interface DocumentPreviewProps {
  title: string;
  content: string;
}

export function DocumentPreview({ title, content }: DocumentPreviewProps) {
  return (
    <div className="rounded-3xl border border-mist bg-white p-4 shadow-soft">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-ink">{title}</p>
        <span className="text-xs uppercase tracking-[0.18em] text-slate/50">Draft</span>
      </div>
      <p className="mt-3 whitespace-pre-line text-sm text-slate/70">
        {summarizeText(content, 320)}
      </p>
    </div>
  );
}
