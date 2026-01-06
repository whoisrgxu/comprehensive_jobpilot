from __future__ import annotations

from io import BytesIO
from pathlib import Path
from typing import Dict, List, Tuple

SECTION_ALIASES: Dict[str, List[str]] = {
    "summary": ["summary", "professional summary", "profile", "about"],
    "skills": ["skills", "core skills", "technical skills", "skills summary"],
    "experience": ["experience", "experiences", "work experience", "professional experience", "employment"],
    "projects": ["projects", "project experience", "selected projects"],
    "education": ["education", "academics"],
    "extracurricular": ["extracurricular", "extra curricular", "activities", "leadership"],
    "certifications": ["certifications", "certification", "licenses", "certificates"],
}

DEFAULT_SECTION_ORDER = [
    "summary",
    "skills",
    "experience",
    "projects",
    "education",
    "extracurricular",
    "certifications",
]


def normalize_heading(value: str) -> str:
    lowered = value.lower().strip()
    cleaned = "".join(ch for ch in lowered if ch.isalnum() or ch.isspace())
    return " ".join(cleaned.split())


def match_section(line: str) -> str | None:
    trimmed = line.strip().rstrip(":")
    normalized = normalize_heading(trimmed)
    if not normalized:
        return None
    for section, aliases in SECTION_ALIASES.items():
        if normalized in aliases:
            return section
    return None


def parse_resume_text(text: str) -> Dict[str, str]:
    sections: Dict[str, List[str]] = {key: [] for key in DEFAULT_SECTION_ORDER}
    current_section = "summary"

    for raw_line in text.splitlines():
        line = raw_line.strip()
        if not line:
            continue
        matched = match_section(line)
        if matched:
            current_section = matched
            continue
        cleaned = line
        if cleaned.startswith("- ") or cleaned.startswith("*"):
            cleaned = "- " + cleaned.lstrip("-* ").strip()
        sections[current_section].append(cleaned)

    return {
        key: "\n".join(values).strip()
        for key, values in sections.items()
        if values and "\n".join(values).strip()
    }


def _extract_text_from_pdf(data: bytes) -> str:
    try:
        from pypdf import PdfReader
    except ImportError as exc:  # pragma: no cover - optional dependency
        raise RuntimeError("pypdf is required to parse PDF files.") from exc

    reader = PdfReader(BytesIO(data))
    pages = [page.extract_text() or "" for page in reader.pages]
    return "\n".join(pages).strip()


def _extract_text_from_docx(data: bytes) -> str:
    try:
        from docx import Document
    except ImportError as exc:  # pragma: no cover - optional dependency
        raise RuntimeError("python-docx is required to parse DOCX files.") from exc

    document = Document(BytesIO(data))
    paragraphs = [paragraph.text for paragraph in document.paragraphs]
    return "\n".join([line for line in paragraphs if line]).strip()


def extract_text_from_upload(filename: str, content_type: str | None, data: bytes) -> str:
    extension = Path(filename).suffix.lower()
    if extension == ".pdf" or content_type == "application/pdf":
        return _extract_text_from_pdf(data)
    if extension == ".docx" or content_type == "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        return _extract_text_from_docx(data)
    if extension in {".txt", ".md"} or (content_type and content_type.startswith("text/")):
        return data.decode("utf-8", errors="ignore").strip()
    raise ValueError("Unsupported resume file type. Use PDF, DOCX, or TXT.")
