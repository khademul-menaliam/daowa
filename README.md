# DAOWA — Healthcare Ecosystem Platform

> **"Healthcare, Within Reach."**  
> Multi-business SaaS healthcare platform for Bangladesh with **3 core dashboards** (**User**, **Business Admin**, and **SaaS / Super Admin**) across Web, Tablet POS, and future Mobile apps.

---

## Tech Stack & Phased Workflow

> **Current Focus:** **Phase 1 — Frontend Only (`apps/web`)**.  
> Backend business logic, NestJS architecture, and Supabase database design are **not finalized yet** and will be planned **after the frontend is approved**.

| Layer | Technology | Target Directory | Status |
| :--- | :--- | :--- | :--- |
| **Frontend (Phase 1)** | Next.js (App Router, TypeScript, Tailwind CSS) | `apps/web` | Active Focus |
| **Backend & Business Logic (Phase 2)** | NestJS (TypeScript) — *architecture TBD after FE approval* | `apps/api` | Pending FE Approval |
| **Database (Phase 2)** | Supabase (PostgreSQL) — *schema TBD after FE approval* | `supabase/` | Pending FE Approval |
| **Mobile App (Future)** | Consumes future NestJS API | `apps/mobile` | Future |
| **UI Design Source of Truth** | Stitch Project `4045012522716731090` | `docs/04-stitch-design-system.md` | Ready |

---

## Documentation Index

- **[AGENTS.md](./AGENTS.md)** — **Start here for AI Agents.** Defines strict phase isolation rules and command triggers (`"start frontend"`, `"start backend"`, `"connect frontend to backend"`, `"start mobile"`).
- **[docs/01-architecture.md](./docs/01-architecture.md)** — System architecture, monorepo structure, user roles, and API-first decoupling for web + mobile.
- **[docs/02-frontend-nextjs.md](./docs/02-frontend-nextjs.md)** — Phase 1 Next.js frontend specification, route map, and mock-data layer.
- **[docs/03-backend-nestjs-supabase.md](./docs/03-backend-nestjs-supabase.md)** — Phase 2 NestJS + Supabase backend specification, modules, auth, and RBAC.
- **[docs/04-stitch-design-system.md](./docs/04-stitch-design-system.md)** — Complete Stitch UI design tokens (`DAOWA — Master UI Design System`) and all 30 screen IDs.
- **[docs/05-api-and-database.md](./docs/05-api-and-database.md)** — Core Supabase PostgreSQL tables and REST API (`/api/v1`) contracts.
- **[docs/06-roadmap-and-phases.md](./docs/06-roadmap-and-phases.md)** — Phased execution checklist and milestones.

---

## Quick Commands for AI Agents

When working in this repository, you can trigger a specific phase by saying:
- **"Let's start the frontend"** → Agent builds **only** `apps/web` (Next.js) using Stitch UI screens and typed mock services.
- **"Let's start the backend"** → Agent builds **only** `apps/api` (NestJS) and Supabase schema/migrations.
- **"Connect frontend to backend"** → Agent replaces `apps/web` mock services with live NestJS `/api/v1` calls.
- **"Let's start mobile"** → Agent initializes `apps/mobile` against the existing NestJS `/api/v1` + OpenAPI spec.

