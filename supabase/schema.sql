-- coren-bridge relational schema (Supabase / Postgres)
-- Run this in your Supabase SQL Editor.

create extension if not exists "pgcrypto";

create table if not exists universities (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  country text not null default 'Nigeria',
  created_at timestamptz not null default now()
);

create table if not exists departments (
  id uuid primary key default gen_random_uuid(),
  university_id uuid references universities(id) on delete cascade,
  name text not null,
  code text not null,
  created_at timestamptz not null default now(),
  unique (university_id, code)
);

create table if not exists courses (
  id uuid primary key default gen_random_uuid(),
  department_id uuid references departments(id) on delete cascade,
  level int not null check (level in (100, 200, 300, 400, 500)),
  semester int not null check (semester in (1, 2)),
  code text not null,
  title text not null,
  local_summary text,
  global_equivalent text,
  alignment_score int not null default 0 check (alignment_score between 0 and 100),
  created_at timestamptz not null default now()
);

create table if not exists topics (
  id uuid primary key default gen_random_uuid(),
  course_id uuid references courses(id) on delete cascade,
  order_index int not null default 0,
  title text not null,
  track text not null check (track in ('local', 'global', 'both')),
  exam_weight text,
  global_resource_url text,
  global_resource_label text,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists topic_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  topic_id uuid references topics(id) on delete cascade,
  completed boolean not null default false,
  updated_at timestamptz not null default now(),
  unique (user_id, topic_id)
);

create table if not exists syllabus_uploads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  course_code text,
  file_path text not null,
  status text not null default 'pending' check (status in ('pending', 'parsed', 'failed')),
  parsed_json jsonb,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table universities enable row level security;
alter table departments enable row level security;
alter table courses enable row level security;
alter table topics enable row level security;
alter table topic_progress enable row level security;
alter table syllabus_uploads enable row level security;

-- Public read for curriculum catalog
create policy "Public read universities" on universities for select using (true);
create policy "Public read departments" on departments for select using (true);
create policy "Public read courses" on courses for select using (true);
create policy "Public read topics" on topics for select using (true);

-- Per-user progress policies
create policy "Users manage own progress"
  on topic_progress for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Per-user syllabus uploads
create policy "Users view own uploads"
  on syllabus_uploads for select
  using (auth.uid() = user_id);

create policy "Users insert own uploads"
  on syllabus_uploads for insert
  with check (auth.uid() = user_id);
