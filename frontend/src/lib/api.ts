import type {
  AnalyzeRequest,
  AnalyzeResponse,
  ResumeParseResponse,
  ResumeSectionMap,
} from '../types';
import { mockAnalyze, mockParseResume } from './mock';

const API_URL = import.meta.env.VITE_API_URL;

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalizeResponse(payload: any): AnalyzeResponse {
  const result = payload.result ?? payload;

  return {
    result: {
      fitScore: result.fitScore ?? result.fit_score,
      strengths: result.strengths ?? [],
      gaps: result.gaps ?? [],
      keywords: result.keywords ?? [],
      summary: result.summary ?? '',
      recommendedFocus: result.recommendedFocus ?? result.recommended_focus ?? [],
      tailoredResume: result.tailoredResume ?? result.tailored_resume ?? '',
      coverLetter: result.coverLetter ?? result.cover_letter ?? '',
    },
    processedAt: payload.processedAt ?? payload.processed_at ?? new Date().toISOString(),
  };
}

export async function analyzeApplication(payload: AnalyzeRequest): Promise<AnalyzeResponse> {
  if (!API_URL) {
    await sleep(900);
    return mockAnalyze(payload.jobDescription, payload.resumeText);
  }

  const response = await fetch(`${API_URL}/api/analyze`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Failed to analyze job description.');
  }

  const data = await response.json();
  return normalizeResponse(data);
}

function normalizeResumeParse(payload: any): ResumeParseResponse {
  return {
    sections: payload.sections ?? {},
    parsedAt: payload.parsedAt ?? payload.parsed_at ?? new Date().toISOString(),
  };
}

export async function parseResume(params: {
  file?: File | null;
  resumeText?: string;
}): Promise<ResumeParseResponse> {
  if (!API_URL) {
    return mockParseResume(params.resumeText ?? '');
  }

  const formData = new FormData();
  if (params.file) {
    formData.append('file', params.file);
  }
  if (params.resumeText) {
    formData.append('resume_text', params.resumeText);
  }

  const response = await fetch(`${API_URL}/api/resume/parse`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Failed to parse resume.');
  }

  const data = await response.json();
  return normalizeResumeParse(data);
}

export async function tailorResume(params: {
  jobDescription: string;
  sections: ResumeSectionMap;
}): Promise<ResumeSectionMap> {
  if (!API_URL) {
    return params.sections;
  }

  const response = await fetch(`${API_URL}/api/resume/tailor`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      jobDescription: params.jobDescription,
      sections: params.sections,
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to tailor resume.');
  }

  const data = await response.json();
  return data.sections ?? params.sections;
}

export async function renderResumeDocx(params: {
  sections: ResumeSectionMap;
  templateName?: string;
}): Promise<Blob> {
  if (!API_URL) {
    throw new Error('API is required to render DOCX.');
  }

  const response = await fetch(`${API_URL}/api/resume/render`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      sections: params.sections,
      templateName: params.templateName,
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to render resume.');
  }

  return response.blob();
}
