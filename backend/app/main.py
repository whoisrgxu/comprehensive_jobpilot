from __future__ import annotations

import os
from datetime import datetime, timezone

from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse

from .schemas import (
    AnalyzeRequest,
    AnalyzeResponse,
    MatchInsight,
    ResumeParseResponse,
    ResumeRenderRequest,
    TailorResumeRequest,
    TailorResumeResponse,
)
from .services.generator import build_cover_letter, build_resume_draft
from .services.jd_parser import normalize_job_description
from .services.matcher import build_match_insights
from .services.resume_parser import extract_text_from_upload, parse_resume_text
from .services.template_renderer import render_docx_template, TEMPLATE_DIR
from .services.tailor import tailor_sections

app = FastAPI(title='JobPilot API', version='0.1.0')

cors_origins = os.getenv('CORS_ORIGINS', 'http://localhost:5173').split(',')
app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in cors_origins if origin.strip()],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)


@app.get('/health')
def health_check() -> dict[str, str]:
    return {'status': 'ok'}


@app.post('/api/analyze', response_model=AnalyzeResponse, response_model_by_alias=True)
async def analyze(payload: AnalyzeRequest) -> AnalyzeResponse:
    job = normalize_job_description(payload.job_description)
    insights = build_match_insights(job, payload.resume_text)

    tailored_resume = build_resume_draft(job, insights['strengths'])
    cover_letter = build_cover_letter(job)

    result = MatchInsight(
        **insights,
        tailored_resume=tailored_resume,
        cover_letter=cover_letter,
    )

    return AnalyzeResponse(result=result, processed_at=datetime.now(timezone.utc))


@app.post('/api/resume/parse', response_model=ResumeParseResponse, response_model_by_alias=True)
async def parse_resume(
    file: UploadFile | None = File(default=None),
    resume_text: str | None = Form(default=None),
) -> ResumeParseResponse:
    if not file and not resume_text:
        raise HTTPException(status_code=400, detail='Provide a resume file or resume text.')

    if file:
        data = await file.read()
        try:
            text = extract_text_from_upload(file.filename or 'resume', file.content_type, data)
        except (ValueError, RuntimeError) as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc
    else:
        text = resume_text or ''

    sections = parse_resume_text(text)
    return ResumeParseResponse(sections=sections, parsed_at=datetime.now(timezone.utc))


@app.post('/api/resume/render')
async def render_resume(payload: ResumeRenderRequest):
    template_path = TEMPLATE_DIR / (payload.template_name or 'resume_template.docx')
    try:
        output = render_docx_template(payload.sections, template_path=template_path)
    except FileNotFoundError as exc:
        raise HTTPException(status_code=404, detail='Template not found.') from exc
    except RuntimeError as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc

    headers = {'Content-Disposition': 'attachment; filename=resume.docx'}
    return StreamingResponse(
        output,
        media_type='application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        headers=headers,
    )


@app.post('/api/resume/tailor', response_model=TailorResumeResponse, response_model_by_alias=True)
async def tailor_resume(payload: TailorResumeRequest) -> TailorResumeResponse:
    sections = tailor_sections(payload.job_description, payload.sections)
    return TailorResumeResponse(sections=sections, generated_at=datetime.now(timezone.utc))
