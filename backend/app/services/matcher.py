from __future__ import annotations

from typing import Dict, List

from ..schemas import JobStructured

SKILLS_LIBRARY = [
    'product ops',
    'product operations',
    'cross-functional',
    'stakeholder management',
    'launch readiness',
    'go-to-market',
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
]


def extract_skills(text: str) -> List[str]:
    lowered = text.lower()
    return [skill for skill in SKILLS_LIBRARY if skill in lowered]


def score_match(job: JobStructured, resume_text: str) -> Dict[str, List[str] | int]:
    job_skills = job.skills or extract_skills(job.summary)
    resume_skills = extract_skills(resume_text)

    matched = [skill for skill in job_skills if skill in resume_skills]
    missing = [skill for skill in job_skills if skill not in resume_skills]

    score = 64
    if job_skills:
        score = round((len(matched) / len(job_skills)) * 100)

    return {
        'score': score,
        'matched': matched,
        'missing': missing,
        'keywords': job_skills,
    }


def build_match_insights(job: JobStructured, resume_text: str) -> Dict[str, List[str] | int | str]:
    scoring = score_match(job, resume_text)
    matched = scoring['matched']
    missing = scoring['missing']
    score = scoring['score']

    strengths = (
        [f'Demonstrated {skill}' for skill in matched]
        if matched
        else ['Clear cross-functional leadership experience']
    )
    gaps = (
        [f'Add proof of {skill}' for skill in missing]
        if missing
        else ['Emphasize measurable outcomes and ownership scope']
    )

    if missing:
        summary = (
            f'Solid alignment at {score}%. You already show {", ".join(matched[:3]) or "core product ops"}. '
            f'Tighten focus on {" and ".join(missing[:2])} to close the remaining gap.'
        )
    else:
        summary = (
            f'Strong alignment at {score}%. Your background in {", ".join(matched[:3]) or "cross-functional execution"} '
            'makes you ready to drive the role.'
        )

    recommended_focus = missing[:3] if missing else ['launch readiness', 'metrics storytelling', 'stakeholder alignment']

    return {
        'fit_score': score,
        'strengths': strengths,
        'gaps': gaps,
        'keywords': scoring['keywords'] or ['product ops', 'launch readiness', 'stakeholder management'],
        'summary': summary,
        'recommended_focus': recommended_focus,
    }
