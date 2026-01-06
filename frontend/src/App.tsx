import { useMemo, useState } from 'react';
import { AppShell } from './components/layout/AppShell';
import { Card } from './components/common/Card';
import { SectionHeader } from './components/common/SectionHeader';
import { StepIndicator } from './components/steps/StepIndicator';
import { JobDescriptionInput } from './components/forms/JobDescriptionInput';
import { ResumeSectionEditor } from './components/forms/ResumeSectionEditor';
import { Button } from './components/ui/Button';
import { FitScoreCard } from './components/results/FitScoreCard';
import { SkillGapList } from './components/results/SkillGapList';
import { DocumentPreview } from './components/results/DocumentPreview';
import { ResultActions } from './components/results/ResultActions';
import { ResumeSectionsPreview } from './components/results/ResumeSectionsPreview';
import { AuthGate } from './components/common/AuthGate';
import { analyzeApplication, renderResumeDocx, tailorResume } from './lib/api';
import { sampleJobDescription } from './data/sample';
import { highlightItems } from './lib/mock';
import type { AnalysisResult, ResumeSectionMap } from './types';

const steps = ['Paste JD', 'Parse resume', 'Tailor', 'Download'];

function buildActiveStep(jobDescription: string, resumeText: string, result?: AnalysisResult | null) {
  if (!jobDescription && !resumeText) return 0;
  if (jobDescription && !resumeText) return 1;
  if (jobDescription && resumeText && !result) return 2;
  return 3;
}

function sectionsToText(sections: ResumeSectionMap) {
  return Object.entries(sections)
    .filter(([, value]) => value.trim().length > 0)
    .map(([key, value]) => `${key.toUpperCase()}\n${value}`)
    .join('\n\n');
}

export default function App() {
  const [jobDescription, setJobDescription] = useState('');
  const [resumeSections, setResumeSections] = useState<ResumeSectionMap>({});
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [tailoredSections, setTailoredSections] = useState<ResumeSectionMap | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');

  const resumeText = useMemo(() => sectionsToText(resumeSections), [resumeSections]);

  const activeStep = useMemo(
    () => buildActiveStep(jobDescription, resumeText, result),
    [jobDescription, resumeText, result]
  );

  const hasResumeContent = useMemo(
    () => Object.values(resumeSections).some((value) => value.trim().length > 0),
    [resumeSections]
  );
  const canGenerate = jobDescription.trim().length > 40 && hasResumeContent && !isLoading;

  const handleGenerate = async () => {
    setError(null);
    setDownloadError(null);
    setIsLoading(true);
    try {
      const [analysis, tailored] = await Promise.all([
        analyzeApplication({
          jobDescription,
          resumeText,
        }),
        tailorResume({ jobDescription, sections: resumeSections }),
      ]);
      setResult(analysis.result);
      setTailoredSections(tailored);
    } catch (err) {
      setError('We hit a snag while generating. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!tailoredSections) return;
    setDownloadError(null);
    setIsDownloading(true);
    try {
      const blob = await renderResumeDocx({ sections: tailoredSections });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'tailored_resume.docx';
      link.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setDownloadError('Unable to generate the resume file yet.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <AppShell
      onSignIn={() => {
        setAuthMode('signin');
        setAuthOpen(true);
      }}
      onSignUp={() => {
        setAuthMode('signup');
        setAuthOpen(true);
      }}
    >
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 pb-16">
        <section className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.35em] text-slate/50">
              AI job application assistant
            </p>
            <h1 className="text-shadow font-display text-4xl font-semibold text-ink md:text-5xl">
              All your application prep <span className="text-jade">in one place</span>
            </h1>
            <p className="max-w-xl text-base text-slate/70">
              Match a job description to your resume, score the fit, and draft a tailored resume +
              cover letter in minutes.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button
                variant="primary"
                size="lg"
                onClick={() => {
                  setAuthMode('signup');
                  setAuthOpen(true);
                }}
              >
                Get started free
              </Button>
              <button className="text-sm font-semibold text-slate hover:text-ink" type="button">
                Learn more
              </button>
            </div>
            <div className="max-w-lg rounded-2xl border border-mist bg-white px-4 py-3 shadow-soft">
              <p className="text-sm text-slate/70">
                "I finally have one place to compare roles, tighten my resume, and move fast."
              </p>
              <p className="mt-2 text-xs font-semibold text-slate/60">Sandra D. - Product lead</p>
            </div>
          </div>
          <Card className="space-y-6" tone="accent">
            <div className="flex items-center gap-2 text-xs text-slate/50">
              <span className="h-2 w-2 rounded-full bg-coral" />
              <span className="h-2 w-2 rounded-full bg-sea" />
              <span className="h-2 w-2 rounded-full bg-mist" />
              <span className="ml-2 uppercase tracking-[0.2em]">Workspace preview</span>
            </div>
            <SectionHeader
              title="From JD to tailored drafts"
              subtitle="Match your resume, surface gaps, and generate drafts."
            />
            <div className="space-y-3">
              {highlightItems.map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between rounded-2xl border border-mist bg-white p-4"
                >
                  <p className="text-sm font-semibold text-ink">{item}</p>
                  <span className="text-xs uppercase tracking-[0.18em] text-slate/50">Ready</span>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-mist bg-mint p-4 text-xs text-slate/70">
              No auto-apply. You stay in control.
            </div>
          </Card>
        </section>

        <section className="space-y-6">
          <SectionHeader
            title="Workflow"
            subtitle="Paste a JD, add your resume, get a match report."
          />
          <StepIndicator steps={steps} activeIndex={activeStep} />
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <Card className="space-y-6">
              <JobDescriptionInput
                value={jobDescription}
                onChange={setJobDescription}
                onUseSample={() => setJobDescription(sampleJobDescription)}
              />
              <ResumeSectionEditor
                sections={resumeSections}
                onSectionsChange={setResumeSections}
              />
              {error ? <p className="text-sm text-coral">{error}</p> : null}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  disabled={!canGenerate}
                  onClick={handleGenerate}
                >
                  {isLoading ? 'Analyzing...' : 'Generate tailored resume'}
                </Button>
                <p className="text-xs text-slate/60">Tip: add metrics and tools for a stronger score.</p>
              </div>
            </Card>

            <Card className="space-y-6">
              {result ? (
                <>
                  <FitScoreCard
                    score={result.fitScore}
                    summary={result.summary}
                    keywords={result.keywords}
                  />
                  <div className="grid gap-4 md:grid-cols-2">
                    <SkillGapList title="Strengths" items={result.strengths} tone="positive" />
                    <SkillGapList title="Gaps to close" items={result.gaps} tone="warning" />
                  </div>
                  {tailoredSections ? <ResumeSectionsPreview sections={tailoredSections} /> : null}
                  <div className="grid gap-4 md:grid-cols-2">
                    <DocumentPreview title="Tailored resume draft" content={result.tailoredResume} />
                    <DocumentPreview title="Cover letter draft" content={result.coverLetter} />
                  </div>
                  <ResultActions
                    onSave={() => {
                      setAuthMode('signin');
                      setAuthOpen(true);
                    }}
                    onRegenerate={handleGenerate}
                    onDownload={handleDownload}
                    isDownloading={isDownloading}
                    downloadDisabled={!tailoredSections}
                  />
                  {downloadError ? <p className="text-xs text-coral">{downloadError}</p> : null}
                </>
              ) : (
                <div className="space-y-4">
                  <p className="text-sm font-semibold text-ink">Results preview</p>
                  <p className="text-sm text-slate/70">
                    Generate a match to see score, strengths, gaps, and tailored resume sections.
                    Download once ready.
                  </p>
                  <div className="rounded-3xl border border-dashed border-mist bg-white p-6 text-sm text-slate/60">
                    Your analysis will appear here.
                  </div>
                </div>
              )}
            </Card>
          </div>
        </section>

      </main>

      <footer className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 pb-10 text-xs text-slate/60">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p>JobPilot - AI-assisted application prep</p>
          <p>Secure OAuth - No auto-apply</p>
        </div>
      </footer>

      <AuthGate open={authOpen} onClose={() => setAuthOpen(false)} initialMode={authMode} />
    </AppShell>
  );
}
