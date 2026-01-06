import React, { useState } from 'react';
import { Textarea } from '../ui/Textarea';
import { Input } from '../ui/Input';

interface ResumeUploadProps {
  value: string;
  onChange: (value: string) => void;
  onUseSample?: () => void;
}

export function ResumeUpload({ value, onChange, onUseSample }: ResumeUploadProps) {
  const [fileName, setFileName] = useState<string | null>(null);
  const [note, setNote] = useState('');

  const handleFile = (file?: File) => {
    if (!file) return;
    setFileName(file.name);

    if (file.type.startsWith('text/')) {
      const reader = new FileReader();
      reader.onload = () => {
        const text = String(reader.result ?? '');
        onChange(text);
        setNote('Loaded text from file. Review before generating.');
      };
      reader.readAsText(file);
    } else {
      setNote('For now, paste resume text for best results.');
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-ink">Resume input</p>
        <div className="flex items-center gap-3 text-xs text-slate/60">
          {fileName ? <span>{fileName}</span> : null}
          {onUseSample ? (
            <button className="text-slate/70 underline-offset-4 hover:text-ink hover:underline" onClick={onUseSample}>
              Use sample
            </button>
          ) : null}
        </div>
      </div>
      <Input
        type="file"
        accept=".txt,.md,.pdf,.doc,.docx"
        onChange={(event) => handleFile(event.target.files?.[0])}
      />
      <Textarea
        rows={8}
        placeholder="Paste your resume content here..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {note ? <p className="text-xs text-slate/60">{note}</p> : null}
    </div>
  );
}
