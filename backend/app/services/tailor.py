from __future__ import annotations

from typing import Dict

from .resume_parser import DEFAULT_SECTION_ORDER


def tailor_sections(job_description: str, sections: Dict[str, str]) -> Dict[str, str]:
    output: Dict[str, str] = {key: value for key, value in sections.items()}
    for key in DEFAULT_SECTION_ORDER:
        output[key] = output.get(key, '').strip()

    if not output.get('summary') and job_description:
        output['summary'] = f"Aligned summary for role: {job_description[:180].strip()}"

    return output
