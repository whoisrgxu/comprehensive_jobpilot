import type { AnalyzeResponse, AnalysisResult } from '../types';

const skills = [
  'product ops',
  'product operations',
  'stakeholder management',
  'cross-functional',
  'go-to-market',
  'launch readiness',
  'experimentation',
  'saas',
  'sql',
  'notion',
  'jira',
  'customer insights',
  'automation',
  'ai',
  'analytics',
  'roadmap',
  'kpi',
];

const highlightPhrases = [
  'Fit score + strengths',
  'Gap analysis + keywords',
  'Tailored resume + cover letter',
  'Application tracking to avoid duplicates',
];

function extractMatches(text: string) {
  const normalized = text.toLowerCase();
  return skills.filter((skill) => normalized.includes(skill));
}

function scoreFit(jobText: string, resumeText: string) {
  const jobSkills = extractMatches(jobText);
  const resumeSkills = extractMatches(resumeText);
  const matched = jobSkills.filter((skill) => resumeSkills.includes(skill));
  const missing = jobSkills.filter((skill) => !resumeSkills.includes(skill));

  const score = jobSkills.length === 0 ? 64 : Math.round((matched.length / jobSkills.length) * 100);
  return { score, matched, missing, jobSkills };
}

function buildSummary(score: number, matched: string[], missing: string[]) {
  const strength = matched.slice(0, 3).join(', ') || 'cross-functional execution';
  const gap = missing.slice(0, 2).join(' and ');
  if (!gap) {
    return `Strong alignment at ${score}%. Your background in ${strength} makes you ready to drive the role.`;
  }
  return `Solid alignment at ${score}%. You already show ${strength}. Tighten focus on ${gap} to close the remaining gap.`;
}

function buildResumeDraft(jobText: string, resumeText: string) {
  return `Tailored Resume Snapshot\n\nSummary\nProduct operations leader with experience delivering cross-functional launch readiness, customer insight synthesis, and data-backed GTM enablement. Known for driving alignment between product, design, and revenue teams.\n\nTargeted Highlights\n- Orchestrated launch frameworks to improve on-time delivery and stakeholder confidence.\n- Built SaaS KPI dashboards and experimentation rituals to guide roadmap priorities.\n- Partnered with GTM leaders to translate customer insights into positioning and enablement.\n\nRelevant Skills\nProduct ops, launch readiness, stakeholder management, SaaS analytics, experimentation, SQL, Jira, Notion.`;
}

function buildCoverLetter(jobText: string) {
  return `Cover Letter Draft\n\nHello Hiring Team,\n\nI'm excited about the Product Operations Manager role. The scope around launch readiness, cross-functional coordination, and insight-driven prioritization mirrors the work I most enjoy. In my recent SaaS role, I built a launch playbook, facilitated GTM reviews, and partnered with product and design to turn customer signals into decisions.\n\nYour focus on experimentation and AI enablement is especially exciting. I have led KPI instrumentation and workflow automation efforts that helped teams ship faster with clarity. I would welcome the chance to bring that same rigor and empathy to your team.\n\nThank you for your consideration.\n\nJordan Lee`;
}

export function mockAnalyze(jobDescription: string, resumeText: string): AnalyzeResponse {
  const { score, matched, missing, jobSkills } = scoreFit(jobDescription, resumeText);
  const result: AnalysisResult = {
    fitScore: score,
    strengths: matched.length ? matched.map((skill) => `Demonstrated ${skill}`) : ['Clear cross-functional leadership experience'],
    gaps: missing.length ? missing.map((skill) => `Add proof of ${skill}`) : ['Emphasize measurable outcomes and ownership scope'],
    keywords: jobSkills.length ? jobSkills : ['product ops', 'launch readiness', 'stakeholder management'],
    summary: buildSummary(score, matched, missing),
    recommendedFocus: missing.slice(0, 3).length ? missing.slice(0, 3) : ['metrics storytelling', 'launch readiness', 'cross-functional facilitation'],
    tailoredResume: buildResumeDraft(jobDescription, resumeText),
    coverLetter: buildCoverLetter(jobDescription),
  };

  return {
    result,
    processedAt: new Date().toISOString(),
  };
}

export const highlightItems = highlightPhrases;

export function mockParseResume(text: string) {
  const summary = text.split('\n').slice(0, 3).join(' ').trim();
  const skillsLine = text
    .split('\n')
    .find((line) => line.toLowerCase().includes('skills'))
    ?.replace(/skills[:\\s]*/i, '')
    .trim();

  return {
    sections: {
      summary: summary || 'Resume summary not detected yet.',
      skills: skillsLine || 'Skills section not detected yet.',
    },
    parsedAt: new Date().toISOString(),
  };
}
