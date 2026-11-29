# AEA Project Hub

A centralised digital platform for the **All Engineers Association (AEA)** to showcase engineering projects, track GitHub development activity, and recognise member contributions.

> **Leadership:** Sajid Ikbal (Tech Lead) · Ayush Chowdhury (Tech Co-Lead)

---

## Overview

AEA Project Hub aggregates repository metadata, commits, pull requests, issues, and contributor records from the GitHub REST API into unified Project and Member Dashboards, backed by role-based access control and cached analytics.

---

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend** | Next.js (App Router), TypeScript, Tailwind CSS, Aceternity UI | Public Project Directory, Project & Member Dashboards, Admin Panel |
| **Backend** | NestJS (`@nestjs/platform-fastify`), TypeScript | REST API, RBAC enforcement, DTO validation, GitHub sync |
| **Database & Auth** | Supabase (PostgreSQL, Auth, Row-Level Security) | Application storage, cached GitHub activity, AEA Member ID authentication |
| **External API** | GitHub REST API (`@octokit/rest`) | Commits, PRs, issues, and contributor aggregation |
| **Package Manager** | `pnpm` workspaces | Monorepo dependency and script management |

---

## Monorepo Structure

```text
aea-project-hub/
├── pnpm-workspace.yaml   # Workspace definition (backend, frontend)
├── package.json          # Root workspace scripts only
├── .gitignore
├── backend/              # NestJS API (Fastify adapter)
└── frontend/             # Next.js UI (App Router + Tailwind CSS)
```

---

## Prerequisites

- **Node.js** (v20+ recommended; tested on v24)
- **pnpm** (`11.x` — this repository uses `pnpm` exclusively; do not use `npm` or `yarn`)

---

## Getting Started

1. **Install dependencies** across all workspace packages from the repository root:

   ```bash
   pnpm install
   ```

2. **Start development servers:**

   ```bash
   # Start the NestJS backend (watch mode)
   pnpm run dev:backend

   # Start the Next.js frontend
   pnpm run dev:frontend
   ```

3. **Build both packages:**

   ```bash
   pnpm run build
   ```

### Useful Package Scripts

| Command | Description |
|---|---|
| `pnpm --filter backend test` | Run backend unit tests (`vitest`) |
| `pnpm --filter backend test:e2e` | Run backend end-to-end tests |
| `pnpm --filter backend lint` | Lint backend source and tests (`oxlint`) |
| `pnpm --filter frontend lint` | Lint frontend source (`eslint`) |

---

## Architecture & Planned Scope

### Backend (`/backend`)
- **auth:** Supabase JWT validation (`JwtAuthGuard`) and role-based access control (`RolesGuard`, `@Roles()`)
- **members:** Member CRUD (Admin full access; Member reads/updates own profile)
- **projects:** Public read with filtering by category, tech stack, and status; Admin-only write
- **repositories:** Admin-only project-to-GitHub repository linking and manual sync (`POST /repositories/:id/sync`)
- **github-sync:** Octokit-based ingestion into `github_activities` and `project_analytics` with rate-limit handling (`403`/`429`) and scheduled sync support
- **dashboards & analytics:** Public project dashboards, member contribution dashboards, and Admin-only platform-wide analytics

### Frontend (`/frontend`)
- **Route Groups:** `(public)`, `(member)`, `(admin)` with dedicated layouts and navigation
- **Pages:**
  - `/` — Public Project Directory with search and filtering
  - `/projects/[id]` — Project Dashboard (metrics, activity timeline, contributors)
  - `/members/[id]` — Member Dashboard (cross-project contributions & stats)
  - `/admin/*` — Administrator Panel (Projects, Members, Repositories, Analytics)
  - `/login` — Supabase authentication
- **Design Standard:** Dark-and-ember theme (near-black background with orange/amber accents), SSR/SSG for public pages, and `middleware.ts` route protection.

---

## Conventions

- **Package Manager:** Always use `pnpm` (`pnpm --filter <pkg> add <dep>`). Only the root `pnpm-lock.yaml` should exist.
- **Strict TypeScript:** Enabled in both `backend` and `frontend`.
- **Decoupled Architecture:** The frontend communicates with the backend exclusively via REST APIs and never accesses the database directly.
- **Secrets:** Never commit `.env` or `.env.local` files. Document required variables in `.env.example` inside each package.
