# 06 — Phased Build Roadmap

## Phase 1: Next.js Frontend (`apps/web`)
**Trigger:** `"Let's start the frontend"`
- [ ] Initialize Next.js (App Router, TypeScript, Tailwind CSS) in `apps/web`
- [ ] Configure DAOWA design tokens (`#126B65`, `#20A68A`, `#253A47`, `#F5F8F7`, `Manrope`, `Inter`, `Hind Siliguri`)
- [ ] Build reusable UI primitives (`Badge`, `Button`, `Card`, `Input`, `Tabs`, `Navbar`, `MobileBottomNav`)
- [ ] Build typed mock layer (`src/mocks/` + `src/services/`)
- [ ] Implement Public Storefront (Homepage, Explore Medicines, Medicine Details, Find a Doctor, Doctor Booking)
- [ ] Implement Telehealth Flow (Device Test, Waiting Room, Live Call, Reconnection, Completed)
- [ ] Implement Auth Portals (Patient, Doctor, Pharmacy, Restricted Admin)
- [ ] Implement Role Dashboards (Customer, Doctor, Pharmacy Manager, Super Admin) & Pharmacy POS (Desktop + Tablet)

## Phase 2: Business Logic, NestJS Backend & Supabase Planning + Build
**Trigger:** `"Let's plan/start the backend"` *(only after Phase 1 Frontend is approved)*
- [ ] Review approved Frontend (`apps/web`) to finalize multi-business SaaS business logic
- [ ] Design & confirm NestJS module architecture (`apps/api`) and Supabase PostgreSQL schema (`supabase/`)
- [ ] Implement multi-business SaaS tenancy, auth, and RBAC (**User**, **Business Admin**, **SaaS / Super Admin**)
- [ ] Expose Swagger/OpenAPI (`/api/docs`) for Web and future Mobile app

## Phase 3: Frontend ↔ Backend Integration
**Trigger:** `"Connect frontend to backend"`
- [ ] Replace `apps/web/src/services/*` mocks with live NestJS `/api/v1` API calls
- [ ] Wire Supabase Auth JWTs & protected route middleware
- [ ] End-to-end verification across Patient, Doctor, POS, Manager, and Admin flows

## Phase 4: Mobile App (Future)
**Trigger:** `"Let's start the mobile app"`
- [ ] Initialize `apps/mobile` (React Native / Expo or Flutter)
- [ ] Generate typed API client from NestJS OpenAPI `/api/docs-json`
- [ ] Reuse DAOWA design tokens & mobile screen flows from Stitch

