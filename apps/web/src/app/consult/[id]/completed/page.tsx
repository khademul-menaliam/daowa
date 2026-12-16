"use client";

import { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Badge } from "@/components/ui/primitives";

const prescription = [
  { name: "Napa Extend 665mg", generic: "Paracetamol", dose: "1 tablet every 8 hours as needed", qty: "10 tablets", price: 35 },
  { name: "Fexo 120mg", generic: "Fexofenadine HCl", dose: "1 tablet twice daily for 5 days", qty: "10 tablets", price: 160 },
];

export default function ConsultationCompletedPage() {
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <header className="h-16 px-4 sm:px-8 bg-surface-container-lowest border-b border-outline-variant flex items-center justify-between">
        <Logo />
        <Link href="/dashboard/customer" className="font-label text-label-md text-primary hover:underline">
          Go to Dashboard
        </Link>
      </header>

      <main className="flex-1 max-w-[1100px] w-full mx-auto px-4 sm:px-8 py-8 flex flex-col gap-6">
        <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-5">
          <span className="w-14 h-14 rounded-full bg-primary-container text-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">task_alt</span>
          </span>
          <div className="flex-1 flex flex-col gap-1">
            <span className="font-label text-label-lg text-primary">Consultation Completed</span>
            <h1 className="font-headline text-headline-md text-on-surface">
              Thank you for consulting with Dr. Farhana Rahman
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">
              Your summary and digital prescription are saved to your DAOWA health records.
            </p>
          </div>
          <Badge variant="mint" icon="lock">Encrypted record</Badge>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Summary */}
          <section className="lg:col-span-7 flex flex-col gap-5">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-6 flex flex-col gap-4">
              <h2 className="font-headline text-title-lg text-on-surface">Consultation Summary</h2>
              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: "Doctor", value: "Dr. Farhana Rahman" },
                  { label: "Specialty", value: "Medicine Specialist" },
                  { label: "Date", value: "16 Dec 2026" },
                  { label: "Duration", value: "12 min 40 s" },
                ].map((row) => (
                  <div key={row.label} className="p-3 rounded-[8px] bg-surface border border-outline-variant">
                    <dt className="font-label text-label-md text-on-surface-variant">{row.label}</dt>
                    <dd className="font-title text-body-md text-on-surface tabular-nums">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-col gap-2">
                <h3 className="font-label text-label-lg text-on-surface">Doctor&apos;s notes</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Viral fever with mild body ache. No breathing difficulty or chest pain. Advised
                  rest, plenty of fluids, and paracetamol as needed. Return if fever lasts more
                  than 5 days or symptoms worsen.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-[8px] bg-surface border border-outline-variant">
                  <p className="font-label text-label-md text-on-surface-variant">Diagnosis</p>
                  <p className="font-title text-title-md text-on-surface">Acute viral fever</p>
                </div>
                <div className="p-3 rounded-[8px] bg-surface border border-outline-variant">
                  <p className="font-label text-label-md text-on-surface-variant">Follow-up</p>
                  <p className="font-title text-title-md text-on-surface">If fever persists beyond 5 days</p>
                </div>
              </div>
            </div>

            {/* Rating */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-6 flex flex-col gap-3">
              <h2 className="font-headline text-title-lg text-on-surface">Rate your consultation</h2>
              {submitted ? (
                <p className="font-body text-body-md text-primary inline-flex items-center gap-2">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">check_circle</span>
                  Thank you! Your feedback helps other patients.
                </p>
              ) : (
                <>
                  <p className="font-body text-body-md text-on-surface-variant">How was your experience with Dr. Farhana Rahman?</p>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setRating(n)}
                        aria-label={`Rate ${n} star${n > 1 ? "s" : ""}`}
                        aria-pressed={rating >= n}
                        className="p-1"
                      >
                        <span
                          className={`material-symbols-outlined text-headline-sm ${rating >= n ? "text-warning" : "text-outline-variant"}`}
                          style={{ fontVariationSettings: rating >= n ? '"FILL" 1' : '"FILL" 0' }}
                          aria-hidden="true"
                        >
                          star
                        </span>
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    disabled={rating === 0}
                    onClick={() => setSubmitted(true)}
                    className="self-start px-4 py-2.5 rounded-[8px] bg-primary text-on-primary font-label text-label-lg disabled:opacity-50"
                  >
                    Submit Rating
                  </button>
                </>
              )}
            </div>
          </section>

          {/* Prescription */}
          <aside className="lg:col-span-5 flex flex-col gap-5">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-headline text-title-lg text-on-surface">Digital Prescription</h2>
                <Badge variant="primary" icon="verified">Signed</Badge>
              </div>
              <div className="p-3 rounded-[8px] bg-surface border border-outline-variant font-body text-body-sm text-on-surface-variant flex flex-col gap-1">
                <span className="font-title text-title-md text-on-surface">Dr. Farhana Rahman</span>
                <span>MBBS, FCPS (Medicine) · BMDC Reg. No. 78211</span>
                <span className="tabular-nums">Rx ID: RX-2026-00841 · 16 Dec 2026</span>
              </div>

              <div className="flex flex-col gap-3">
                {prescription.map((m) => (
                  <div key={m.name} className="p-3 rounded-[8px] bg-surface border border-outline-variant flex flex-col gap-1">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-title text-title-md text-on-surface">{m.name}</span>
                      <span className="font-label text-label-md text-primary tabular-nums">৳{m.price}</span>
                    </div>
                    <span className="font-body text-body-sm text-on-surface-variant">{m.generic}</span>
                    <span className="font-body text-body-sm text-on-surface">{m.dose}</span>
                    <span className="font-body text-body-sm text-on-surface-variant">Qty: {m.qty}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2">
                <Link
                  href="/medicines"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">local_pharmacy</span>
                  Order Prescribed Medicines
                </Link>
                <button
                  type="button"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-lg hover:bg-surface-container-low"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">download</span>
                  View Rx PDF
                </button>
                <Link
                  href="/"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] bg-surface text-on-surface border border-outline-variant font-label text-label-md hover:bg-surface-container-low"
                >
                  Return to Home
                </Link>
              </div>
            </div>

            <div className="bg-primary-container border border-outline-variant rounded-lg p-5 flex flex-col gap-3">
              <h2 className="font-title text-title-md text-on-surface">Need another consultation?</h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Book a follow-up with Dr. Farhana Rahman or browse other BMDC-verified specialists.
              </p>
              <Link
                href="/doctors/dr-farhana-rahman#booking"
                className="self-start inline-flex items-center justify-center px-4 py-2.5 rounded-[8px] bg-primary text-on-primary font-label text-label-lg"
              >
                Book Follow-up
              </Link>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
