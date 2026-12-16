import type { Metadata } from "next";
import { dashboardService } from "@/services/dashboardService";
import { Badge, StatCard } from "@/components/ui/primitives";
import { TenantTable } from "./TenantTable";

export const metadata: Metadata = { title: "DAOWA Super Admin Dashboard" };

const revenueTrend = [
  { m: "Jan", v: 34 }, { m: "Feb", v: 39 }, { m: "Mar", v: 44 }, { m: "Apr", v: 41 },
  { m: "May", v: 48 }, { m: "Jun", v: 53 }, { m: "Jul", v: 57 }, { m: "Aug", v: 62 },
  { m: "Sep", v: 58 }, { m: "Oct", v: 66 }, { m: "Nov", v: 72 }, { m: "Dec", v: 79 },
];

export default async function AdminDashboardPage() {
  const tenants = await dashboardService.getTenants();
  const pending = tenants.filter((t) => t.status === "Pending approval").length;
  const active = tenants.filter((t) => t.status === "Active").length;

  return (
    <div className="max-w-[1280px] mx-auto flex flex-col gap-6">
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-headline text-headline-md text-on-surface">Platform Overview</h1>
            <Badge variant="warning" icon="shield_lock">Restricted · MFA session</Badge>
          </div>
          <p className="font-body text-body-md text-on-surface-variant">
            DAOWA SaaS Super Admin · All partner businesses, doctors and pharmacies across Bangladesh.
          </p>
        </div>
        <button
          type="button"
          className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-lg hover:bg-surface-container-low"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">download</span>
          Export Report (Demo)
        </button>
      </section>

      <section className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        <StatCard label="Active Businesses" value={String(active + 43)} icon="apartment" trend="+6 this quarter" />
        <StatCard label="Monthly Platform GMV" value="৳24.8L" icon="payments" trend="+9.1%" sub="vs last month" />
        <StatCard label="Pending Approvals" value={String(pending)} icon="pending_actions" trendUp={false} trend="Needs review" sub="New tenants" />
        <StatCard label="Verified Doctors" value="126" icon="stethoscope" trend="+11 this month" />
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-8 flex flex-col gap-6">
          <section id="analytics" className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="font-headline text-title-lg text-on-surface">Platform Revenue Trend</h2>
                <p className="font-body text-body-sm text-on-surface-variant">Monthly GMV in lakh taka · 2026</p>
              </div>
              <div className="text-right">
                <p className="font-headline text-title-lg font-bold text-on-surface tabular-nums">৳79.0L</p>
                <p className="font-label text-label-md text-primary">December · +9.7% MoM</p>
              </div>
            </div>
            <div className="flex items-end gap-1.5 sm:gap-2.5 h-48 pt-4" role="img" aria-label="Monthly platform revenue bar chart for 2026">
              {revenueTrend.map((r, i) => (
                <div key={r.m} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <div
                    className={`w-full rounded-t-[6px] ${i === revenueTrend.length - 1 ? "bg-primary" : "bg-primary/25"}`}
                    style={{ height: `${(r.v / 79) * 100}%` }}
                  />
                  <span className="font-label text-label-sm text-on-surface-variant">{r.m}</span>
                </div>
              ))}
            </div>
          </section>

          <TenantTable tenants={tenants} />
        </div>

        <aside className="xl:col-span-4 flex flex-col gap-6">
          <section id="approvals" className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-title text-title-md text-on-surface">Approval Queue</h2>
              <Badge variant="warning">{pending} pending</Badge>
            </div>
            {tenants.filter((t) => t.status === "Pending approval").map((t) => (
              <div key={t.id} className="p-3 rounded-[8px] bg-surface border border-outline-variant flex flex-col gap-1">
                <p className="font-title text-title-md text-on-surface">{t.name}</p>
                <p className="font-body text-body-sm text-on-surface-variant">{t.type} · {t.city} · {t.branches} branch</p>
                <p className="font-body text-body-sm text-on-surface-variant">Applied: {t.joined} · Plan: {t.plan}</p>
              </div>
            ))}
            <p className="font-body text-body-sm text-on-surface-variant">
              Approve or reject tenants from the table below.
            </p>
          </section>

          <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-3">
            <h2 className="font-title text-title-md text-on-surface">Subscription Mix</h2>
            {[
              { plan: "Enterprise", count: 9, pct: 19 },
              { plan: "Growth", count: 21, pct: 44 },
              { plan: "Starter", count: 18, pct: 37 },
            ].map((p) => (
              <div key={p.plan} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between font-label text-label-md">
                  <span className="text-on-surface">{p.plan}</span>
                  <span className="text-on-surface-variant tabular-nums">{p.count} businesses · {p.pct}%</span>
                </div>
                <div className="h-2 rounded-full bg-surface-container-high overflow-hidden">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${p.pct}%` }} />
                </div>
              </div>
            ))}
          </section>

          <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-3">
            <h2 className="font-title text-title-md text-on-surface">Compliance &amp; System Health</h2>
            {[
              { icon: "verified", label: "DGDA pharmacy licenses valid", value: "46 / 48", ok: true },
              { icon: "badge", label: "BMDC doctor verifications current", value: "126 / 126", ok: true },
              { icon: "dns", label: "API uptime (30 days)", value: "99.95%", ok: true },
              { icon: "report", label: "Open compliance flags", value: "2 reviews", ok: false },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 font-body text-body-md text-on-surface">
                  <span className={`material-symbols-outlined text-title-md ${row.ok ? "text-primary" : "text-warning"}`} aria-hidden="true">{row.icon}</span>
                  {row.label}
                </span>
                <span className={`font-label text-label-md tabular-nums shrink-0 ${row.ok ? "text-primary" : "text-warning"}`}>{row.value}</span>
              </div>
            ))}
          </section>

          <section className="bg-primary-container border border-outline-variant rounded-lg p-5 flex flex-col gap-2">
            <h2 className="font-title text-title-md text-on-surface">Audit log</h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              All admin sign-ins and role actions are recorded. Latest: Admin login from Dhaka (16 Dec 2026, 10:42 AM).
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}
