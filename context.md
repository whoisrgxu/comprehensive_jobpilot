# Project Context – AI Job Application Assistant

---

## 1. Project Overview

This project is an AI-powered job application assistant that helps users:
- Match job descriptions (JDs) with their resume
- Score job–resume fit
- Generate tailored resumes and cover letters
- Track applications to avoid duplicates

The system is designed to be:
- Modular
- Extensible
- SaaS-ready
- Compliant with job platform terms (no auto-apply)

**Core principle**
> This product assists with application preparation only.  
It does NOT apply for jobs or control third-party platforms.

---

## 2. MVP Scope (Phase 1 – Current Focus)

### 2.1 MVP Goals

Validate:
- Whether users find value in JD → tailored resume/cover letter
- Whether AI-driven matching reduces application effort
- Whether users are willing to sign in to save or reuse results

---

### 2.2 Authentication Strategy (MVP)

**Soft OAuth Gate (Recommended)**

- Users may explore and generate an initial result without login
- OAuth login (Google/GitHub) is required to:
  - Save results
  - Export documents
  - Regenerate variations
  - Track jobs over time

**Why**
- Reduces friction for first-time users
- OAuth acts as a trust & value exchange, not a barrier

Auth is:
- Optional at entry
- Required for persistence and advanced usage

---

### 2.3 MVP User Flow

Landing
→ Paste Job Description
→ Upload Resume
→ Generate Match + Draft
→ View Result
→ Save / Export / Regenerate
→ OAuth Login

---

### 2.4 What the MVP Includes

**Input**
- Manually pasted Job Description (JD)

**Processing**
1. Normalize JD into structured Job object
2. Match JD against resume
3. Generate:
   - Fit score
   - Skill gaps & strengths
   - Tailored resume
   - Tailored cover letter

**Storage**
- Guest session storage (temporary) using redis
- User-linked storage after OAuth login

**Output Structure**
/Company/
/Role/
resume.pdf
cover_letter.pdf
metadata.json
---

**Databse**
use supabase for data storage, make sure all data has schema appropriately for extending features in the future

**Tech stacks**
Frontend: TypeScript, React, Vite, Tailwind Css, Shadcn  
Backend: python, fastAPI, Postgres + Prisma
Auth (OAuth): Supabase Auth (Google OAuth)