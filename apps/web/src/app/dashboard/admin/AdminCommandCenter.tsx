"use client";

import { useState } from "react";
import { Badge, StatCard } from "@/components/ui/primitives";

type Range = "7d" | "30d" | "90d";

const revenueByRange: Record<Range, { total: string; ecom: string; pos: string; orders: string }> = {
  "7d": { total: "৳ 1.18Cr", ecom: "৳ 47.4L", pos: "৳ 70.6L", orders: "14,980" },
  "30d": { total: "৳ 4.82Cr", ecom: "৳ 1.94Cr", pos: "৳ 2.88Cr", orders: "64,120" },
  "90d": { total: "৳ 13.9Cr", ecom: "৳ 5.58Cr", pos: "৳ 8.32Cr", orders: "1,86,400" },
};

const revenueMonths = [
  { m: "Jul", ecom: 24, pos: 36 },
  { m: "Aug", ecom: 27, pos: 40 },
  { m: "Sep", ecom: 25, pos: 38 },
  { m: "Oct", ecom: 30, pos: 45 },
  { m: "Nov", ecom: 34, pos: 50 },
  { m: "Dec", ecom: 38, pos: 56 },
];

const orderDays = [
  { d: "W", v: 1840 },
  { d: "T", v: 1960 },
  { d: "F", v: 1720 },
  { d: "S", v: 2210 },
  { d: "S", v: 2050 },
  { d: "M", v: 2180 },
  { d: "T", v: 2140, today: true },
];

const initialApplications = [
  {
    id: "app-1",
    applicant: "Dr. Tariqul Islam",
    type: "Cardiology Specialist",
    license: "BMDC A-51204",
    status: "Pending Review",
    action: "Review Docs",
  },
  {
    id: "app-2",
    applicant: "Arogga Care — Banani",
    type: "Partner Pharmacy",
    license: "DGDA-DH-9821",
    status: "License Verified",
    action: "Approve Branch",
  },
  {
    id: "app-3",
    applicant: "Dr. Mahmuda Akter",
    type: "Pediatrics Specialist",
    license: "BMDC A-63912",
    status: "Pending Review",
    action: "Review Docs",
  },
  {
    id: "app-4",
    applicant: "Lazz Pharma — Uttara 7",
    type: "Partner Pharmacy",
    license: "DGDA-DH-7740",
    status: "License Verified",
    action: "Approve Branch",
  },
];

export function AdminCommandCenter() {
  const [range, setRange] = useState<Range>("30d");
  const [apps, setApps] = useState(initialApplications);
  const metrics = revenueByRange[range];

  const handleAction = (id: string) => {
    setApps((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              status: "Approved",
              action: "Completed",
            }
          : a
      )
    );
  };

  return (
    <div className="max-w-[1280px] mx-auto flex flex-col gap-6">
      {/* Header matching Stitch DAOWA Platform Command Center */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-headline text-headline-md text-on-surface">
              DAOWA Platform Command Center
            </h1>
            <Badge variant="warning" icon="shield_lock">
              RBAC: PHI Masked
            </Badge>
          </div>
          <p className="font-body text-body-md text-on-surface-variant">
            Aggregate operations across Bangladesh. Patient medical records and partner payout details are restricted by RBAC.
          </p>
        </div>

        <div
          role="group"
          aria-label="Reporting timeframe"
          className="self-start sm:self-auto inline-flex items-center gap-1 p-1 rounded-[8px] bg-surface-container-low border border-outline-variant"
        >
          {(
            [
              { key: "7d", label: "7 Days" },
              { key: "30d", label: "30 Days" },
              { key: "90d", label: "90 Days" },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setRange(item.key)}
              className={`px-3 py-1.5 rounded-[6px] font-label text-label-md transition-colors duration-100 ${
                range === item.key
                  ? "bg-surface-container-lowest text-primary shadow-sm"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {/* 10 KPI Cards in 5x2 grid matching Stitch */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        <StatCard label="Total Revenue" value={metrics.total} icon="payments" trend="+16.4% MoM" />
        <StatCard label="E-commerce Revenue" value={metrics.ecom} icon="shopping_bag" sub="40.2% share" />
        <StatCard label="POS Revenue" value={metrics.pos} icon="point_of_sale" sub="59.8% share" />
        <StatCard label="Total Orders" value={metrics.orders} icon="package_2" trend="98.6% fulfilled" />
        <StatCard label="Customers" value="1,42,800" icon="group" trend="+3,420 this week" />
        <StatCard label="Verified Doctors" value="618" icon="stethoscope" sub="6 pending BMDC" />
        <StatCard label="Partner Pharmacies" value="124" icon="local_pharmacy" sub="DGDA licensed" />
        <StatCard label="Branches" value="312" icon="storefront" sub="Across 8 divisions" />
        <StatCard label="Consultations" value="9,480" icon="videocam" trend="412 live today" />
        <StatCard label="Pending Rx Reviews" value="28" icon="prescriptions" trendUp={false} sub="Avg SLA 4.2 mins" />
      </section>

      {/* Revenue Overview + Order Trends */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <section className="xl:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="font-headline text-title-lg text-on-surface">Revenue Overview</h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                E-commerce vs POS channel split
              </p>
            </div>
            <div className="text-right">
              <p className="font-headline text-title-lg font-bold text-on-surface tabular-nums">
                {metrics.total}
              </p>
              <div className="flex items-center gap-3 font-label text-label-sm text-on-surface-variant">
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-primary" /> POS
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-secondary" /> E-commerce
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-end gap-3 h-44 pt-4">
            {revenueMonths.map((item) => (
              <div key={item.m} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <div className="w-full flex flex-col justify-end gap-0.5 h-full">
                  <div
                    className="w-full rounded-t-[4px] bg-secondary/80"
                    style={{ height: `${item.ecom}%` }}
                    title={`E-commerce: ${item.ecom}%`}
                  />
                  <div
                    className="w-full rounded-b-[4px] bg-primary"
                    style={{ height: `${item.pos}%` }}
                    title={`POS: ${item.pos}%`}
                  />
                </div>
                <span className="font-label text-label-sm text-on-surface-variant">{item.m}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="xl:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="font-headline text-title-lg text-on-surface">Order Trends</h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Daily order volume across 312 branches
              </p>
            </div>
            <p className="font-headline text-title-md font-bold text-primary tabular-nums">
              2,140 / day
            </p>
          </div>

          <div className="flex items-end gap-2.5 h-44 pt-4">
            {orderDays.map((item, idx) => (
              <div key={`${item.d}-${idx}`} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <div
                  className={`w-full rounded-t-[6px] ${
                    item.today ? "bg-primary" : "bg-primary/25"
                  }`}
                  style={{ height: `${(item.v / 2250) * 100}%` }}
                  title={`${item.v} orders`}
                />
                <span className="font-label text-label-sm text-on-surface-variant">{item.d}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Branch Performance + Medicine Category Performance + Consultation Activity */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-4">
          <h2 className="font-title text-title-md text-on-surface">Branch Performance</h2>
          {[
            { region: "Dhaka Metro", pct: 62 },
            { region: "Chattogram", pct: 22 },
            { region: "Sylhet & Others", pct: 16 },
          ].map((row) => (
            <div key={row.region} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between font-label text-label-md">
                <span className="text-on-surface">{row.region}</span>
                <span className="text-on-surface-variant tabular-nums">{row.pct}%</span>
              </div>
              <div className="h-2 rounded-full bg-surface-container-high overflow-hidden">
                <div className="h-full rounded-full bg-primary" style={{ width: `${row.pct}%` }} />
              </div>
            </div>
          ))}
        </section>

        <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-4">
          <h2 className="font-title text-title-md text-on-surface">Medicine Category Performance</h2>
          {[
            { cat: "Diabetes & Heart Care", pct: 38 },
            { cat: "General Medicine", pct: 34 },
            { cat: "Vitamins & Skin Care", pct: 28 },
          ].map((row) => (
            <div key={row.cat} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between font-label text-label-md">
                <span className="text-on-surface">{row.cat}</span>
                <span className="text-on-surface-variant tabular-nums">{row.pct}%</span>
              </div>
              <div className="h-2 rounded-full bg-surface-container-high overflow-hidden">
                <div className="h-full rounded-full bg-secondary" style={{ width: `${row.pct}%` }} />
              </div>
            </div>
          ))}
        </section>

        <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-on-surface">Consultation Activity</h2>
            <span className="font-headline text-title-lg font-bold text-primary tabular-nums">9,480</span>
          </div>
          <div className="divide-y divide-outline-variant">
            {[
              { label: "Completed Video Calls", value: "8,940", icon: "videocam" },
              { label: "Active Live Rooms", value: "42", icon: "sensors" },
              { label: "Avg Wait Time", value: "2m 18s", icon: "schedule" },
            ].map((item) => (
              <div key={item.label} className="py-2.5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-body text-body-md text-on-surface-variant">
                  <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                    {item.icon}
                  </span>
                  {item.label}
                </span>
                <span className="font-label text-label-lg text-on-surface tabular-nums">{item.value}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Doctor Verification & Partner Applications */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-headline text-title-lg text-on-surface">
              Doctor Verification &amp; Partner Applications
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Credential review queue (RBAC-compliant · No PHI or partner bank data exposed)
            </p>
          </div>
          <Badge variant="primary">Manage Queue</Badge>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant text-label-md font-label text-on-surface-variant">
                <th className="py-2.5 pr-4">Applicant</th>
                <th className="py-2.5 pr-4">Type</th>
                <th className="py-2.5 pr-4">License / Reg</th>
                <th className="py-2.5 pr-4">Status</th>
                <th className="py-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant font-body text-body-md">
              {apps.map((row) => (
                <tr key={row.id}>
                  <td className="py-3 pr-4 font-medium text-on-surface">{row.applicant}</td>
                  <td className="py-3 pr-4 text-on-surface-variant">{row.type}</td>
                  <td className="py-3 pr-4 font-label text-label-md text-on-surface tabular-nums">
                    {row.license}
                  </td>
                  <td className="py-3 pr-4">
                    <Badge
                      variant={
                        row.status === "Approved" || row.status === "License Verified"
                          ? "primary"
                          : "warning"
                      }
                    >
                      {row.status}
                    </Badge>
                  </td>
                  <td className="py-3 text-right">
                    <button
                      type="button"
                      disabled={row.status === "Approved"}
                      onClick={() => handleAction(row.id)}
                      className={`px-3 py-1.5 rounded-[8px] font-label text-label-md transition-colors duration-100 ${
                        row.status === "Approved"
                          ? "bg-surface-container-low text-on-surface-variant cursor-default"
                          : "bg-primary text-on-primary hover:opacity-95"
                      }`}
                    >
                      {row.action}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
