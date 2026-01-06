import React, { useState } from 'react';
import { cn } from '../../lib/cn';

interface SkillGapListProps {
  title: string;
  items: string[];
  tone?: 'positive' | 'warning';
}

export function SkillGapList({ title, items, tone = 'positive' }: SkillGapListProps) {
  const [expanded, setExpanded] = useState(false);
  const hasOverflow = items.length > 5;
  const visibleItems = expanded || !hasOverflow ? items : items.slice(0, 5);

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-ink">{title}</p>
      <ul className="space-y-2">
        {visibleItems.map((item) => (
          <li
            key={item}
            className={cn(
              'flex items-center gap-2 rounded-2xl border px-3 py-2 text-sm',
              tone === 'positive'
                ? 'border-sea/40 bg-mint text-jade'
                : 'border-coral/40 bg-coral/20 text-ink'
            )}
          >
            <span className="text-lg">-</span>
            <span className="text-slate/70">{item}</span>
          </li>
        ))}
      </ul>
      {hasOverflow ? (
        <button
          className="text-xs font-semibold text-slate/60 hover:text-ink"
          type="button"
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? 'Show less' : '...'}
        </button>
      ) : null}
    </div>
  );
}
