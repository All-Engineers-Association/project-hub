-- 0001_init_schema.sql
-- Initial Supabase PostgreSQL schema and Row-Level Security policies for AEA Project Hub.

-- =============================================================================
-- Tables
-- =============================================================================

create table public.members (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references auth.users(id) on delete set null,
  aea_member_id text unique not null,
  name text not null,
  role text not null default 'member' check (role in ('member', 'admin')),
  github_username text,
  created_at timestamptz not null default now()
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  category text not null check (category in ('Web', 'AI/ML', 'Systems', 'Research')),
  status text not null default 'Active' check (status in ('Active', 'Completed', 'On Hold')),
  created_at timestamptz not null default now()
);

create table public.repositories (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  repo_owner text not null,
  repo_name text not null,
  last_synced_at timestamptz,
  unique (repo_owner, repo_name)
);

create table public.member_projects (
  member_id uuid not null references public.members(id) on delete cascade,
  project_id uuid not null references public.projects(id) on delete cascade,
  project_role text not null default 'Contributor',
  primary key (member_id, project_id)
);

create table public.project_analytics (
  project_id uuid primary key references public.projects(id) on delete cascade,
  total_commits int not null default 0,
  total_prs int not null default 0,
  total_issues int not null default 0,
  updated_at timestamptz not null default now()
);

create table public.github_activities (
  id uuid primary key default gen_random_uuid(),
  repository_id uuid not null references public.repositories(id) on delete cascade,
  activity_type text not null check (activity_type in ('commit', 'pr', 'issue')),
  author_github text not null,
  message text,
  occurred_at timestamptz not null
);

-- =============================================================================
-- Indexes
-- =============================================================================

create index idx_repositories_project_id
  on public.repositories (project_id);

create index idx_github_activities_repository_id
  on public.github_activities (repository_id);

create index idx_github_activities_occurred_at_desc
  on public.github_activities (occurred_at desc);

create index idx_member_projects_project_id
  on public.member_projects (project_id);

-- =============================================================================
-- Helper Functions
-- =============================================================================

create or replace function public.is_admin(uid uuid)
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select exists (
    select 1
    from public.members m
    join auth.users u on u.id = m.user_id
    where u.id = uid
      and m.role = 'admin'
  );
$$;

-- =============================================================================
-- Row-Level Security (RLS)
-- =============================================================================

alter table public.members enable row level security;
alter table public.projects enable row level security;
alter table public.repositories enable row level security;
alter table public.member_projects enable row level security;
alter table public.project_analytics enable row level security;
alter table public.github_activities enable row level security;

-- projects: public read; admin-only write
create policy "Public read access on projects"
  on public.projects for select
  to anon, authenticated
  using (true);

create policy "Admin insert access on projects"
  on public.projects for insert
  to authenticated
  with check (public.is_admin(auth.uid()));

create policy "Admin update access on projects"
  on public.projects for update
  to authenticated
  using (public.is_admin(auth.uid()))
  with check (public.is_admin(auth.uid()));

create policy "Admin delete access on projects"
  on public.projects for delete
  to authenticated
  using (public.is_admin(auth.uid()));

-- repositories: public read; admin-only write
create policy "Public read access on repositories"
  on public.repositories for select
  to anon, authenticated
  using (true);

create policy "Admin insert access on repositories"
  on public.repositories for insert
  to authenticated
  with check (public.is_admin(auth.uid()));

create policy "Admin update access on repositories"
  on public.repositories for update
  to authenticated
  using (public.is_admin(auth.uid()))
  with check (public.is_admin(auth.uid()));

create policy "Admin delete access on repositories"
  on public.repositories for delete
  to authenticated
  using (public.is_admin(auth.uid()));

-- project_analytics: public read; writes performed by backend service_role only
create policy "Public read access on project_analytics"
  on public.project_analytics for select
  to anon, authenticated
  using (true);

-- github_activities: public read; writes restricted to backend service_role only (bypasses RLS)
create policy "Public read access on github_activities"
  on public.github_activities for select
  to anon, authenticated
  using (true);

-- members:
-- Known v1 simplification: SELECT is open to anon/authenticated; restricting
-- returned columns to public profile fields only is enforced at the NestJS API
-- and frontend layers rather than at the RLS layer.
create policy "Public read access on members"
  on public.members for select
  to anon, authenticated
  using (true);

create policy "Admin insert access on members"
  on public.members for insert
  to authenticated
  with check (public.is_admin(auth.uid()));

create policy "Admin update access on members"
  on public.members for update
  to authenticated
  using (public.is_admin(auth.uid()))
  with check (public.is_admin(auth.uid()));

create policy "Admin delete access on members"
  on public.members for delete
  to authenticated
  using (public.is_admin(auth.uid()));

-- member_projects: public read; admin-only write
create policy "Public read access on member_projects"
  on public.member_projects for select
  to anon, authenticated
  using (true);

create policy "Admin insert access on member_projects"
  on public.member_projects for insert
  to authenticated
  with check (public.is_admin(auth.uid()));

create policy "Admin update access on member_projects"
  on public.member_projects for update
  to authenticated
  using (public.is_admin(auth.uid()))
  with check (public.is_admin(auth.uid()));

create policy "Admin delete access on member_projects"
  on public.member_projects for delete
  to authenticated
  using (public.is_admin(auth.uid()));
