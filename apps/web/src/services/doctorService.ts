import type { Doctor } from "@/types";
import { doctors } from "@/mocks/data";
import { mockDelay } from "@/lib/api-client";

// Integration point (Phase 3): apiFetch<Doctor[]>("/doctors?specialty=...")
export const doctorService = {
  async list(params?: {
    query?: string;
    specialty?: string;
    city?: string;
    availableToday?: boolean;
  }): Promise<Doctor[]> {
    let result = [...doctors];
    if (params?.query) {
      const q = params.query.toLowerCase();
      result = result.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.specialty.toLowerCase().includes(q) ||
          d.hospital.toLowerCase().includes(q),
      );
    }
    if (params?.specialty) {
      result = result.filter((d) => d.specialty === params.specialty);
    }
    if (params?.city) result = result.filter((d) => d.city === params.city);
    if (params?.availableToday) {
      result = result.filter((d) => d.availableToday);
    }
    return mockDelay(result);
  },

  async getById(id: string): Promise<Doctor | undefined> {
    return mockDelay(doctors.find((d) => d.id === id));
  },
};
