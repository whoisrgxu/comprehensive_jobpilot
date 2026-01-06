from __future__ import annotations

from textwrap import dedent

from ..schemas import JobStructured


def build_resume_draft(job: JobStructured, strengths: list[str]) -> str:
    highlights = '\n'.join([f'- {item}' for item in strengths[:3]])
    return dedent(
        f"""
        Tailored Resume Snapshot

        Summary
        Product operations leader with experience delivering cross-functional launch readiness, customer insight synthesis, and data-backed GTM enablement. Focused on translating qualitative and quantitative signals into crisp execution plans.

        Role Alignment
        {job.summary}

        Targeted Highlights
        {highlights}

        Relevant Skills
        Product ops, launch readiness, stakeholder management, SaaS analytics, experimentation, SQL, Jira, Notion.
        """
    ).strip()


def build_cover_letter(job: JobStructured) -> str:
    return dedent(
        f"""
        Cover Letter Draft

        Hello Hiring Team,

        I'm excited about the role described in your job post. The focus on orchestrating cross-functional workflows, synthesizing customer insights, and building durable launch readiness is exactly where I thrive.

        In recent roles, I built launch frameworks, aligned product and GTM teams around priorities, and surfaced KPI insights to guide roadmap decisions. I would love to bring that same rigor and empathy to your team.

        Thank you for your consideration,

        Jordan Lee
        """
    ).strip()
