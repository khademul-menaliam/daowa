# AGENTS.md — AI Agent Instructions & Phase Router

This file governs how **any AI coding agent** works inside the `DAOWA` project (`d:\Herd\R&D_pp\DAOWA`).  
**Read this file first before creating files, installing packages, or writing code.**

---

## 1. Core Project Rules

1. **Strict Phase Isolation:** Never build backend code when asked to work on the frontend, and never build frontend code when asked to work on the backend—unless explicitly instructed to integrate them.
2. **Design Source of Truth:** All UI layouts, colors, typography, and components must follow Stitch project `projects/4045012522716731090` (**DAOWA Healthcare Ecosystem UI**) documented in [docs/04-stitch-design-system.md](./docs/04-stitch-design-system.md).
   - If `StitchMCP` is connected, use `get_screen` / `download_file` to inspect exact HTML/CSS and screenshots before implementing a screen.
3. **API-First for Future Mobile:** All business logic, pricing calculations, prescription validation, and RBAC must live in **NestJS (`apps/api`)**, never inside Next.js Server Actions or direct client-side Supabase queries. Next.js and the future mobile app must both consume NestJS `/api/v1/*` endpoints.
4. **Regional Context (Bangladesh):** Use `৳` (BDT) with `tabular-nums`, local addresses (Dhanmondi, Gulshan 2, Banani, Uttara, Chattogram), BMDC registration numbers for doctors, DGDA-compliant pharmacy fields, and `Hind Siliguri` font support for Bangla text.

---

## 2. Command Trigger Routing

Match the user's request to the appropriate phase below:

### Trigger A: `"Let's start the frontend"` / `"Work on frontend"` / `"Build UI"`
- **Scope:** `apps/web` ONLY (Next.js App Router + TypeScript + Tailwind CSS).
- **Do NOT:** Create `apps/api`, NestJS modules, or Supabase database migrations yet.
- **Required Reading:**
  1. [docs/02-frontend-nextjs.md](./docs/02-frontend-nextjs.md)
  2. [docs/04-stitch-design-system.md](./docs/04-stitch-design-system.md)
- **Implementation Rules:**
  - Initialize Next.js in `apps/web` (if not already present).
  - Configure Tailwind theme tokens from `docs/04-stitch-design-system.md` (`#126B65` primary teal, `#20A68A` mint, `#253A47` dark navy, `#F5F8F7` canvas, `Manrope` + `Inter` + `Hind Siliguri`).
  - Create a clean `src/services/` data abstraction layer backed by typed mock data (`src/mocks/`) so UI screens are 100% interactive and ready to swap to NestJS API calls later.
  - Implement Desktop (`1440px`), Tablet (`768px` for POS), and Mobile (`390px`) responsive views matching the Stitch screens.

### Trigger B: `"Let's plan/start the backend"` / `"Work on backend"` / `"Setup NestJS / Supabase"`
- **Prerequisite:** Only proceed after the user confirms the **Frontend (`apps/web`) is approved**.
- **Scope:** Planning & building `apps/api` (NestJS) and `supabase/` (PostgreSQL) ONLY.
- **Do NOT:** Assume fixed database tables or business rules from drafts—**plan and confirm** the multi-business SaaS business logic, NestJS architecture, and Supabase database schema with the user first based on the approved frontend.
- **Required Reading:**
  1. [docs/03-backend-nestjs-supabase.md](./docs/03-backend-nestjs-supabase.md) (Draft placeholder)
  2. [docs/05-api-and-database.md](./docs/05-api-and-database.md) (Draft placeholder)

### Trigger C: `"Connect frontend to backend"` / `"Integrate API"`
- **Scope:** `apps/web/src/services/` + `apps/api` CORS/auth alignment.
- **Required Reading:** `docs/02-frontend-nextjs.md`, `docs/03-backend-nestjs-supabase.md`, `docs/05-api-and-database.md`.
- **Implementation Rules:**
  - Replace mock implementations in `apps/web/src/services/` with `fetch`/API client calls to `NEXT_PUBLIC_API_URL` (`/api/v1`).
  - Wire authentication tokens, protected route middleware, and error handling.

### Trigger D: `"Let's start the mobile app"` (Future)
- **Scope:** `apps/mobile` ONLY.
- **Implementation Rules:**
  - Consume the NestJS `/api/v1` endpoints and OpenAPI types from `apps/api`.
  - Reuse the color/typography/spacing tokens from `docs/04-stitch-design-system.md`.

---

## 3. Workspace Layout Convention

```text
DAOWA/
├── AGENTS.md                  # This file (AI agent router & rules)
├── README.md                  # Project overview
├── docs/                      # Architecture, specs, Stitch design tokens, DB/API contracts
├── apps/
│   ├── web/                   # Phase 1: Next.js frontend
│   ├── api/                   # Phase 2: NestJS backend & business logic
│   └── mobile/                # Phase 4 (Future): Mobile app
├── packages/
│   └── shared/                # Optional shared TypeScript DTOs/types/constants
└── supabase/                  # Supabase SQL migrations, RLS policies, seed scripts
```

