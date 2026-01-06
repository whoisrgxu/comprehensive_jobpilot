import { useEffect, useMemo, useState } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { parseResume } from '../../lib/api';
import { sampleResumeText } from '../../data/sample';
import type { ResumeSectionMap } from '../../types';

const CACHE_KEY = 'jobpilot.resume.sections';

const SECTION_FIELDS: Array<{
  key: string;
  label: string;
  placeholder: string;
  rows?: number;
}> = [
  { key: 'summary', label: 'Summary', placeholder: 'Short professional summary', rows: 3 },
  { key: 'skills', label: 'Skills', placeholder: 'Key skills, tools, and strengths', rows: 3 },
  { key: 'experience', label: 'Experience', placeholder: 'Work history and impact', rows: 5 },
  { key: 'projects', label: 'Projects', placeholder: 'Notable projects and outcomes', rows: 4 },
  { key: 'education', label: 'Education', placeholder: 'Degrees and certifications', rows: 3 },
  {
    key: 'extracurricular',
    label: 'Extracurricular',
    placeholder: 'Leadership, volunteering, or activities',
    rows: 3,
  },
  { key: 'certifications', label: 'Certifications', placeholder: 'Licenses or certificates', rows: 2 },
];

function normalizeSections(input: ResumeSectionMap): ResumeSectionMap {
  const output: ResumeSectionMap = {};
  SECTION_FIELDS.forEach((field) => {
    output[field.key] = input[field.key] ?? '';
  });
  return output;
}

interface ResumeSectionEditorProps {
  sections: ResumeSectionMap;
  onSectionsChange: (sections: ResumeSectionMap) => void;
}

export function ResumeSectionEditor({ sections, onSectionsChange }: ResumeSectionEditorProps) {
  const [file, setFile] = useState<File | null>(null);
  const [rawText, setRawText] = useState('');
  const [isParsing, setIsParsing] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [savedAt, setSavedAt] = useState<string | null>(null);

  const hasContent = useMemo(
    () => Object.values(sections).some((value) => value.trim().length > 0),
    [sections]
  );

  useEffect(() => {
    if (hasContent) return;
    if (typeof window === 'undefined') return;
    const cached = window.localStorage.getItem(CACHE_KEY);
    if (!cached) return;
    try {
      const parsed = JSON.parse(cached) as ResumeSectionMap;
      const normalized = normalizeSections(parsed);
      onSectionsChange(normalized);
      setStatus('Loaded resume sections from cache.');
    } catch (err) {
      setStatus('Saved resume cache could not be loaded.');
    }
  }, [hasContent, onSectionsChange]);

  const handleParse = async (textOverride?: string) => {
    if (!file && !rawText && !textOverride) {
      setStatus('Upload a resume file or paste text to parse.');
      return;
    }
    setIsParsing(true);
    setStatus(null);
    try {
      const response = await parseResume({
        file: file ?? undefined,
        resumeText: textOverride ?? rawText,
      });
      const normalized = normalizeSections(response.sections);
      onSectionsChange(normalized);
      setStatus('Resume parsed into editable sections.');
    } catch (err) {
      setStatus('Could not parse resume. Please try again.');
    } finally {
      setIsParsing(false);
    }
  };

  const handleSave = () => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(sections));
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setSavedAt(`Saved at ${timestamp}`);
    setStatus('Sections saved to cache.');
  };

  const updateSection = (key: string, value: string) => {
    onSectionsChange({
      ...sections,
      [key]: value,
    });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold text-ink">Resume sections</p>
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate/60">
            <button
              className="text-slate/70 underline-offset-4 hover:text-ink hover:underline"
              type="button"
              onClick={() => handleParse(sampleResumeText)}
            >
              Use sample
            </button>
            {savedAt ? <span>{savedAt}</span> : null}
          </div>
        </div>
        <div className="grid gap-3 rounded-3xl border border-mist bg-white p-4 shadow-soft">
          <div className="flex flex-wrap items-center gap-3">
            <Input
              type="file"
              accept=".pdf,.doc,.docx,.txt,.md"
              onChange={(event) => setFile(event.target.files?.[0] ?? null)}
            />
            <Button variant="secondary" size="sm" onClick={() => handleParse()} disabled={isParsing}>
              {isParsing ? 'Parsing...' : 'Parse resume'}
            </Button>
            <Button variant="outline" size="sm" onClick={handleSave}>
              Save sections
            </Button>
          </div>
          <Textarea
            rows={4}
            placeholder="Or paste resume text here to parse."
            value={rawText}
            onChange={(event) => setRawText(event.target.value)}
          />
          {status ? <p className="text-xs text-slate/60">{status}</p> : null}
        </div>
      </div>

      <div className="grid gap-4">
        {SECTION_FIELDS.map((field) => (
          <div key={field.key} className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-slate/60">{field.label}</p>
            <Textarea
              rows={field.rows ?? 3}
              placeholder={field.placeholder}
              value={sections[field.key] ?? ''}
              onChange={(event) => updateSection(field.key, event.target.value)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
