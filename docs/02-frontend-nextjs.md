# 02 — Frontend Specification (Next.js — Phase 1)

> **Phase Rule:** When working on Phase 1 (`"Let's start the frontend"`), build **only** inside `apps/web`. Do not create NestJS or Supabase backend code. Use typed mock services in `src/services/` so every screen is interactive and ready for Phase 3 API integration.

---

## 1. Tech Stack (`apps/web`)

- **Framework:** Next.js (App Router, `src/` directory, TypeScript)
- **Styling:** Tailwind CSS configured with DAOWA Design System tokens ([docs/04-stitch-design-system.md](./04-stitch-design-system.md))
- **Fonts:** `next/font/google` for `Manrope`, `Inter`, and `Hind Siliguri`
- **Icons:** `lucide-react` or Material Symbols Outlined (matching Stitch HTML)
- **State & Forms:** React Hook Form + Zod (validation), Zustand or React Context (cart, auth session mock, active branch)

---

## 2. Recommended Directory Structure

```text
apps/web/
├── public/
├── src/
│   ├── app/
│   │   ├── (public)/                  # Patient-facing storefront
│   │   │   ├── page.tsx               # DAOWA Homepage
│   │   │   ├── medicines/
│   │   │   │   ├── page.tsx           # Explore Medicines
│   │   │   │   └── [id]/page.tsx      # Medicine Product Details
│   │   │   └── doctors/
│   │   │       ├── page.tsx           # Find a Doctor
│   │   │       └── [id]/page.tsx      # Doctor Profile & Booking
│   │   ├── (auth)/                    # Multi-portal Auth
│   │   │   ├── login/page.tsx         # Patient Portal Login & Register
│   │   │   ├── doctor/login/page.tsx  # Doctor Portal Login & Register
│   │   │   ├── pharmacy/login/page.tsx# Pharmacy Portal Login & Register
│   │   │   └── admin/login/page.tsx   # Admin Portal Login (Restricted)
│   │   ├── consult/[id]/              # Telehealth Flow
│   │   │   ├── page.tsx               # Live Video Consultation
│   │   │   ├── waiting-room/page.tsx  # Waiting Room
│   │   │   ├── device-test/page.tsx   # Device & Camera Test
│   │   │   ├── reconnect/page.tsx     # Reconnection State
│   │   │   └── completed/page.tsx     # Completed Summary
│   │   ├── dashboard/                 # Role Dashboards
│   │   │   ├── customer/page.tsx      # Customer Dashboard
│   │   │   ├── doctor/page.tsx        # Doctor Dashboard
│   │   │   ├── pharmacy/page.tsx      # Pharmacy Manager Dashboard
│   │   │   └── admin/page.tsx         # Super Admin Dashboard
│   │   └── pos/page.tsx               # DAOWA Pharmacy POS (Desktop & Tablet)
│   ├── components/
│   │   ├── ui/                        # Design system primitives (Badge, Button, Card, Input, Tabs)
│   │   ├── layout/                    # Navbar, Sidebar, Mobile Bottom Nav (64px)
│   │   └── domain/                    # MedicineCard, DoctorCard, PosCart, VideoStage
│   ├── services/                      # Data abstraction layer (Mock in Phase 1 -> NestJS API in Phase 3)
│   ├── mocks/                         # Realistic Bangladesh healthcare mock data
│   └── types/                         # Shared TypeScript interfaces
├── tailwind.config.ts
└── package.json
```

---

## 3. Service Layer Abstraction (Crucial for Phase 3)

Every data fetch in `apps/web` must go through `src/services/*.ts` (e.g., `medicineService.ts`, `doctorService.ts`, `consultationService.ts`, `posService.ts`, `authService.ts`).

- **In Phase 1:** Each service returns typed promises from `src/mocks/` (with simulated latency if helpful).
- **In Phase 3:** Only `src/services/` and `src/lib/api-client.ts` are updated to call `NEXT_PUBLIC_API_URL/api/v1/...`—zero UI component rewrites required.

---

## 4. Responsive Targets (From Stitch)

- **Desktop (`1440px` / `1280px`):** 12-column grid, `24px` gutters, `32px` margins, `1376px` max container.
- **Tablet (`768px`):** Primary target for **DAOWA Pharmacy POS** (`8-column` grid, `20px` gutters).
- **Mobile (`390px`):** `4-column` grid, `12px` gutters, `16px` margins, persistent `64px` bottom navigation bar, `-mobile` typography scale.

