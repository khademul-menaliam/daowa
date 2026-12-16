import { mockDelay } from "@/lib/api-client";

export type PortalRole = "patient" | "doctor" | "pharmacy" | "admin";

// Integration point (Phase 3): POST /auth/{role}/login, /auth/{role}/register
export const authService = {
  async login(role: PortalRole, payload: Record<string, string>) {
    void payload;
    // Mock only: persists nothing and performs no real authentication.
    return mockDelay({ ok: true, role, redirect: `/dashboard/${role === "patient" ? "customer" : role}` });
  },
  async register(role: PortalRole, payload: Record<string, string>) {
    void payload;
    return mockDelay({ ok: true, role });
  },
};
