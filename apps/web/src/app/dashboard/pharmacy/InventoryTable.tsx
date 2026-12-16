"use client";

import { useMemo, useState } from "react";
import type { PosProduct } from "@/types";
import { Badge } from "@/components/ui/primitives";

export function InventoryTable({ products }: { products: PosProduct[] }) {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"all" | "low" | "ok">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (q && !`${p.brandName} ${p.genericName} ${p.batch}`.toLowerCase().includes(q)) return false;
      if (tab === "low" && p.stock > 20) return false;
      if (tab === "ok" && p.stock <= 20) return false;
      return true;
    });
  }, [products, query, tab]);

  return (
    <section id="inventory" className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-6 flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-headline text-title-lg text-on-surface">Inventory</h2>
          <p className="font-body text-body-sm text-on-surface-variant">
            Batch-level stock for Lazz Pharma — Dhanmondi 27
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="relative flex items-center">
            <span className="sr-only">Search inventory</span>
            <span aria-hidden="true" className="material-symbols-outlined absolute left-3 text-on-surface-variant text-body-lg pointer-events-none">search</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search medicine or batch..."
              className="w-full sm:w-56 pl-9 pr-3 py-2 rounded-[8px] bg-surface border border-outline-variant font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
            />
          </label>
          <div className="inline-flex rounded-[8px] border border-outline-variant bg-surface p-0.5" role="tablist" aria-label="Inventory filter">
            {(
              [
                ["all", "All"],
                ["low", "Low stock"],
                ["ok", "In stock"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={tab === value}
                onClick={() => setTab(value)}
                className={`px-2.5 py-1.5 rounded-[6px] font-label text-label-md transition-colors duration-100 ${
                  tab === value ? "bg-primary text-on-primary" : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left border-collapse">
          <thead>
            <tr className="border-b border-outline-variant font-label text-label-md text-on-surface-variant">
              <th className="py-2.5 pr-4 font-semibold">Medicine</th>
              <th className="py-2.5 pr-4 font-semibold">Batch</th>
              <th className="py-2.5 pr-4 font-semibold">Expiry</th>
              <th className="py-2.5 pr-4 font-semibold">Price</th>
              <th className="py-2.5 pr-4 font-semibold">Stock</th>
              <th className="py-2.5 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-b border-outline-variant last:border-0 font-body text-body-md text-on-surface">
                <td className="py-3 pr-4">
                  <p className="font-title text-title-md">{p.brandName}</p>
                  <p className="font-body text-body-sm text-on-surface-variant">{p.genericName}</p>
                </td>
                <td className="py-3 pr-4 tabular-nums">{p.batch}</td>
                <td className="py-3 pr-4 tabular-nums">{p.expiry}</td>
                <td className="py-3 pr-4 tabular-nums">৳{p.price}</td>
                <td className="py-3 pr-4 tabular-nums">{p.stock}</td>
                <td className="py-3">
                  {p.stock <= 10 ? (
                    <Badge variant="error">Low stock</Badge>
                  ) : p.stock <= 20 ? (
                    <Badge variant="warning">Running low</Badge>
                  ) : (
                    <Badge variant="primary">Healthy</Badge>
                  )}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="py-8 text-center font-body text-body-md text-on-surface-variant">
                  No inventory items match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
