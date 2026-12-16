import type { Medicine, Pharmacy } from "@/types";
import { medicines, pharmacies } from "@/mocks/data";
import { mockDelay } from "@/lib/api-client";

// Integration point (Phase 3): apiFetch<Medicine[]>("/medicines?category=...")
export const medicineService = {
  async list(params?: {
    query?: string;
    category?: string;
    rx?: "all" | "otc" | "rx";
    maxPrice?: number;
    inStock?: boolean;
  }): Promise<Medicine[]> {
    let result = [...medicines];
    if (params?.query) {
      const q = params.query.toLowerCase();
      result = result.filter(
        (m) =>
          m.brandName.toLowerCase().includes(q) ||
          m.genericName.toLowerCase().includes(q) ||
          m.manufacturer.toLowerCase().includes(q),
      );
    }
    if (params?.category) {
      result = result.filter((m) => m.category === params.category);
    }
    if (params?.rx === "otc") result = result.filter((m) => !m.rxRequired);
    if (params?.rx === "rx") result = result.filter((m) => m.rxRequired);
    if (typeof params?.maxPrice === "number") {
      result = result.filter((m) => m.price <= params.maxPrice!);
    }
    if (params?.inStock) result = result.filter((m) => m.stock > 0);
    return mockDelay(result);
  },

  async getById(id: string): Promise<Medicine | undefined> {
    return mockDelay(medicines.find((m) => m.id === id));
  },

  async listPharmacies(): Promise<Pharmacy[]> {
    return mockDelay(pharmacies);
  },
};
