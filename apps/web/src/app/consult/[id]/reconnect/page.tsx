"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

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
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <header className="bg-surface-container-lowest border-b border-outline-variant px-4 sm:px-8 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="hidden sm:inline font-body text-body-sm text-on-surface-variant">
            · Dr. Farhana Rahman (APT-8492)
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-md">
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">wifi_off</span>
          <span>Reconnecting...</span>
        </span>
      </header>

      <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="max-w-lg w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-6 sm:p-8 shadow-sm text-center flex flex-col items-center gap-5">
          <div className="w-16 h-16 rounded-full bg-warning-container text-on-warning-container flex items-center justify-center">
            <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">sync_problem</span>
          </div>

          <div className="flex flex-col gap-1.5">
            <h1 className="font-headline text-headline-md text-on-surface">
              Reconnecting to Video Call
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">
              Your internet connection dipped briefly. We are restoring your encrypted WebRTC session with Dr. Farhana Rahman.
            </p>
          </div>

          <div className="w-full p-3.5 rounded-[8px] bg-surface border border-outline-variant flex items-center justify-between text-body-sm">
            <span className="text-on-surface-variant">
              Session Timer (Paused) {retrying ? `· Retrying (${countdown}s)` : ""}
            </span>
            <span className="font-medium text-on-surface tabular-nums">08:42</span>
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={retry}
              className="py-2.5 px-4 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
            >
              Retry Connection
            </button>
            <Link
              href="/consult/c-1001"
              className="py-2.5 px-4 rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-lg hover:bg-surface-container-low inline-flex items-center justify-center"
            >
              Switch to Audio Only
            </Link>
          </div>

          <Link
            href="/consult/c-1001/completed"
            className="font-label text-label-md text-on-surface-variant hover:text-primary hover:underline"
          >
            End consultation and view summary
          </Link>
        </div>
      </main>
    </div>
  );
}
