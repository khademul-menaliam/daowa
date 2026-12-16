# 03 — Backend Specification (NestJS + Supabase — TBD)

> **Status: DRAFT / NOT FINALIZED**  
> Per project plan, **backend business logic and NestJS architecture will NOT be finalized until the Phase 1 Frontend (`apps/web`) is built and approved.**

---

## Planned Stack (High-Level)
- **Framework:** NestJS (TypeScript) in `apps/api`
- **Database:** Supabase (PostgreSQL)
- **Multi-Business SaaS Support:** Tenant/business-scoped business logic supporting the **3 core dashboards** (**User**, **Business Admin**, and **SaaS / Super Admin**).
- **Mobile Readiness:** Versioned REST API (`/api/v1`) + Swagger/OpenAPI so both `apps/web` and the future `apps/mobile` app share one backend.

## Next Step (After Frontend Approval)
When the user approves the frontend and says **"Let's plan/start the backend"**, the agent should:
1. Review the approved UI screens and mock data structures in `apps/web`.
2. Design and confirm the multi-business SaaS business logic, tenant isolation strategy, RBAC, and NestJS module boundaries.
3. Finalize the Supabase PostgreSQL schema before writing backend code.
