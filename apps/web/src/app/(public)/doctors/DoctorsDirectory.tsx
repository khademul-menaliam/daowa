"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Doctor } from "@/types";
import { DoctorCard } from "@/components/domain/DoctorCard";
import { inputClass } from "@/components/ui/primitives";

const SPECIALTIES = ["Medicine Specialist", "Cardiologist", "Dermatologist", "Paediatrician"];
const CITIES = ["Dhaka", "Chattogram"];

export function DoctorsDirectory({ doctors }: { doctors: Doctor[] }) {
  const [query, setQuery] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [city, setCity] = useState("");
  const [todayOnly, setTodayOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return doctors.filter((d) => {
      if (q && !`${d.name} ${d.specialty} ${d.hospital} ${d.area}`.toLowerCase().includes(q)) return false;
      if (specialty && d.specialty !== specialty) return false;
      if (city && d.city !== city) return false;
      if (todayOnly && !d.availableToday) return false;
      return true;
    });
  }, [doctors, query, specialty, city, todayOnly]);

  const reset = () => {
    setQuery("");
    setSpecialty("");
    setCity("");
    setTodayOnly(false);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-6 sm:py-8 flex flex-col gap-6">
      <section className="flex flex-col gap-4 pb-5 sm:pb-6 border-b border-outline-variant">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-body text-body-sm text-on-surface-variant">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">chevron_right</span>
          <span className="text-on-surface font-medium" aria-current="page">Find a Doctor</span>
        </nav>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-headline-md sm:text-headline-lg text-on-surface">Find a Doctor</h1>
            <p className="font-body text-body-md text-on-surface-variant">
              Book a video consultation with BMDC-verified specialists in Dhaka and Chattogram.
            </p>
          </div>
          <div className="w-full lg:w-[420px]">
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

      {/* Filter bar */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4 sm:p-5 flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSpecialty("")}
            className={`px-3 py-1.5 rounded-full font-label text-label-md border transition-colors duration-100 ${
              specialty === ""
                ? "bg-primary text-on-primary border-primary"
                : "bg-surface text-on-surface-variant border-outline-variant hover:border-primary"
            }`}
          >
            All Specialties
          </button>
          {SPECIALTIES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSpecialty(specialty === s ? "" : s)}
              className={`px-3 py-1.5 rounded-full font-label text-label-md border transition-colors duration-100 ${
                specialty === s
                  ? "bg-primary text-on-primary border-primary"
                  : "bg-surface text-on-surface-variant border-outline-variant hover:border-primary"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2">
            <span className="font-label text-label-md text-on-surface-variant">City</span>
            <select value={city} onChange={(e) => setCity(e.target.value)} className={`${inputClass} !w-auto !py-1.5 !text-body-sm`}>
              <option value="">All cities</option>
              {CITIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 font-body text-body-md text-on-surface cursor-pointer">
            <input
              type="checkbox"
              checked={todayOnly}
              onChange={(e) => setTodayOnly(e.target.checked)}
              className="accent-primary"
            />
            Available today
          </label>
          <span className="ml-auto font-body text-body-sm text-on-surface-variant tabular-nums">
            {filtered.length} doctor{filtered.length === 1 ? "" : "s"} found
          </span>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <section className="lg:col-span-8 flex flex-col gap-4 sm:gap-5">
          {filtered.length === 0 ? (
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-10 flex flex-col items-center gap-3 text-center">
              <span className="w-14 h-14 rounded-full bg-primary-container text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">person_search</span>
              </span>
              <h2 className="font-title text-title-lg text-on-surface">No doctors match your filters</h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-md">
                Try another specialty or city, or reset all filters to see every doctor.
              </p>
              <button type="button" onClick={reset} className="mt-1 px-4 py-2.5 rounded-[8px] bg-primary text-on-primary font-label text-label-lg">
                Reset filters
              </button>
            </div>
          ) : (
            filtered.map((d) => <DoctorCard key={d.id} doctor={d} />)
          )}
        </section>

        <aside className="lg:col-span-4 flex flex-col gap-4 lg:sticky lg:top-24">
          <div className="bg-primary-container border border-outline-variant rounded-lg p-5 flex flex-col gap-3">
            <h2 className="font-headline text-title-lg text-on-surface">How online consultation works</h2>
            {[
              { icon: "manage_search", title: "Choose your doctor", desc: "Compare BMDC registration, experience and fees." },
              { icon: "event_available", title: "Book a time slot", desc: "Pick a convenient time. Pay the consultation fee." },
              { icon: "video_call", title: "Join the video room", desc: "Test your camera, then join securely from the waiting room." },
              { icon: "prescription", title: "Receive e-prescription", desc: "Order medicines with your digital Rx in one click." },
            ].map((s, i) => (
              <div key={s.title} className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-[8px] bg-surface-container-lowest text-primary flex items-center justify-center shrink-0 relative">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">{s.icon}</span>
                  <span className="absolute -top-1.5 -left-1.5 w-4 h-4 rounded-full bg-primary text-on-primary text-[10px] font-bold flex items-center justify-center tabular-nums">{i + 1}</span>
                </span>
                <span className="flex flex-col">
                  <span className="font-label text-label-lg text-on-surface">{s.title}</span>
                  <span className="font-body text-body-sm text-on-surface-variant">{s.desc}</span>
                </span>
              </div>
            ))}
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-2">
            <h3 className="font-title text-title-md text-on-surface">Need help booking?</h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              Our care team is available 24/7 to help you find the right specialist.
            </p>
            <a href="tel:+8809600123456" className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:underline tabular-nums">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span>
              +880 9600-123456
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
