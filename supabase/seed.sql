-- seed.sql
-- Sample seed data for AEA Project Hub (aligned with frontend mock data).

-- =============================================================================
-- Members
-- =============================================================================
insert into public.members (id, aea_member_id, name, role, github_username)
values
  ('11111111-1111-4111-8111-111111111101', 'AEA-2026-001', 'Sajid Ikbal', 'admin', 'sajidikbal'),
  ('11111111-1111-4111-8111-111111111102', 'AEA-2026-002', 'Ayush Chowdhury', 'admin', 'ayushchowdhury'),
  ('11111111-1111-4111-8111-111111111103', 'AEA-2026-003', 'Meera Nair', 'member', 'meeranair')
on conflict (aea_member_id) do nothing;

-- =============================================================================
-- Projects
-- =============================================================================
insert into public.projects (id, name, description, category, status, created_at)
values
  (
    '22222222-2222-4222-8222-222222222201',
    'AEA Project Hub',
    'Centralised digital platform for discovering AEA engineering projects, aggregating GitHub commits, PRs, and issues, and recognising member contributions.',
    'Web',
    'Active',
    '2026-10-12T00:00:00Z'
  ),
  (
    '22222222-2222-4222-8222-222222222202',
    'EmberRAG Assistant',
    'Retrieval-augmented generation pipeline tailored for internal AEA technical RFCs, lab manuals, and onboarding documentation with citation tracking.',
    'AI/ML',
    'Active',
    '2026-08-24T00:00:00Z'
  ),
  (
    '22222222-2222-4222-8222-222222222203',
    'Telemetry Mesh',
    'Lightweight distributed observability agent collecting host metrics and eBPF syscall traces from student cluster nodes with low memory overhead.',
    'Systems',
    'Active',
    '2026-07-05T00:00:00Z'
  ),
  (
    '22222222-2222-4222-8222-222222222204',
    'CircuitVision',
    'Computer vision model and web annotation tool that detects solder defects and missing SMD components on custom PCB prototypes.',
    'AI/ML',
    'Completed',
    '2026-03-18T00:00:00Z'
  )
on conflict (id) do nothing;

-- =============================================================================
-- Repositories
-- =============================================================================
insert into public.repositories (id, project_id, repo_owner, repo_name, last_synced_at)
values
  (
    '33333333-3333-4333-8333-333333333301',
    '22222222-2222-4222-8222-222222222201',
    'aea-tech',
    'aea-project-hub',
    '2026-11-29T12:15:00Z'
  ),
  (
    '33333333-3333-4333-8333-333333333302',
    '22222222-2222-4222-8222-222222222202',
    'aea-ai',
    'ember-rag-assistant',
    '2026-11-29T11:45:00Z'
  ),
  (
    '33333333-3333-4333-8333-333333333303',
    '22222222-2222-4222-8222-222222222203',
    'aea-systems',
    'telemetry-mesh',
    '2026-11-29T10:30:00Z'
  ),
  (
    '33333333-3333-4333-8333-333333333304',
    '22222222-2222-4222-8222-222222222204',
    'aea-tech',
    'circuitvision',
    '2026-11-28T22:10:00Z'
  )
on conflict (repo_owner, repo_name) do nothing;

-- =============================================================================
-- Member <-> Project Assignments
-- =============================================================================
insert into public.member_projects (member_id, project_id, project_role)
values
  ('11111111-1111-4111-8111-111111111101', '22222222-2222-4222-8222-222222222201', 'Tech Lead'),
  ('11111111-1111-4111-8111-111111111102', '22222222-2222-4222-8222-222222222201', 'Tech Co-Lead'),
  ('11111111-1111-4111-8111-111111111103', '22222222-2222-4222-8222-222222222201', 'Contributor'),
  ('11111111-1111-4111-8111-111111111102', '22222222-2222-4222-8222-222222222202', 'Contributor'),
  ('11111111-1111-4111-8111-111111111102', '22222222-2222-4222-8222-222222222204', 'Frontend Contributor')
on conflict (member_id, project_id) do nothing;

-- =============================================================================
-- Project Analytics
-- =============================================================================
insert into public.project_analytics (project_id, total_commits, total_prs, total_issues, updated_at)
values
  ('22222222-2222-4222-8222-222222222201', 342, 48, 29, '2026-11-29T12:15:00Z'),
  ('22222222-2222-4222-8222-222222222202', 215, 34, 19, '2026-11-29T11:45:00Z'),
  ('22222222-2222-4222-8222-222222222203', 189, 27, 14, '2026-11-29T10:30:00Z'),
  ('22222222-2222-4222-8222-222222222204', 96, 16, 11, '2026-11-28T22:10:00Z')
on conflict (project_id) do nothing;

-- =============================================================================
-- GitHub Activities
-- =============================================================================
insert into public.github_activities (id, repository_id, activity_type, author_github, message, occurred_at)
values
  (
    '44444444-4444-4444-8444-444444444401',
    '33333333-3333-4333-8333-333333333301',
    'pr',
    'ayushchowdhury',
    'feat(frontend): add Public Project Directory with Bento Grid',
    '2026-11-29T11:30:00Z'
  ),
  (
    '44444444-4444-4444-8444-444444444402',
    '33333333-3333-4333-8333-333333333301',
    'commit',
    'sajidikbal',
    'feat(backend): configure Fastify adapter and health check',
    '2026-11-28T19:15:00Z'
  ),
  (
    '44444444-4444-4444-8444-444444444403',
    '33333333-3333-4333-8333-333333333301',
    'issue',
    'meeranair',
    'Handle GitHub REST API 403/429 rate-limit backoff gracefully',
    '2026-11-27T14:40:00Z'
  ),
  (
    '44444444-4444-4444-8444-444444444404',
    '33333333-3333-4333-8333-333333333302',
    'pr',
    'ayushchowdhury',
    'feat(retrieval): hybrid BM25 + pgvector reranking pipeline',
    '2026-11-28T15:20:00Z'
  ),
  (
    '44444444-4444-4444-8444-444444444405',
    '33333333-3333-4333-8333-333333333303',
    'commit',
    'sajidikbal',
    'perf(ringbuf): reduce eBPF perf event polling latency',
    '2026-11-29T06:40:00Z'
  )
on conflict (id) do nothing;
