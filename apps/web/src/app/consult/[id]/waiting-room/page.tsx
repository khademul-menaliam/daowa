"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Avatar, Badge } from "@/components/ui/primitives";

export default function WaitingRoomPage() {
  const [seconds, setSeconds] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, []);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <header className="h-14 px-4 sm:px-8 bg-surface-container-lowest border-b border-outline-variant flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="hidden sm:inline font-label text-label-md text-on-surface-variant">
            Video Waiting Room · APT-8492
          </span>
        </div>
        <Link href="/doctors" className="font-label text-label-md text-primary hover:underline">
          Leave Waiting Room
        </Link>
      </header>

      <main className="flex-1 max-w-[1100px] w-full mx-auto px-4 sm:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Waiting card */}
        <section className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-lg p-6 sm:p-8 flex flex-col items-center text-center gap-5">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-md">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" aria-hidden="true" />
            You are next · #1 in Queue
          </span>

          <div className="relative">
            <Avatar name="Dr. Farhana Rahman" src="/images/doctor_farhana.jpg" size={104} />
            <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-secondary text-on-secondary flex items-center justify-center border-2 border-surface-container-lowest">
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">videocam</span>
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-headline-md text-on-surface">Dr. Farhana Rahman</h1>
            <p className="font-body text-body-md text-primary">Medicine Specialist · MBBS, FCPS (Medicine)</p>
            <p className="font-body text-body-sm text-on-surface-variant tabular-nums">BMDC Reg. No. 78211</p>
          </div>

          <div className="w-full bg-surface border border-outline-variant rounded-md p-4 flex flex-col gap-2">
            <p className="font-title text-title-md text-on-surface">
              Your consultation is scheduled for 04:30 PM
            </p>
            <p className="font-body text-body-md text-on-surface-variant">
              The doctor will admit you shortly. Please keep this tab open — you will join the video room automatically.
            </p>
            <p className="font-label text-label-md text-primary tabular-nums">Waiting for {mm}:{ss}</p>
          </div>

          <label className="flex items-start gap-2.5 text-left p-3 rounded-[8px] bg-surface border border-outline-variant w-full cursor-pointer">
            <input
              type="checkbox"
              checked={ready}
              onChange={(e) => setReady(e.target.checked)}
              className="mt-0.5 accent-primary"
            />
            <span className="font-body text-body-sm text-on-surface-variant">
              <span className="font-label text-label-md text-on-surface block">I am ready for my consultation</span>
              I am in a quiet, well-lit place and my phone or laptop is charged.
            </span>
          </label>

          <div className="flex flex-col sm:flex-row gap-2.5 w-full">
            <Link
              href="/consult/c-1001/device-test"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-lg hover:bg-surface-container-low"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">settings_voice</span>
              Test Camera &amp; Mic
            </Link>
            <Link
              href="/consult/c-1001"
              aria-disabled={!ready}
              onClick={(e) => {
                if (!ready) e.preventDefault();
              }}
              className={`flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[8px] font-label text-label-lg transition-colors duration-100 ${
                ready
                  ? "bg-primary text-on-primary hover:opacity-95"
                  : "bg-surface-container-high text-on-surface-variant cursor-not-allowed"
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">video_call</span>
              Join Consultation Room
            </Link>
          </div>
          {!ready && (
            <p className="font-body text-body-sm text-on-surface-variant">
              Tick the readiness box above to enable the join button.
            </p>
          )}
        </section>

        {/* Side info */}
        <aside className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-3">
            <h2 className="font-title text-title-md text-on-surface">Appointment details</h2>
            {[
              { icon: "event", label: "Date", value: "Today, 16 Dec 2026" },
              { icon: "schedule", label: "Time", value: "04:30 PM (BST)" },
              { icon: "videocam", label: "Type", value: "Video Consultation" },
              { icon: "payments", label: "Fee paid", value: "৳800" },
              { icon: "receipt_long", label: "Reference", value: "APT-8821" },
            ].map((row) => (
              <div key={row.label} className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-[8px] bg-primary-container text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">{row.icon}</span>
                </span>
                <span className="flex flex-col">
                  <span className="font-label text-label-md text-on-surface-variant">{row.label}</span>
                  <span className="font-body text-body-md text-on-surface tabular-nums">{row.value}</span>
                </span>
              </div>
            ))}
          </div>

          <div className="bg-primary-container border border-outline-variant rounded-lg p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-title text-title-md text-on-surface">Pre-Consultation Checklist</h2>
              <Badge variant="primary">Estimated Wait: ~2 minutes</Badge>
            </div>
            {[
              "Use headphones for clearer audio.",
              "Sit in a quiet, well-lit room, facing a window or lamp.",
              "Keep your prescription list and past reports nearby.",
              "Do not drive or walk while consulting.",
            ].map((tip) => (
              <p key={tip} className="flex items-start gap-2 font-body text-body-sm text-on-surface-variant">
                <span className="material-symbols-outlined text-primary text-body-lg shrink-0" aria-hidden="true">check_circle</span>
                {tip}
              </p>
            ))}
          </div>
        </aside>
      </main>
    </div>
  );
}
