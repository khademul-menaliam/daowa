// Central API client stub. Phase 3 will set NEXT_PUBLIC_API_URL and switch
// services from mocks to live NestJS /api/v1 endpoints.

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

/** Phase 1 flag: services return typed mocks. Phase 3: set to false. */
export const USE_MOCKS = true;

export async function apiFetch<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });
  if (!res.ok) {
    throw new Error(`API request failed (${res.status}): ${path}`);
  }
  return (await res.json()) as T;
}

/** Phase 1 helper: services resolve typed mock data. Phase 3 swaps in apiFetch. */
export function mockDelay<T>(data: T): Promise<T> {
  return Promise.resolve(data);
}
