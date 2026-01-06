from __future__ import annotations

from typing import List

from ..schemas import JobStructured
from .matcher import SKILLS_LIBRARY

SECTION_HEADERS = {
    'responsibilities': ['responsibilities', 'what you will do', 'what you will own'],
    'requirements': ['requirements', 'what we are looking for', 'qualifications', 'you bring'],
}


def _collect_section(lines: List[str], keywords: List[str]) -> List[str]:
    collecting = False
    output: List[str] = []
    for line in lines:
        lower = line.lower()
        if any(keyword in lower for keyword in keywords):
            collecting = True
            continue
        if collecting:
            if lower.strip() == '':
                if output:
                    break
                continue
            if lower.endswith(':'):
                break
            output.append(line.strip('-* '))
    return [item for item in output if item]


def normalize_job_description(text: str) -> JobStructured:
    lines = [line.strip() for line in text.splitlines() if line.strip()]
    summary = ' '.join(lines[:3]) if lines else text[:200]
    responsibilities = _collect_section(lines, SECTION_HEADERS['responsibilities'])
    requirements = _collect_section(lines, SECTION_HEADERS['requirements'])
    lowered = text.lower()
    skills = [skill for skill in SKILLS_LIBRARY if skill in lowered]

    return JobStructured(
        summary=summary,
        responsibilities=responsibilities,
        requirements=requirements,
        skills=skills,
    )
