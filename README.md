# coren-bridge

A lightweight study platform that maps Nigerian engineering (COREN) curricula side-by-side against MIT/Stanford equivalents — so students can pass their local exams without falling behind global industry standards.

## Why this exists

Most engineering students in Nigeria end up running two disconnected races: cramming decades-old departmental syllabi for exams, and self-teaching modern skills at night to stay employable.

`coren-bridge` puts both tracks in one place:

- **Track 1 (Local):** What your department actually tests in exams.
- **Track 2 (Global):** The modern equivalent, key concepts, and free world-class resources (OCW, docs, lectures) for each topic.

## What's inside (MVP scope)

1. **Curriculum & Gap Explorer** — Side-by-side topic view with a real alignment score per course.
2. **Study Tracker & Drills** — Topic checklists, curated resources, and quick exam-style practice questions.
3. **Syllabus Parser** — Upload a course PDF and generate a structured Track 1 vs Track 2 breakdown with Gemini.

## Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4
- **Backend / Auth / DB / Storage:** Supabase (Postgres + Auth + Storage)
- **AI:** Gemini 2.0 Flash (syllabus parsing & question drills)

## Local setup

```bash
git clone https://github.com/Muheez001/coren-bridge.git
cd coren-bridge
npm install
cp .env.example .env
```

Add your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to `.env`, run [`supabase/schema.sql`](./supabase/schema.sql) in your Supabase SQL Editor, then start the dev server:

```bash
npm run dev
```

To enable PDF parsing with Gemini:

```bash
supabase secrets set GEMINI_API_KEY=your_key
supabase functions deploy parse-syllabus
```

## Status

Early rebuild. Previously prototyped as [`ENGRHUB`](https://github.com/Muheez001/ENGRHUB) on Firebase + Auth0; rebuilt here from scratch with a simpler, relational stack focused on shipping one department end-to-end first.
