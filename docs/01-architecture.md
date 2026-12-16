# 01 — System Architecture (High-Level)

> **Status:** **Frontend-First Approach.**  
> Only the **Next.js Frontend (`apps/web`)** is being designed and built in Phase 1. Business logic, NestJS backend architecture, and Supabase database schema are **intentionally not locked in yet**—they will be planned and finalized after the frontend is approved.

## 1. Multi-Business SaaS Model & 3 Core Dashboards

DAOWA is a **multi-business SaaS** healthcare platform structured around **3 primary dashboards** (plus public storefront & telehealth flows):

| Dashboard | Audience | Core Purpose |
| :--- | :--- | :--- |
| **1. User Dashboard** | Patients / Customers | Browse/order medicines, upload prescriptions, find doctors, book & join video consultations, track orders & health records. |
| **2. Business Admin Dashboard** | Partner Businesses (Pharmacies, Clinics, Multi-branch Operators) | Manage business profile, branches, inventory, Pharmacy POS (Desktop/Tablet), staff/doctors, and business-level sales/orders. |
| **3. SaaS / Super Admin Dashboard** | Platform Owners (DAOWA SaaS Admin) | Manage onboarded businesses (tenants), approvals/compliance, platform-wide analytics, subscriptions/commissions, and system settings. |

*(Note: Doctor-specific clinical views such as consultation queue and video call workspace are also included in the Stitch UI and will be mapped cleanly during frontend build and refined before backend planning.)*

---

## 2. Planned Target Stack (Decoupled for Future Mobile)

```text
┌─────────────────────────┐      ┌──────────────────────────┐
│   Next.js (apps/web)    │      │  Mobile App (Future)     │
│  Phase 1 — Active       │      │  apps/mobile             │
└────────────┬────────────┘      └─────────────┬────────────┘
             │ (Mock Services in Phase 1)      │
             │ (NestJS API in Phase 2+)        │
             └───────────────┬─────────────────┘
                             ▼
                ┌─────────────────────────┐
                │   NestJS (apps/api)     │
                │  Phase 2 — TBD after    │
                │  Frontend Approval      │
                └────────────┬────────────┘
                             │
                             ▼
                ┌─────────────────────────┐
                │   Supabase (Postgres)   │
                │  Phase 2 — TBD after    │
                │  Frontend Approval      │
                └─────────────────────────┘
```

