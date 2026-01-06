export type DocumentType = 'resume' | 'cover_letter';

export interface JobInput {
  title: string;
  company: string;
  description: string;
  location?: string;
}

export interface ResumeInput {
  name: string;
  content: string;
}

export interface MatchInsight {
  label: string;
  detail: string;
}

export interface AnalysisResult {
  fitScore: number;
  strengths: string[];
  gaps: string[];
  keywords: string[];
  summary: string;
  recommendedFocus: string[];
  tailoredResume: string;
  coverLetter: string;
}

export interface AnalyzeRequest {
  jobDescription: string;
  resumeText: string;
}

export interface AnalyzeResponse {
  result: AnalysisResult;
  processedAt: string;
}

export type ResumeSectionMap = Record<string, string>;

export interface ResumeParseResponse {
  sections: ResumeSectionMap;
  parsedAt: string;
}
