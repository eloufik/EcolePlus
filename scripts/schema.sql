-- (same schema as previous message) --
-- User
create table if not exists public."User" (
  id uuid primary key default gen_random_uuid(),
  role text check (role in ('eleve','parent','enseignant','admin')) not null,
  email text unique not null,
  locale text default 'fr-CA',
  consent boolean default false,
  created_at timestamptz default now()
);

-- Student
create table if not exists public."Student" (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public."User"(id) on delete cascade,
  grade int check (grade between 1 and 6) not null,
  prefs_accessibilite jsonb default '{}'::jsonb,
  goals jsonb default '{}'::jsonb
);

-- GuardianLink
create table if not exists public."GuardianLink" (
  guardian_user_id uuid references public."User"(id) on delete cascade,
  student_id uuid references public."Student"(id) on delete cascade,
  relation text,
  primary key (guardian_user_id, student_id)
);

-- Skill
create table if not exists public."Skill" (
  id uuid primary key default gen_random_uuid(),
  domaine text not null,
  sous_competence text not null,
  grade int check (grade between 1 and 6) not null
);

-- LessonCapsule
create table if not exists public."LessonCapsule" (
  id uuid primary key default gen_random_uuid(),
  skill_id uuid references public."Skill"(id) on delete cascade,
  html_md text not null,
  images jsonb default '[]'::jsonb,
  audio_url text,
  checks jsonb not null
);

-- ExerciseTemplate
create table if not exists public."ExerciseTemplate" (
  id uuid primary key default gen_random_uuid(),
  type text check (type in ('qcm','entree_libre','glisser_deposer','dictee_audio','lecture_haute')),
  skill_id uuid references public."Skill"(id),
  meta_difficulte text
);

-- ExerciseInstance
create table if not exists public."ExerciseInstance" (
  id uuid primary key default gen_random_uuid(),
  template_id uuid references public."ExerciseTemplate"(id),
  payload_json jsonb not null,
  generated_by_ai boolean default true,
  theme text
);

-- Attempt
create table if not exists public."Attempt" (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references public."Student"(id) on delete cascade,
  exercise_id uuid references public."ExerciseInstance"(id) on delete cascade,
  reponses jsonb, score numeric, duree int, erreurs_types jsonb, ts timestamptz default now()
);

-- Assignment
create table if not exists public."Assignment" (
  id uuid primary key default gen_random_uuid(),
  creator_user_id uuid references public."User"(id),
  student_id uuid references public."Student"(id),
  class_id uuid,
  parametres jsonb, echeance date
);

-- ReportCache
create table if not exists public."ReportCache" (
  student_id uuid references public."Student"(id) on delete cascade,
  periode text,
  agregats_json jsonb,
  primary key (student_id, periode)
);