from __future__ import annotations

from datetime import datetime
from typing import Dict, List, Optional

from pydantic import BaseModel, ConfigDict, Field


class JobStructured(BaseModel):
    title: Optional[str] = None
    company: Optional[str] = None
    summary: str
    responsibilities: List[str] = Field(default_factory=list)
    requirements: List[str] = Field(default_factory=list)
    skills: List[str] = Field(default_factory=list)


class AnalyzeRequest(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    job_description: str = Field(..., min_length=40, alias='jobDescription')
    resume_text: str = Field(..., min_length=40, alias='resumeText')


class MatchInsight(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    fit_score: int = Field(..., alias='fitScore')
    strengths: List[str]
    gaps: List[str]
    keywords: List[str]
    summary: str
    recommended_focus: List[str] = Field(..., alias='recommendedFocus')
    tailored_resume: str = Field(..., alias='tailoredResume')
    cover_letter: str = Field(..., alias='coverLetter')


class AnalyzeResponse(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    result: MatchInsight
    processed_at: datetime = Field(..., alias='processedAt')


class ResumeParseResponse(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    sections: Dict[str, str]
    parsed_at: datetime = Field(..., alias='parsedAt')


class ResumeRenderRequest(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    sections: Dict[str, str]
    template_name: Optional[str] = Field(default=None, alias='templateName')


class TailorResumeRequest(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    job_description: str = Field(..., min_length=40, alias='jobDescription')
    sections: Dict[str, str]


class TailorResumeResponse(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    sections: Dict[str, str]
    generated_at: datetime = Field(..., alias='generatedAt')
