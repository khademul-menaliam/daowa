import type { Metadata } from "next";
import Link from "next/link";
import { dashboardService } from "@/services/dashboardService";
import { Badge, StatCard } from "@/components/ui/primitives";
import { InventoryTable } from "./InventoryTable";

export const metadata: Metadata = { title: "Pharmacy Manager Dashboard — DAOWA" };

const weekSales = [
  { day: "Thu", value: 32 },
  { day: "Fri", value: 41 },
  { day: "Sat", value: 38 },
  { day: "Sun", value: 27 },
  { day: "Mon", value: 36 },
  { day: "Tue", value: 43, today: true },
  { day: "Wed", value: 0 },
];

export default async function PharmacyDashboardPage() {
  const products = await dashboardService.getPosProducts();
  const lowStock = products.filter((p) => p.stock <= 20);

  return (
    <div className="max-w-[1280px] mx-auto flex flex-col gap-6">
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-headline-md text-on-surface">Multi-Branch Pharmacy Overview</h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Showing authorized records for Lazz Pharma Group (Dhanmondi 27, Gulshan 2, Uttara Sector 7).
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-2">
            <span className="sr-only">Select branch</span>
            <select
              defaultValue="lazz-dhanmondi"
              className="px-3 py-2.5 rounded-[8px] bg-surface-container-lowest border border-outline-variant font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
            >
              <option value="lazz-dhanmondi">Dhanmondi 27, Dhaka</option>
              <option value="lazz-gulshan">Gulshan 2, Dhaka</option>
              <option value="lazz-uttara">Uttara Sector 7, Dhaka</option>
              <option value="lazz-chattogram">Agrabad, Chattogram</option>
            </select>
          </label>
          <Link
            href="/pos"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">point_of_sale</span>
            Open POS Terminal
          </Link>
        </div>
      </section>

      {/* 6 KPI cards in 3x2 grid matching Stitch */}
      <section className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        <StatCard label="Today's Sales" value="৳ 2,48,600" icon="payments" trend="+14.2% vs yesterday" sub="184 invoices" />
        <StatCard label="Total Stock Value" value="৳ 48,92,400" icon="inventory_2" sub="3,420 active SKUs across 3 branches" />
        <StatCard label="Pending Orders" value="14" icon="package_2" sub="6 online dispatch · 8 Rx review" />
        <StatCard label="Low Stock Items" value="19" icon="warning" trendUp={false} trend="Below 20-unit reorder" />
        <StatCard label="Near Expiry Items" value="11" icon="event_busy" trendUp={false} sub="Batches expiring within 60 days" />
        <StatCard label="Branch Fulfillment" value="98.4%" icon="verified" trend="On-time dispatch across Dhaka" />
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-8 flex flex-col gap-6">
          <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-headline text-title-lg text-on-surface">7-Day Sales Revenue</h2>
                <p className="font-body text-body-sm text-on-surface-variant">Last 7 days · Dhanmondi 27 branch</p>
              </div>
              <span className="font-headline text-title-lg font-bold text-on-surface tabular-nums">৳2,48,600</span>
            </div>
            <div className="flex items-end gap-3 h-44 pt-4" role="img" aria-label="Bar chart of last 7 days sales in thousands of taka">
              {weekSales.map((d) => (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                    {d.value > 0 ? `৳${d.value}k` : "—"}
                  </span>
                  <div
                    className={`w-full rounded-t-[6px] ${d.today ? "bg-primary" : d.value === 0 ? "bg-surface-container-high" : "bg-primary/30"}`}
                    style={{ height: `${Math.max(d.value * 2.2, d.value === 0 ? 4 : 12)}%` }}
                  />
                  <span className={`font-label text-label-md ${d.today ? "text-primary" : "text-on-surface-variant"}`}>{d.day}</span>
                </div>
              ))}
            </div>
          </section>

          <InventoryTable products={products} />
        </div>

        <aside className="xl:col-span-4 flex flex-col gap-6">
          <section id="inventory-alerts" className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-title text-title-md text-on-surface">Inventory &amp; Batch Alerts</h2>
              <Badge variant="error">{lowStock.length} items</Badge>
            </div>
            {lowStock.map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-3 p-3 rounded-[8px] bg-error-container/50 border border-outline-variant">
                <div className="min-w-0">
                  <p className="font-title text-title-md text-on-surface truncate">{p.brandName}</p>
                  <p className="font-body text-body-sm text-on-surface-variant tabular-nums">Batch {p.batch} · Exp {p.expiry}</p>
                </div>
                <span className="font-headline text-title-md font-bold text-error tabular-nums shrink-0">{p.stock} left</span>
              </div>
            ))}
            <button type="button" className="w-full py-2.5 rounded-[8px] bg-surface-container-low text-primary font-label text-label-lg hover:bg-primary-container">
              Create Purchase Order (Demo)
            </button>
          </section>

          <section id="branches" className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-3">
            <h2 className="font-title text-title-md text-on-surface">Branch Comparison</h2>
            {[
              { name: "Dhanmondi 27", city: "Dhaka", status: "Active" },
              { name: "Gulshan 2", city: "Dhaka", status: "Active" },
              { name: "Uttara Sector 7", city: "Dhaka", status: "Active" },
              { name: "Agrabad", city: "Chattogram", status: "Active" },
            ].map((b) => (
              <div key={b.name} className="flex items-center justify-between gap-2 py-2 border-b border-outline-variant last:border-0">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-[8px] bg-primary-container text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">storefront</span>
                  </span>
                  <div>
                    <p className="font-label text-label-lg text-on-surface">{b.name}</p>
                    <p className="font-body text-body-sm text-on-surface-variant">{b.city}</p>
                  </div>
                </div>
                <Badge variant="primary">{b.status}</Badge>
              </div>
            ))}
          </section>

          <section className="bg-primary-container border border-outline-variant rounded-lg p-5 flex flex-col gap-2">
            <h2 className="font-title text-title-md text-on-surface">Staff on shift</h2>
            <p className="font-body text-body-sm text-on-surface-variant">2 cashiers · 1 pharmacist · Peak hour 7–9 PM</p>
            <Link href="/pos" className="font-label text-label-md text-primary hover:underline">
              Open tablet POS terminal →
            </Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
