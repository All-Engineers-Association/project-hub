# AGENTS.md

## Project Overview
**AEA Project Hub** is a centralised digital platform for the All Engineers Association (AEA). It showcases AEA projects, tracks GitHub development activity, and recognises member engineering contributions.

**Vision:** A unified ecosystem where AEA projects can be discovered, development activity can be tracked, and member contributions are recognised — by integrating with the GitHub REST API to aggregate commits, pull requests, issues, and contributor records into Project and Member Dashboards.

**Leadership:** Sajid Ikbal (Tech Lead), Ayush Chowdhury (Tech Co-Lead)

---

## Working Agreement
**The agent does all hands-on work.** The human will only provide prompts/instructions — the agent is responsible for running every command itself (scaffolding, installing dependencies, creating files/folders, writing code, running builds, migrations, etc.). Never respond with "run this command" or "you'll need to..." — execute it directly. Only surface a step back to the human when it genuinely requires something only they can provide (e.g. an API key/secret, a decision between options, approving a destructive action).

---

## Monorepo Setup
This project **is a monorepo**, managed with **pnpm workspaces**. This is a final decision — do not propose splitting into multiple repos.

### Structure
```
/aea-project-hub
├── pnpm-workspace.yaml
├── package.json          (root — workspace scripts only, no app code)
├── backend/              (NestJS API)
└── frontend/             (Next.js UI)
```

### Setup steps the agent must perform (in order, on first run)
1. `git init` at repo root (if not already a repo)
2. `pnpm init` at repo root
3. Create `pnpm-workspace.yaml`:
   ```yaml
   packages:
     - "backend"
     - "frontend"
   ```
4. Add root `package.json` workspace scripts:
   ```json
   {
     "name": "aea-project-hub",
     "private": true,
     "scripts": {
       "dev:backend": "pnpm --filter backend dev",
       "dev:frontend": "pnpm --filter frontend dev",
       "build": "pnpm --filter backend build && pnpm --filter frontend build"
     }
   }
   ```
5. Scaffold backend: `pnpm dlx @nestjs/cli new backend --package-manager pnpm`
6. Scaffold frontend: `pnpm dlx create-next-app@latest frontend --typescript --tailwind --app --use-pnpm`
7. Create root `.gitignore`:
   ```
   node_modules/
   .env
   .env.local
   dist/
   .next/
   ```
8. Each package (`backend`, `frontend`) keeps its own `package.json`, `tsconfig.json`, and dependencies — never hoist app dependencies into the root `package.json`.

### Optional future addition
A `/shared` package for types/DTOs shared between NestJS and Next.js — only add this once the API schema stabilizes, not upfront.

---

## Package Manager
**Use `pnpm` exclusively. Never use `npm` or `yarn`, anywhere in this repo.**

- Install: `pnpm install` (run at root — installs for all workspace packages)
- Add dependency to a specific package: `pnpm --filter backend add <package>` / `pnpm --filter frontend add <package>`
- Add dev dependency: `pnpm --filter <package> add -D <package>`
- Run a package's script: `pnpm --filter <package> run <script>`
- Only `pnpm-lock.yaml` should ever exist at root — never `package-lock.json` or `yarn.lock`. Delete and regenerate if one appears by mistake.

---

## Tech Stack

| Component | Technology | Responsibility |
|---|---|---|
| Frontend | Next.js 14 (App Router) + Aceternity UI | Responsive SPA/SSR for Directory, Dashboards, Admin Panel |
| Backend | NestJS (Fastify adapter) | REST APIs, RBAC enforcement, validation, GitHub sync |
| Database & Auth | Supabase (PostgreSQL + Auth + RLS) | App storage, cached GitHub activity, AEA Member ID auth |
| External API | GitHub REST API (Octokit) | Repository metadata, commits, PRs, issues, contributors |

Communication: Next.js frontend ↔ NestJS backend over JSON/JWT (Supabase-issued JWT, verified by the backend).

---

## Backend (`/backend`)

### Stack
- NestJS with `@nestjs/platform-fastify`
- `@supabase/supabase-js` (service-role client, backend-only)
- Octokit (`@octokit/rest`) for GitHub REST API
- `class-validator` / `class-transformer` for DTO validation
- `@nestjs/schedule` for cron-based sync jobs

### Modules
1. **auth** — `JwtAuthGuard` (validates Supabase JWT), `RolesGuard` + `@Roles()` decorator (Public / Member / Administrator)
2. **members** — CRUD; Admin full access, Member reads/updates own profile only
3. **projects** — Public read (list + filter by category/tech/status), Admin-only write
4. **repositories** — Admin-only CRUD; links project → GitHub repo; `POST /repositories/:id/sync` (Admin only)
5. **github-sync** — Fetches commits/PRs/issues via Octokit, upserts into `github_activities`, updates `project_analytics` and `last_synced_at`. Must handle GitHub rate limits gracefully (403/429 → skip sync, log, serve existing cached data). Exposed both on-demand and via scheduled cron (cadence TBD — see Open Decisions).
6. **dashboards** — `GET /projects/:id/dashboard` (public), `GET /members/:id/dashboard` (own or Admin)
7. **analytics** — Admin-only, platform-wide stats

### Database Schema (Supabase SQL migrations, not ORM-managed)
- `members`: id, aea_member_id (UNIQUE), name, role, github_username
- `projects`: id, name, description, category, status, created_at
- `repositories`: id, project_id (FK), repo_owner, repo_name, last_synced_at
- `member_projects` (M:N): member_id (FK), project_id (FK), project_role
- `project_analytics`: project_id (FK), total_commits, total_prs, total_issues
- `github_activities` (cache): id, repository_id (FK), activity_type, author_github, occurred_at

### Security
- Enable Row-Level Security on all tables
- Public read: projects, repositories, project_analytics, github_activities, public member profile fields
- Admin-only tables/writes: enforced primarily via NestJS `RolesGuard`; RLS is defense-in-depth, not the sole gate
- GitHub tokens & Supabase service key: backend env vars only — never in frontend code, never committed
- Session/JWT validation on all protected routes

---

## Frontend (`/frontend`)

### Stack
- Next.js 14+, App Router, TypeScript
- Tailwind CSS + Aceternity UI (https://ui.aceternity.com/) components
- Requires: `framer-motion`, `clsx`, `tailwind-merge`
- Supabase client SDK for session/auth state

### Pages & Component Mapping
1. **Public Directory (`/`)** — Hero with Aceternity Background Beams/Spotlight; project grid via Bento Grid or 3D Card Effect; functional (plain Tailwind) search/filter bar; CTAs via Hover Border Gradient/Moving Border
2. **Project Dashboard (`/projects/[id]`)** — Overview header; Tabs or Sticky Scroll Reveal for Overview/Activity/Contributors; stat cards (Card Hover Effect); Timeline component for activity feed
3. **Member Dashboard (`/members/[id]`)** — Profile card (Card Spotlight); cross-project contributions; Bento Grid for aggregated stats
4. **Admin Panel (`/admin/*`)** — Functional over flashy; standard table/form layouts, Aceternity accents limited to primary buttons; gated behind Administrator role
5. **Auth (`/login`)** — Supabase Auth form, minimal backdrop animation, kept accessible/plain

### Layout
- Route groups: `(public)`, `(member)`, `(admin)` with separate nav flows
- Server Components by default (SSR/SSG for directory & dashboards — SEO per OBJ-1); Client Components only where interactivity requires it
- `middleware.ts` protects `/admin` and own-`/members/[id]` routes, redirects unauthenticated users to `/login`

### Design Standard
Clean, modern **dark-and-ember** interface (near-black background, orange/amber accents). Responsive across desktop, tablet, mobile. Clear empty/error states when repos are unlinked or syncing. Reserve heavier Aceternity effects (beams, spotlight, 3D cards) for public-facing pages; keep Admin Panel animation-light for clarity and speed.

---

## Roles & Permissions (reference)

| Capability | Public Visitor | AEA Member | Administrator |
|---|---|---|---|
| Browse/search/filter projects | Yes | Yes | Yes |
| View public dashboards & GitHub links | Yes | Yes | Yes |
| Explore member technical profiles | Public only | Yes | Yes |
| Personal Member Dashboard | No | Yes | Yes |
| Track personal commits/PRs/issues | No | Yes | Yes |
| Add/edit/archive projects | No | No | Yes |
| Manage member accounts/roles | No | No | Yes |
| Assign repos & trigger sync | No | No | Yes |
| Manage categories/settings | No | No | Yes |
| Platform-wide analytics | No | No | Yes |

---

## Out of Scope (v1)
- In-app code hosting, PR reviews, issue commenting (stays on GitHub)
- Real-time internal chat / DMs
- Automated CI/CD pipeline execution or deployment triggers
- Non-GitHub VCS providers (GitLab, Bitbucket)
- OAuth-based GitHub username linking (v1: admin-assigned `github_username`)

## Open Decisions
- Hosting provider (frontend & backend) — TBD
- GitHub sync cadence: scheduled cron vs. webhooks vs. TTL cache
- GitHub username linking: admin-assigned (v1 default) vs. profile edit vs. OAuth
- Repo visibility: public AEA repos only vs. private org repos

---

## General Conventions
- TypeScript, strict mode, in both packages
- Backend and frontend fully decoupled — frontend talks to backend only via REST API, never direct DB access
- Commit `.env.example` in both folders documenting required env vars; never commit actual secrets
- Keep PRD acceptance criteria (Section 10) in mind as the definition of "done" for v1