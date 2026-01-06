from __future__ import annotations

from io import BytesIO
from pathlib import Path
from typing import Dict

PLACEHOLDER_MAP = {
    "SUMMARY": "summary",
    "SKILLS": "skills",
    "EXPERIENCES": "experience",
    "PROJECTS": "projects",
    "EDUCATION": "education",
    "EXTRACURRICULAR": "extracurricular",
    "CERTIFICATIONS": "certifications",
}

TEMPLATE_DIR = Path(__file__).resolve().parents[1] / "templates"
DEFAULT_TEMPLATE_PATH = TEMPLATE_DIR / "resume_template.docx"


def build_placeholder_values(sections: Dict[str, str]) -> Dict[str, str]:
    return {f"{{{{{key}}}}}": sections.get(value, "") for key, value in PLACEHOLDER_MAP.items()}


def _replace_in_paragraphs(paragraphs, mapping: Dict[str, str]) -> None:
    for paragraph in paragraphs:
        for placeholder, value in mapping.items():
            if placeholder in paragraph.text:
                paragraph.text = paragraph.text.replace(placeholder, value)


def render_docx_template(sections: Dict[str, str], template_path: Path | None = None) -> BytesIO:
    try:
        from docx import Document
    except ImportError as exc:  # pragma: no cover - optional dependency
        raise RuntimeError("python-docx is required to render DOCX templates.") from exc

    path = template_path or DEFAULT_TEMPLATE_PATH
    if not path.exists():
        raise FileNotFoundError(f"Template not found at {path}")

    mapping = build_placeholder_values(sections)
    document = Document(path)

    _replace_in_paragraphs(document.paragraphs, mapping)
    for table in document.tables:
        for row in table.rows:
            for cell in row.cells:
                _replace_in_paragraphs(cell.paragraphs, mapping)

    output = BytesIO()
    document.save(output)
    output.seek(0)
    return output
