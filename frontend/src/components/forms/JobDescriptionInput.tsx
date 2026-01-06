import React from 'react';
import { Textarea } from '../ui/Textarea';
import { Button } from '../ui/Button';

interface JobDescriptionInputProps {
  value: string;
  onChange: (value: string) => void;
  onUseSample: () => void;
}

export function JobDescriptionInput({ value, onChange, onUseSample }: JobDescriptionInputProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-ink">Job description</p>
        <Button variant="ghost" size="sm" onClick={onUseSample}>
          Use sample
        </Button>
      </div>
      <Textarea
        rows={8}
        placeholder="Paste the full job description here..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <p className="text-xs text-slate/60">{value.length} characters</p>
    </div>
  );
}
