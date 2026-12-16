"use client";

import { useState } from "react";
import Link from "next/link";
import type { Doctor } from "@/types";
import { Avatar, Badge, FormField, inputClass } from "@/components/ui/primitives";

const DATES = [
  { id: "today", label: "Today", sub: "16 Dec" },
  { id: "tomorrow", label: "Tomorrow", sub: "17 Dec" },
  { id: "fri", label: "Friday", sub: "18 Dec" },
  { id: "sat", label: "Saturday", sub: "19 Dec" },
];

export function DoctorBooking({ doctor }: { doctor: Doctor }) {
  const [mode, setMode] = useState<"video" | "in-person">("video");
  const [date, setDate] = useState(doctor.availableToday ? "today" : "tomorrow");
  const [slot, setSlot] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [reason, setReason] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState(false);

  const fee = mode === "video" ? doctor.fee : doctor.fee + 200;

  function validate() {
    const next: Record<string, string> = {};
    if (!slot) next.slot = "Please select a time slot.";
    if (name.trim().length < 3) next.name = "Enter your full name (at least 3 characters).";
    if (!/^(\+8801|01)[3-9]\d{8}$/.test(phone.replace(/[\s-]/g, ""))) {
      next.phone = "Enter a valid Bangladeshi mobile number (e.g. 01711-000482).";
    }
    if (reason.trim().length < 5) next.reason = "Briefly describe your health concern.";
    return next;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setConfirmed(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  if (confirmed) {
    const dateLabel = DATES.find((d) => d.id === date)?.label;
    return (
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
        <div className="max-w-2xl mx-auto w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-6 sm:p-8 flex flex-col gap-5">
          <span className="self-start inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-md">
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">check_circle</span>
            Appointment confirmed
          </span>
          <h1 className="font-headline text-headline-md text-on-surface">
            You&apos;re booked with {doctor.name}
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            A confirmation SMS with your consultation link has been prepared for{" "}
            <span className="font-semibold text-on-surface tabular-nums">{phone}</span>. In the full
            product it is sent through the DAOWA API.
          </p>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: "Doctor", value: `${doctor.name} · ${doctor.specialty}` },
              { label: "Date & time", value: `${dateLabel}, ${slot}` },
              { label: "Consultation type", value: mode === "video" ? "Video Consultation" : "In-person visit" },
              { label: "Fee", value: `৳${fee}` },
              { label: "Patient", value: name },
              { label: "Reference", value: "APT-8822" },
            ].map((row) => (
              <div key={row.label} className="p-3 rounded-[8px] bg-surface border border-outline-variant">
                <dt className="font-label text-label-md text-on-surface-variant">{row.label}</dt>
                <dd className="font-title text-title-md text-on-surface tabular-nums">{row.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <Link
              href="/consult/c-1001/waiting-room"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">video_call</span>
              Go to Waiting Room
            </Link>
            <button
              type="button"
              onClick={() => setConfirmed(false)}
              className="inline-flex items-center justify-center px-5 py-3 rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-lg hover:bg-surface-container-low"
            >
              Book another slot
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-body text-body-sm text-on-surface-variant flex-wrap">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span className="material-symbols-outlined text-body-lg" aria-hidden="true">chevron_right</span>
        <Link href="/doctors" className="hover:text-primary">Find a Doctor</Link>
        <span className="material-symbols-outlined text-body-lg" aria-hidden="true">chevron_right</span>
        <span className="text-on-surface font-medium" aria-current="page">{doctor.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Profile */}
        <section className="lg:col-span-7 flex flex-col gap-5">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-6 flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5">
              <Avatar name={doctor.name} src={doctor.photo || undefined} size={96} />
              <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="mint" icon="verified">BMDC Verified</Badge>
                  {doctor.availableToday ? <Badge variant="primary">Available today</Badge> : <Badge variant="neutral">Next: Tomorrow</Badge>}
                </div>
                <h1 className="font-headline text-headline-md text-on-surface">{doctor.name}</h1>
                <p className="font-body text-body-lg text-primary">{doctor.specialty}</p>
                <p className="font-body text-body-md text-on-surface-variant">{doctor.degrees}</p>
                <p className="font-body text-body-sm text-on-surface-variant tabular-nums">{doctor.bmdc}</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 font-body text-body-sm text-on-surface-variant">
                  <span className="inline-flex items-center gap-1 text-on-surface tabular-nums">
                    <span
                      className="material-symbols-outlined text-warning text-title-md"
                      style={{ fontVariationSettings: '"FILL" 1' }}
                      aria-hidden="true"
                    >
                      star
                    </span>
                    <span className="font-semibold">{doctor.rating}</span> ({doctor.reviews} reviews)
                  </span>
                  <span>{doctor.experienceYears} years experience</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { icon: "local_hospital", label: "Hospital", value: doctor.hospital },
                { icon: "location_on", label: "Location", value: `${doctor.area}, ${doctor.city}` },
                { icon: "translate", label: "Languages", value: doctor.languages.join(", ") },
              ].map((item) => (
                <div key={item.label} className="p-3 rounded-[8px] bg-surface border border-outline-variant flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">{item.icon}</span>
                  <span className="flex flex-col">
                    <span className="font-label text-label-md text-on-surface-variant">{item.label}</span>
                    <span className="font-body text-body-md text-on-surface">{item.value}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-6 flex flex-col gap-5">
            <div className="flex flex-col gap-2.5">
              <h2 className="font-headline text-headline-sm text-on-surface">Biography</h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose">{doctor.bio}</p>
            </div>
            <div className="pt-5 border-t border-outline-variant flex flex-col gap-3">
              <h2 className="font-headline text-headline-sm text-on-surface">Qualifications &amp; Affiliations</h2>
              <ul className="flex flex-col gap-2.5 text-body-md text-on-surface-variant">
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-primary text-title-md mt-0.5" aria-hidden="true">school</span>
                  <span><strong className="text-on-surface font-medium">{doctor.degrees}</strong> — {doctor.hospital}</span>
                </li>
                {doctor.focusAreas.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-primary text-title-md mt-0.5" aria-hidden="true">verified</span>
                    <span>Clinical Focus: <strong className="text-on-surface font-medium">{f}</strong></span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-6 flex flex-col gap-4">
            <h2 className="font-headline text-title-lg text-on-surface">Patient Reviews</h2>
            {[
              { name: "Rumana Akter", date: "10 Dec 2026", text: "Very patient and explained everything clearly. The video consultation started on time." },
              { name: "Imran Chowdhury", date: "28 Nov 2026", text: "Good experience. The digital prescription was easy to use at the pharmacy." },
            ].map((r) => (
              <div key={r.name} className="p-4 rounded-[8px] bg-surface border border-outline-variant flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-title text-title-md text-on-surface">{r.name}</span>
                  <span className="font-body text-body-sm text-on-surface-variant tabular-nums">{r.date}</span>
                </div>
                <div className="flex items-center gap-0.5 text-warning" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <span
                      key={i}
                      className="material-symbols-outlined text-body-lg"
                      style={{ fontVariationSettings: '"FILL" 1' }}
                      aria-hidden="true"
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="font-body text-body-md text-on-surface-variant">{r.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Booking panel */}
        <aside id="booking" className="lg:col-span-5 lg:sticky lg:top-24">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-6 flex flex-col gap-5"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-title-lg text-on-surface">Book Appointment</h2>
              <span className="font-headline text-title-lg font-bold text-primary tabular-nums">৳{fee}</span>
            </div>

            {/* Mode tabs */}
            <div className="grid grid-cols-2 gap-1 p-1 rounded-[8px] bg-surface border border-outline-variant">
              {(
                [
                  ["video", "Video Consultation"],
                  ["in-person", "In-person (+৳200)"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setMode(value)}
                  aria-pressed={mode === value}
                  className={`py-2 px-2 rounded-[6px] font-label text-label-md transition-colors duration-100 ${
                    mode === value
                      ? "bg-primary text-on-primary"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Date */}
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md text-on-surface">Select date</span>
              <div className="grid grid-cols-4 gap-2">
                {DATES.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDate(d.id)}
                    aria-pressed={date === d.id}
                    className={`flex flex-col items-center py-2 rounded-[8px] border font-label text-label-md transition-colors duration-100 ${
                      date === d.id
                        ? "bg-primary-container border-primary text-on-primary-container"
                        : "bg-surface border-outline-variant text-on-surface-variant hover:border-primary"
                    }`}
                  >
                    {d.label}
                    <span className="font-body text-body-sm tabular-nums">{d.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Slots */}
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md text-on-surface">Select time slot</span>
              <div className="grid grid-cols-3 gap-2">
                {doctor.slots.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setSlot(s);
                      setErrors((prev) => ({ ...prev, slot: "" }));
                    }}
                    aria-pressed={slot === s}
                    className={`py-2 rounded-[8px] border font-label text-label-md tabular-nums transition-colors duration-100 ${
                      slot === s
                        ? "bg-primary text-on-primary border-primary"
                        : "bg-surface border-outline-variant text-on-surface-variant hover:border-primary"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {errors.slot && (
                <span role="alert" className="font-body text-body-sm text-error">{errors.slot}</span>
              )}
            </div>

            <div className="h-px bg-outline-variant" />

            <FormField label="Patient full name" error={errors.name}>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Tanvir Hasan"
                className={inputClass}
                aria-invalid={Boolean(errors.name)}
              />
            </FormField>
            <FormField label="Mobile number" error={errors.phone} hint="Used for the consultation SMS reminder.">
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+880 1711-000482"
                className={`${inputClass} tabular-nums`}
                aria-invalid={Boolean(errors.phone)}
              />
            </FormField>
            <FormField label="Reason for visit" error={errors.reason}>
              <textarea
                rows={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Briefly describe your symptoms..."
                className={`${inputClass} resize-none`}
                aria-invalid={Boolean(errors.reason)}
              />
            </FormField>

            <button
              type="submit"
              className="w-full py-3 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:opacity-95 transition-colors duration-100"
            >
              Confirm Booking · ৳{fee}
            </button>
            <p className="flex items-start gap-1.5 font-body text-body-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-body-lg text-primary shrink-0" aria-hidden="true">lock</span>
              Free cancellation up to 2 hours before your appointment.
            </p>
          </form>
        </aside>
      </div>
    </div>
  );
}
