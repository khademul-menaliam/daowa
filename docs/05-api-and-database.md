# 05 — Database & API Architecture (TBD)

> **Status: DRAFT / NOT FINALIZED**  
> **Database schema and API contracts are intentionally NOT fixed yet.**  
> They will be designed and confirmed **after** the Phase 1 Next.js Frontend (`apps/web`) is reviewed and approved.

---

## Planning Checklist (For Phase 2 — After Frontend Approval)
1. **Multi-Business SaaS Tenancy:** Define how businesses/tenants (`businesses`, `branches`, `memberships`) isolate data in Supabase PostgreSQL (RLS + NestJS tenant guards).
2. **3-Dashboard Data Flows:** Align tables and `/api/v1` endpoints with the approved UI for:
   - **User Dashboard**
   - **Business Admin Dashboard** (including POS & branch operations)
   - **SaaS / Super Admin Dashboard**
3. **Mobile-Ready API Contract:** Define OpenAPI/Swagger schemas in NestJS (`apps/api`) so `apps/web` and future `apps/mobile` consume identical endpoints.
