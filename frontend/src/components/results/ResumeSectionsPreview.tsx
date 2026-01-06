import { summarizeText } from '../../lib/format';
import type { ResumeSectionMap } from '../../types';

const ORDER = [
  'summary',
  'skills',
  'experience',
  'projects',
  'education',
  'extracurricular',
  'certifications',
];

const LABELS: Record<string, string> = {
  summary: 'Summary',
  skills: 'Skills',
  experience: 'Experience',
  projects: 'Projects',
  education: 'Education',
  extracurricular: 'Extracurricular',
  certifications: 'Certifications',
};

interface ResumeSectionsPreviewProps {
  sections: ResumeSectionMap;
}

export function ResumeSectionsPreview({ sections }: ResumeSectionsPreviewProps) {
  const entries = Object.entries(sections)
    .filter(([, value]) => value.trim().length > 0)
    .sort(([a], [b]) => {
      const orderA = ORDER.indexOf(a);
      const orderB = ORDER.indexOf(b);
      return (orderA === -1 ? 999 : orderA) - (orderB === -1 ? 999 : orderB);
    });
  if (entries.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-ink">Tailored resume sections</p>
        <span className="text-xs uppercase tracking-[0.18em] text-slate/50">Preview</span>
      </div>
      <div className="grid gap-3">
        {entries.map(([key, value]) => (
          <div key={key} className="rounded-2xl border border-mist bg-white p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-slate/60">
              {LABELS[key] ?? key}
            </p>
            <p className="mt-2 text-sm text-slate/70">{summarizeText(value, 220)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
