-- D V Consultancy: Normalized PostgreSQL / Supabase Schema
-- Migration: 0001_initial_schema.sql
-- Security: Row Level Security (RLS) enabled on all user/PII tables.

create extension if not exists "pgcrypto";
create extension if not exists "pg_trgm";

-- ============================================================================
-- 1. ENUMS
-- ============================================================================
create type app_role as enum ('candidate', 'employer', 'recruiter', 'admin', 'super_admin');
create type verification_status as enum ('pending', 'under_review', 'verified', 'rejected', 'suspended');
create type job_status as enum ('draft', 'pending_approval', 'active', 'paused', 'closed', 'expired', 'rejected');
create type employment_type as enum ('full_time', 'part_time', 'contract', 'internship', 'apprenticeship');
create type work_mode as enum ('onsite', 'hybrid', 'remote');
create type application_status as enum (
  'submitted', 'screening', 'shortlisted', 'interview_scheduled',
  'offered', 'hired', 'rejected', 'withdrawn'
);
create type interview_mode as enum ('in_person', 'video', 'phone');
create type enquiry_type as enum ('general', 'candidate_counselling', 'employer_hiring', 'overseas_job', 'overseas_education');

-- ============================================================================
-- 2. CORE USERS & ROLES
-- ============================================================================
create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null,
  phone text,
  preferred_locale text not null default 'en' check (preferred_locale in ('en', 'hi', 'mr')),
  is_active boolean not null default true,
  deletion_requested_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  role app_role not null,
  assigned_by uuid references public.users(id),
  created_at timestamptz not null default now(),
  unique (user_id, role)
);

-- ============================================================================
-- 3. SKILLS & JOB CATEGORIES
-- ============================================================================
create table public.job_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  icon text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  category text,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- 4. CANDIDATES & RESUMES (Private by default)
-- ============================================================================
create table public.candidate_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.users(id) on delete cascade,
  headline text,
  bio text,
  current_city text default 'Nagpur',
  current_state text default 'Maharashtra',
  preferred_locations text[] not null default '{}',
  experience_years numeric(4,1) not null default 0,
  current_salary_inr int,
  expected_salary_inr int,
  highest_education text,
  education_details jsonb not null default '[]',
  work_history jsonb not null default '[]',
  profile_completion int not null default 0 check (profile_completion between 0 and 100),
  is_discoverable_by_verified_employers boolean not null default false,
  open_to_overseas boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.candidate_skills (
  candidate_id uuid not null references public.candidate_profiles(id) on delete cascade,
  skill_id uuid not null references public.skills(id) on delete cascade,
  proficiency int check (proficiency between 1 and 5),
  primary key (candidate_id, skill_id)
);

create table public.resumes (
  id uuid primary key default gen_random_uuid(),
  candidate_id uuid not null references public.candidate_profiles(id) on delete cascade,
  storage_path text not null,
  file_name text not null,
  mime_type text not null,
  file_size_bytes int not null,
  parsed_data jsonb,
  scan_status text not null default 'pending' check (scan_status in ('pending', 'clean', 'quarantined')),
  is_primary boolean not null default true,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- 5. EMPLOYERS & VERIFICATION
-- ============================================================================
create table public.employers (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null references public.users(id) on delete restrict,
  company_name text not null,
  slug text not null unique,
  industry text not null,
  company_size text,
  website_url text,
  city text not null default 'Nagpur',
  state text not null default 'Maharashtra',
  country text not null default 'India',
  address text,
  gstin_or_reg_no text,
  description text,
  verification_status verification_status not null default 'pending',
  verified_at timestamptz,
  verified_by uuid references public.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.employer_verifications (
  id uuid primary key default gen_random_uuid(),
  employer_id uuid not null references public.employers(id) on delete cascade,
  document_type text not null,
  storage_path text not null,
  status verification_status not null default 'pending',
  reviewer_id uuid references public.users(id),
  review_notes text,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- 6. RECRUITER PROFILES & JOBS
-- ============================================================================
create table public.recruiter_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.users(id) on delete cascade,
  department text,
  specialization text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.jobs (
  id uuid primary key default gen_random_uuid(),
  employer_id uuid not null references public.employers(id) on delete cascade,
  category_id uuid references public.job_categories(id),
  posted_by uuid not null references public.users(id),
  slug text not null unique,
  title text not null,
  department text,
  industry text not null,
  description text not null,
  responsibilities text,
  requirements text,
  city text not null,
  state text,
  country text not null default 'India',
  is_overseas boolean not null default false,
  employment_type employment_type not null default 'full_time',
  work_mode work_mode not null default 'onsite',
  min_experience_years numeric(4,1) not null default 0,
  max_experience_years numeric(4,1),
  salary_min int,
  salary_max int,
  salary_currency text not null default 'INR',
  education_required text,
  openings_count int not null default 1,
  status job_status not null default 'pending_approval',
  approved_by uuid references public.users(id),
  approved_at timestamptz,
  expires_at timestamptz,
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.job_skills (
  job_id uuid not null references public.jobs(id) on delete cascade,
  skill_id uuid not null references public.skills(id) on delete cascade,
  is_required boolean not null default true,
  primary key (job_id, skill_id)
);

-- ============================================================================
-- 7. APPLICATIONS, HISTORY, INTERVIEWS & SAVED ITEMS
-- ============================================================================
create table public.applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  candidate_id uuid not null references public.candidate_profiles(id) on delete cascade,
  resume_id uuid references public.resumes(id),
  cover_note text,
  status application_status not null default 'submitted',
  assigned_recruiter_id uuid references public.recruiter_profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (job_id, candidate_id)
);

create table public.application_history (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.applications(id) on delete cascade,
  from_status application_status,
  to_status application_status not null,
  changed_by uuid not null references public.users(id),
  note text,
  created_at timestamptz not null default now()
);

create table public.interviews (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.applications(id) on delete cascade,
  scheduled_by uuid not null references public.users(id),
  scheduled_at timestamptz not null,
  duration_minutes int not null default 30,
  mode interview_mode not null default 'in_person',
  location_or_link text not null,
  status text not null default 'scheduled' check (status in ('scheduled', 'completed', 'cancelled', 'rescheduled')),
  notes text,
  created_at timestamptz not null default now()
);

create table public.saved_jobs (
  candidate_id uuid not null references public.candidate_profiles(id) on delete cascade,
  job_id uuid not null references public.jobs(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (candidate_id, job_id)
);

-- ============================================================================
-- 8. CONSULTANCY MANAGEMENT, ENQUIRIES, AI, NOTIFICATIONS & AUDIT
-- ============================================================================
create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  enquiry_type enquiry_type not null,
  full_name text not null,
  email text not null,
  phone text not null,
  city text,
  target_country text,
  message text not null,
  status text not null default 'new' check (status in ('new', 'contacted', 'in_progress', 'closed')),
  assigned_to uuid references public.users(id),
  consent_given boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.counselling_records (
  id uuid primary key default gen_random_uuid(),
  candidate_id uuid not null references public.candidate_profiles(id) on delete cascade,
  recruiter_id uuid not null references public.recruiter_profiles(id),
  session_date timestamptz not null default now(),
  summary text not null,
  recommended_next_steps text,
  follow_up_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.ai_matching_results (
  id uuid primary key default gen_random_uuid(),
  candidate_id uuid not null references public.candidate_profiles(id) on delete cascade,
  job_id uuid not null references public.jobs(id) on delete cascade,
  score int not null check (score between 0 and 100),
  matched_skills text[] not null default '{}',
  missing_skills text[] not null default '{}',
  explanation text not null,
  model_used text not null,
  created_at timestamptz not null default now(),
  unique (candidate_id, job_id)
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  title text not null,
  body text not null,
  link text,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.consent_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  subject_email text not null,
  purpose text not null,
  granted boolean not null,
  policy_version text not null,
  ip_hash text,
  created_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);

-- ============================================================================
-- 9. INDEXES
-- ============================================================================
create index idx_jobs_status_active on public.jobs (status, expires_at) where status = 'active';
create index idx_jobs_location on public.jobs (city, state, country);
create index idx_jobs_title_trgm on public.jobs using gin (title gin_trgm_ops);
create index idx_applications_candidate on public.applications (candidate_id, created_at desc);
create index idx_applications_job on public.applications (job_id, status);
create index idx_notifications_user_unread on public.notifications (user_id, is_read) where is_read = false;
create index idx_audit_logs_actor_time on public.audit_logs (actor_id, created_at desc);

-- ============================================================================
-- 10. ROW LEVEL SECURITY (RLS) BASELINE
-- ============================================================================
alter table public.users enable row level security;
alter table public.user_roles enable row level security;
alter table public.candidate_profiles enable row level security;
alter table public.resumes enable row level security;
alter table public.employers enable row level security;
alter table public.jobs enable row level security;
alter table public.applications enable row level security;
alter table public.notifications enable row level security;
alter table public.consent_records enable row level security;
alter table public.audit_logs enable row level security;

-- Helper function for role checks
create or replace function public.has_role(target_role app_role)
returns boolean
language sql
stable
security definer
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = auth.uid() and role = target_role
  );
$$;

-- Public can read active, non-expired jobs
create policy "Public read active jobs" on public.jobs
  for select using (status = 'active' and (expires_at is null or expires_at > now()));

-- Users can read/update their own user record
create policy "Users manage own profile" on public.users
  for all using (id = auth.uid());

-- Candidates manage their own profile & resumes
create policy "Candidates manage own candidate_profile" on public.candidate_profiles
  for all using (user_id = auth.uid());

create policy "Candidates manage own resumes" on public.resumes
  for all using (
    exists (
      select 1 from public.candidate_profiles cp
      where cp.id = resumes.candidate_id and cp.user_id = auth.uid()
    )
  );

-- Notifications belong to user
create policy "Users read own notifications" on public.notifications
  for all using (user_id = auth.uid());
