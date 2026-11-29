# AEA Project Hub

A centralised digital platform for the **All Engineers Association (AEA)** to showcase engineering projects, track GitHub development activity, and recognise member contributions.

> **Leadership:** Sajid Ikbal (Tech Lead) · Ayush Chowdhury (Tech Co-Lead)

---

## Overview

AEA Project Hub aggregates repository metadata, commits, pull requests, issues, and contributor records into unified Project and Member Dashboards, backed by Supabase Authentication, PostgreSQL Row-Level Security (RLS), and a NestJS Fastify REST API.

---

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Monorepo** | `pnpm` workspaces + Turborepo (`turbo`) | Task orchestration, caching, and parallel dev/build/lint pipelines |
| **Frontend** | Next.js 16 (App Router, Turbopack), TypeScript, Tailwind CSS v4, Framer Motion | Dark-and-ember UI for Public Directory, Dashboards, and Admin Panel |
| **Backend** | NestJS 12 (`@nestjs/platform-fastify`), TypeScript, `class-validator` | REST APIs, Supabase JWT & RBAC guards, DTO validation |
| **Database & Auth** | Supabase (PostgreSQL, Auth, RLS, `@supabase/ssr`) | Application storage, session management, role-gated access control |
| **Code Quality** | Prettier (4-space, single quotes, `printWidth: 120`), `oxlint`, `eslint` | Consistent formatting and strict linting across packages |

---

## Monorepo Structure

```text
project-hub/
├── turbo.json                  # Turborepo task pipeline (dev, build, lint, format, test)
├── pnpm-workspace.yaml         # Workspace packages: backend, frontend
├── package.json                # Root Turborepo & workspace scripts
├── .prettierrc / .prettierignore
├── supabase/
│   ├── migrations/
│   │   └── 0001_init_schema.sql
│   ├── seed.sql
│   └── README.md
├── backend/                    # NestJS API (Fastify adapter)
│   ├── .env.example
│   └── src/
│       ├── supabase/           # Global SupabaseModule & SupabaseService
│       ├── auth/               # JwtAuthGuard, RolesGuard, @Roles(), @CurrentUser(), GET /auth/me
│       ├── members/            # Members CRUD, public projection, /members/me
│       └── projects/           # Public directory, /projects/:id/dashboard, admin CRUD
└── frontend/                   # Next.js App Router UI
    ├── .env.local.example
    ├── middleware.ts           # Protects /dashboard/* and /admin/* (admin role verified via API)
    ├── lib/
    │   ├── api.ts              # Fetch wrapper attaching Supabase Bearer access_token
    │   └── supabase/           # @supabase/ssr browser & server clients
    ├── components/             # Aceternity-inspired UI, skeletons, auth nav, directory, dashboard tabs
    └── app/
        ├── (public)/           # /, /projects/[id], /members/[username], /login
        ├── (member)/           # /dashboard
        └── (admin)/            # /admin, /admin/projects, /admin/members, /admin/repositories, /admin/analytics
```

---

## Prerequisites

- **Node.js** (v20+ recommended; tested on v24)
- **pnpm** (`11.x` — this repository uses `pnpm` exclusively; never use `npm` or `yarn`)
- **Supabase Project** (with `0001_init_schema.sql` and `seed.sql` applied via Supabase CLI)

---

## Getting Started

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Configure Environment Variables

**Backend (`backend/.env`):** copy [backend/.env.example](file:///d:/Projects/project-hub/backend/.env.example):

```env
SUPABASE_URL=https://<your-project-ref>.supabase.co
SUPABASE_SECRET_KEY=<your-supabase-secret-key>
PORT=3001
```

**Frontend (`frontend/.env.local`):** copy [frontend/.env.local.example](file:///d:/Projects/project-hub/frontend/.env.local.example):

```env
NEXT_PUBLIC_SUPABASE_URL=https://<your-project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<your-supabase-publishable-key>
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### 3. Run Development Servers

```bash
# Run both backend (:3001) and frontend (:3000) in parallel via Turborepo
pnpm dev

# Or run individually
pnpm dev:backend
pnpm dev:frontend
```

### 4. Build, Lint & Format

```bash
pnpm build     # Turborepo build across backend & frontend
pnpm lint      # oxlint (backend) + eslint (frontend)
pnpm format    # Prettier across backend & frontend
```

---

## Implemented API Endpoints (`/backend`)

| Module | Endpoint | Auth / Role | Description |
|---|---|---|---|
| **Auth** | `GET /auth/me` | `JwtAuthGuard` | Returns authenticated Supabase user (`id`, `email`) and linked `members` row |
| **Members** | `GET /members` | Public | Lists members with public fields only (`id`, `name`, `role`, `github_username`) |
| **Members** | `GET /members/:id` | Public | Single member with public fields only |
| **Members** | `GET /members/me` | `JwtAuthGuard` | Full profile for signed-in user (matched by `user_id`) |
| **Members** | `PATCH /members/me` | `JwtAuthGuard` | Updates own `name` and `github_username` only |
| **Members** | `POST /members` | `admin` | Onboards a new member row |
| **Members** | `PATCH /members/:id` | `admin` | Full member update including `role` and `user_id` linking |
| **Members** | `DELETE /members/:id` | `admin` | Deletes a member row |
| **Projects** | `GET /projects` | Public | Lists projects with `search`, `category`, and `status` filters |
| **Projects** | `GET /projects/:id` | Public | Single project core fields |
| **Projects** | `GET /projects/:id/dashboard` | Public | Project metadata, linked repository, analytics, contributors, and 10 latest activities |
| **Projects** | `POST /projects` | `admin` | Creates a new project |
| **Projects** | `PATCH /projects/:id` | `admin` | Updates project fields |
| **Projects** | `DELETE /projects/:id` | `admin` | Deletes a project (cascades to linked tables) |

---

## Roadmap & Upcoming Modules

- **Backend:** `repositories` CRUD & sync trigger, `github-sync` (Octokit ingestion + rate-limit handling + `@nestjs/schedule` cron), `dashboards` (`GET /members/:id/dashboard`), and `analytics` (platform-wide stats)
- **Frontend:** Wiring Admin Panel (`/admin/*`) CRUD and Member Dashboard per-project contribution breakdown to live backend endpoints

---

## Conventions

- **Package Manager:** Use `pnpm` exclusively. Only the root `pnpm-lock.yaml` should exist.
- **Strict TypeScript:** Enabled in both `backend` and `frontend`.
- **Decoupled Architecture:** The frontend communicates with the backend exclusively via REST APIs and never accesses the database directly.
- **Secrets:** Never commit `.env` or `.env.local` files. Document required variables in `.env.example` / `.env.local.example`.
