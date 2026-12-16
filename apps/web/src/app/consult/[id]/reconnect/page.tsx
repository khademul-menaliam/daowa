"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Avatar } from "@/components/ui/primitives";

export default function ReconnectPage() {
  const [countdown, setCountdown] = useState(15);
  const [retrying, setRetrying] = useState(true);

  useEffect(() => {
    if (countdown <= 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRetrying(false);
      return;
    }
    const t = window.setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => window.clearTimeout(t);
  }, [countdown]);

  function retry() {
    setCountdown(15);
    setRetrying(true);
  }

  return (
    <div className="min-h-screen bg-on-surface text-white flex flex-col">
      <header className="h-16 px-4 sm:px-8 flex items-center justify-between border-b border-white/10">
        <Logo inverted />
        <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-md">
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">wifi_off</span>
          Connection interrupted
        </span>
      </header>

      <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="max-w-lg w-full bg-[#1b2c37] border border-white/10 rounded-lg p-6 sm:p-8 flex flex-col items-center text-center gap-5">
          <div className="relative">
            <span className="absolute inset-0 rounded-full border-4 border-secondary/30 animate-ping" aria-hidden="true" />
            <Avatar name="Dr. Farhana Rahman" src="/images/doctor_farhana.jpg" size={96} />
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="font-headline text-headline-md">Reconnecting to your consultation…</h1>
            <p className="font-body text-body-md text-white/70">
              Your consultation with <span className="text-white font-semibold">Dr. Farhana Rahman</span> is still active.
              Please stay on this page.
            </p>
          </div>

          <div className="w-full bg-white/5 border border-white/10 rounded-md p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between font-label text-label-md">
              <span className="text-white/70">{retrying ? "Trying to restore video and audio" : "Automatic retry paused"}</span>
              {retrying && <span className="tabular-nums">{countdown}s</span>}
            </div>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-secondary rounded-full transition-all duration-1000 ease-linear"
                style={{ width: retrying ? `${((15 - countdown) / 15) * 100}%` : "0%" }}
              />
            </div>
            <div className="flex items-center gap-4 font-body text-body-sm text-white/60">
              <span className="inline-flex items-center gap-1">
                <span className="material-symbols-outlined text-body-md text-secondary" aria-hidden="true">check</span>
                Chat history saved
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="material-symbols-outlined text-body-md text-secondary" aria-hidden="true">check</span>
                Prescription draft kept
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 w-full">
            <button
              type="button"
              onClick={retry}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">refresh</span>
              Reconnect Now
            </button>
            <Link
              href="/consult/c-1001"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[8px] bg-white/10 text-white border border-white/15 font-label text-label-lg hover:bg-white/15"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">headset_mic</span>
              Rejoin Audio Only
            </Link>
          </div>

          <Link href="/consult/c-1001/completed" className="font-label text-label-md text-white/60 hover:text-white hover:underline">
            End consultation and view summary instead
          </Link>
        </div>
      </main>
    </div>
  );
}
