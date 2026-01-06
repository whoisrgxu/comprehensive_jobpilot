import React from 'react';
import { Badge } from '../common/Badge';
import { ProgressBar } from '../common/ProgressBar';
import { formatScore } from '../../lib/format';

interface FitScoreCardProps {
  score: number;
  summary: string;
  keywords: string[];
}

export function FitScoreCard({ score, summary, keywords }: FitScoreCardProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate/60">Fit score</p>
          <p className="font-display text-4xl text-ink">{formatScore(score)}</p>
        </div>
        <Badge tone={score >= 75 ? 'positive' : 'warning'}>
          {score >= 75 ? 'Strong fit' : 'Room to improve'}
        </Badge>
      </div>
      <ProgressBar value={score} />
      <p className="text-sm text-slate/70">{summary}</p>
      <div className="flex flex-wrap gap-2">
        {keywords.slice(0, 6).map((keyword) => (
          <span
            key={keyword}
            className="rounded-full border border-mist bg-white px-3 py-1 text-xs text-slate/70"
          >
            {keyword}
          </span>
        ))}
      </div>
    </div>
  );
}
