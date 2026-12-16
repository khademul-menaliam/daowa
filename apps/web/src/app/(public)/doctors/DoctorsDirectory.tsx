"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Doctor } from "@/types";
import { DoctorCard } from "@/components/domain/DoctorCard";

const SPECIALTIES = [
  { name: "Medicine Specialist", count: 34 },
  { name: "Cardiologist", count: 18 },
  { name: "Dermatologist", count: 14 },
  { name: "Paediatrician", count: 22 },
];

const EXPERIENCE_OPTIONS = [
  { id: "any", label: "Any experience", min: 0 },
  { id: "5+", label: "5+ years", min: 5 },
  { id: "10+", label: "10+ years", min: 10 },
];

const FEE_OPTIONS = [
  { id: "any", label: "Any fee", max: 99999 },
  { id: "under-700", label: "Under ৳700", max: 699 },
  { id: "700-1000", label: "৳700 – ৳1,000", max: 1000 },
];

export function DoctorsDirectory({ doctors }: { doctors: Doctor[] }) {
  const [query, setQuery] = useState("");
  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([]);
  const [expFilter, setExpFilter] = useState("any");
  const [feeFilter, setFeeFilter] = useState("any");
  const [city, setCity] = useState("");
  const [todayOnly, setTodayOnly] = useState(false);
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const toggleSpecialty = (name: string) =>
    setSelectedSpecialties((prev) =>
      prev.includes(name) ? prev.filter((s) => s !== name) : [...prev, name]
    );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const minExp = EXPERIENCE_OPTIONS.find((e) => e.id === expFilter)?.min ?? 0;
    const maxFee = FEE_OPTIONS.find((f) => f.id === feeFilter)?.max ?? 99999;

    return doctors.filter((d) => {
      if (q && !`${d.name} ${d.specialty} ${d.hospital} ${d.area}`.toLowerCase().includes(q)) return false;
      if (selectedSpecialties.length > 0 && !selectedSpecialties.includes(d.specialty)) return false;
      if (d.experienceYears < minExp) return false;
      if (d.fee > maxFee) return false;
      if (city && d.city !== city) return false;
      if (todayOnly && !d.availableToday) return false;
      return true;
    });
  }, [doctors, query, selectedSpecialties, expFilter, feeFilter, city, todayOnly]);

  const reset = () => {
    setQuery("");
    setSelectedSpecialties([]);
    setExpFilter("any");
    setFeeFilter("any");
    setCity("");
    setTodayOnly(false);
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
      <section className="flex flex-col gap-4 pb-5 border-b border-outline-variant">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-body text-body-sm text-on-surface-variant">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">chevron_right</span>
          <span className="text-on-surface font-medium" aria-current="page">Find a Doctor</span>
        </nav>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-headline-md sm:text-headline-lg text-on-surface">
              Find the Right Doctor for You
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">
              Book instant video consultations or clinic appointments with BMDC-verified specialists.
            </p>
          </div>
          <div className="w-full lg:w-[400px]">
            <label className="relative flex items-center">
              <span className="sr-only">Search doctors, specialties or hospitals</span>
              <span aria-hidden="true" className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-title-lg pointer-events-none">search</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search doctors, specialties or hospitals..."
                className="w-full pl-11 pr-4 py-2.5 rounded-[8px] bg-surface-container-lowest border border-outline-variant font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>
          </div>
        </div>
      </section>

      {/* Stitch 2-column layout: Left Filters Sidebar + Right Doctor List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside
          aria-label="Doctor filters"
          className="lg:col-span-3 bg-surface-container-lowest border border-outline-variant rounded-lg p-5 shadow-sm flex flex-col gap-5"
        >
          <div className="flex items-center justify-between pb-3 border-b border-outline-variant">
            <h2 className="font-title text-title-md text-on-surface">Filters</h2>
            <button
              type="button"
              onClick={reset}
              className="font-label text-label-md text-primary hover:underline"
            >
              Reset all
            </button>
          </div>

          {/* Specialty */}
          <div className="flex flex-col gap-2.5">
            <h3 className="font-label text-label-lg text-on-surface">Specialty</h3>
            <div className="flex flex-col gap-2">
              {SPECIALTIES.map((s) => (
                <label key={s.name} className="flex items-center justify-between gap-2 text-body-md text-on-surface cursor-pointer">
                  <span className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedSpecialties.includes(s.name)}
                      onChange={() => toggleSpecialty(s.name)}
                      className="rounded border-outline-variant text-primary accent-primary"
                    />
                    <span>{s.name}</span>
                  </span>
                  <span className="text-body-sm text-on-surface-variant tabular-nums">{s.count}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="flex flex-col gap-2.5 pt-3 border-t border-outline-variant">
            <h3 className="font-label text-label-lg text-on-surface">Experience</h3>
            <div className="flex flex-col gap-2">
              {EXPERIENCE_OPTIONS.map((e) => (
                <label key={e.id} className="flex items-center gap-2 text-body-md text-on-surface cursor-pointer">
                  <input
                    type="radio"
                    name="exp"
                    checked={expFilter === e.id}
                    onChange={() => setExpFilter(e.id)}
                    className="text-primary accent-primary"
                  />
                  <span>{e.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Consultation Fee */}
          <div className="flex flex-col gap-2.5 pt-3 border-t border-outline-variant">
            <h3 className="font-label text-label-lg text-on-surface">Consultation Fee</h3>
            <div className="flex flex-col gap-2">
              {FEE_OPTIONS.map((f) => (
                <label key={f.id} className="flex items-center gap-2 text-body-md text-on-surface cursor-pointer">
                  <input
                    type="radio"
                    name="fee"
                    checked={feeFilter === f.id}
                    onChange={() => setFeeFilter(f.id)}
                    className="text-primary accent-primary"
                  />
                  <span className="tabular-nums">{f.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Availability */}
          <div className="flex flex-col gap-2.5 pt-3 border-t border-outline-variant">
            <h3 className="font-label text-label-lg text-on-surface">Availability</h3>
            <label className="flex items-center gap-2 text-body-md text-on-surface cursor-pointer">
              <input
                type="checkbox"
                checked={todayOnly}
                onChange={(e) => setTodayOnly(e.target.checked)}
                className="rounded border-outline-variant text-primary accent-primary"
              />
              <span>Available Today</span>
            </label>
          </div>
        </aside>

        {/* Right: Doctor Cards */}
        <section className="lg:col-span-9 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
              Showing <strong className="text-on-surface">{filtered.length}</strong> verified specialist{filtered.length === 1 ? "" : "s"}
            </span>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-10 flex flex-col items-center gap-3 text-center">
              <span className="w-14 h-14 rounded-full bg-primary-container text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">person_search</span>
              </span>
              <h2 className="font-title text-title-lg text-on-surface">No doctors match your filters</h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-md">
                Try another specialty or fee range, or reset all filters to see every doctor.
              </p>
              <button type="button" onClick={reset} className="mt-1 px-4 py-2.5 rounded-[8px] bg-primary text-on-primary font-label text-label-lg">
                Reset filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                {filtered.slice((page - 1) * pageSize, page * pageSize).map((d) => (
                  <DoctorCard key={d.id} doctor={d} />
                ))}
              </div>

              <nav
                aria-label="Pagination"
                className="flex items-center justify-between pt-4 border-t border-outline-variant"
              >
                <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                  Page {page} of {Math.max(1, Math.ceil(filtered.length / pageSize))}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="px-3 py-1.5 rounded-[8px] border border-outline-variant text-on-surface-variant disabled:opacity-50 font-label text-label-md"
                  >
                    Previous
                  </button>
                  {Array.from({ length: Math.max(1, Math.ceil(filtered.length / pageSize)) }, (_, i) => i + 1).map(
                    (num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setPage(num)}
                        className={`px-3 py-1.5 rounded-[8px] font-label text-label-md tabular-nums ${
                          page === num
                            ? "bg-primary text-on-primary"
                            : "bg-surface-container-lowest border border-outline-variant text-on-surface hover:border-primary"
                        }`}
                      >
                        {num}
                      </button>
                    )
                  )}
                  <button
                    type="button"
                    disabled={page >= Math.ceil(filtered.length / pageSize)}
                    onClick={() => setPage((p) => Math.min(Math.ceil(filtered.length / pageSize), p + 1))}
                    className="px-3 py-1.5 rounded-[8px] bg-surface-container-lowest border border-outline-variant text-on-surface hover:border-primary disabled:opacity-50 font-label text-label-md"
                  >
                    Next
                  </button>
                </div>
              </nav>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
