"use client";

import { useMemo, useState } from "react";
import type { TenantBusiness } from "@/types";
import { Badge } from "@/components/ui/primitives";

const statusVariant: Record<string, "primary" | "warning" | "error"> = {
  Active: "primary",
  "Pending approval": "warning",
  Suspended: "error",
};

export function TenantTable({ tenants }: { tenants: TenantBusiness[] }) {
  const [items, setItems] = useState(tenants);
  const [tab, setTab] = useState<"all" | "Active" | "Pending approval" | "Suspended">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((t) => {
      if (tab !== "all" && t.status !== tab) return false;
      if (q && !`${t.name} ${t.city} ${t.plan}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [items, tab, query]);

  function setStatus(id: string, status: TenantBusiness["status"]) {
    setItems((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
  }

  const pending = items.filter((t) => t.status === "Pending approval").length;

  return (
    <section id="businesses" className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-6 flex flex-col gap-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h2 className="font-headline text-title-lg text-on-surface">Onboarded Businesses</h2>
          <p className="font-body text-body-sm text-on-surface-variant">
            {items.length} tenants · {pending} awaiting approval
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="relative flex items-center">
            <span className="sr-only">Search businesses</span>
            <span aria-hidden="true" className="material-symbols-outlined absolute left-3 text-on-surface-variant text-body-lg pointer-events-none">search</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search business, city or plan..."
              className="w-full sm:w-56 pl-9 pr-3 py-2 rounded-[8px] bg-surface border border-outline-variant font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
            />
          </label>
        </div>
      </div>

      <div className="flex flex-wrap gap-1 p-1 rounded-[8px] bg-surface border border-outline-variant w-fit max-w-full overflow-x-auto no-scrollbar" role="tablist" aria-label="Filter businesses by status">
        {(["all", "Active", "Pending approval", "Suspended"] as const).map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`px-3 py-2 rounded-[6px] font-label text-label-md whitespace-nowrap transition-colors duration-100 ${
              tab === t ? "bg-primary text-on-primary" : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            {t === "all" ? "All" : t}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left border-collapse">
          <thead>
            <tr className="border-b border-outline-variant font-label text-label-md text-on-surface-variant">
              <th className="py-2.5 pr-4 font-semibold">Business</th>
              <th className="py-2.5 pr-4 font-semibold">Type</th>
              <th className="py-2.5 pr-4 font-semibold">City</th>
              <th className="py-2.5 pr-4 font-semibold">Branches</th>
              <th className="py-2.5 pr-4 font-semibold">Plan</th>
              <th className="py-2.5 pr-4 font-semibold">Monthly Revenue</th>
              <th className="py-2.5 pr-4 font-semibold">Status</th>
              <th className="py-2.5 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => (
              <tr key={t.id} className="border-b border-outline-variant last:border-0 font-body text-body-md text-on-surface">
                <td className="py-3 pr-4">
                  <p className="font-title text-title-md">{t.name}</p>
                  <p className="font-body text-body-sm text-on-surface-variant">Joined {t.joined}</p>
                </td>
                <td className="py-3 pr-4">{t.type}</td>
                <td className="py-3 pr-4">{t.city}</td>
                <td className="py-3 pr-4 tabular-nums">{t.branches}</td>
                <td className="py-3 pr-4">{t.plan}</td>
                <td className="py-3 pr-4 tabular-nums">
                  {t.monthlyRevenue > 0 ? `৳${(t.monthlyRevenue / 1000).toFixed(0)}k` : "—"}
                </td>
                <td className="py-3 pr-4">
                  <Badge variant={statusVariant[t.status]}>{t.status}</Badge>
                </td>
                <td className="py-3">
                  {t.status === "Pending approval" && (
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => setStatus(t.id, "Active")}
                        className="px-2.5 py-1.5 rounded-[8px] bg-primary text-on-primary font-label text-label-md"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => setStatus(t.id, "Suspended")}
                        className="px-2.5 py-1.5 rounded-[8px] bg-surface-container-lowest text-error border border-outline-variant font-label text-label-md"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                  {t.status === "Active" && (
                    <button
                      type="button"
                      onClick={() => setStatus(t.id, "Suspended")}
                      className="px-2.5 py-1.5 rounded-[8px] bg-surface-container-lowest text-on-surface-variant border border-outline-variant font-label text-label-md hover:bg-surface-container-low"
                    >
                      Suspend
                    </button>
                  )}
                  {t.status === "Suspended" && (
                    <button
                      type="button"
                      onClick={() => setStatus(t.id, "Active")}
                      className="px-2.5 py-1.5 rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-md hover:bg-surface-container-low"
                    >
                      Reinstate
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="py-8 text-center font-body text-body-md text-on-surface-variant">
                  No businesses match this filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
