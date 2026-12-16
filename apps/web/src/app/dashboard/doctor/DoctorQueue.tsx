"use client";

import { useState } from "react";
import Link from "next/link";
import type { DoctorScheduleItem } from "@/types";
import { Badge } from "@/components/ui/primitives";

const statusStyles: Record<string, string> = {
  "Waiting": "bg-warning-container text-on-warning-container",
  "In consultation": "bg-primary-container text-on-primary-container",
  "Scheduled": "bg-surface-container-low text-on-surface-variant",
  "Completed": "bg-secondary-container text-on-secondary-container",
};

export function DoctorQueue({ queue }: { queue: DoctorScheduleItem[] }) {
  const [online, setOnline] = useState(true);
  const [items, setItems] = useState(queue);

  function startConsultation(id: string) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: "In consultation" }
          : item.status === "In consultation"
            ? { ...item, status: "Completed" }
            : item,
      ),
    );
  }

  return (
    <>
      <div className="flex items-center gap-3">
        <button
          type="button"
          role="switch"
          aria-checked={online}
          onClick={() => setOnline((v) => !v)}
          aria-label="Toggle accepting consultations"
          className={`relative w-11 h-6 rounded-full transition-colors duration-100 ${online ? "bg-primary" : "bg-outline-variant"}`}
        >
          <span
            className={`absolute top-0.5 w-5 h-5 rounded-full bg-surface-container-lowest shadow-sm transition-all duration-100 ${online ? "left-[22px]" : "left-0.5"}`}
          />
        </button>
        <span className="font-label text-label-lg text-on-surface">
          {online ? "Online — accepting consultations" : "Offline — not accepting consultations"}
        </span>
      </div>

      <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-headline text-title-lg text-on-surface">Today&apos;s Patient Queue</h2>
          <Badge variant="primary">{items.filter((i) => i.status === "Waiting" || i.status === "In consultation").length} active</Badge>
        </div>
        <div className="flex flex-col gap-3">
          {items.map((p) => (
            <div key={p.id} className="p-4 rounded-md bg-surface border border-outline-variant flex flex-col md:flex-row md:items-center gap-3">
              <span className="w-11 h-11 rounded-full bg-primary-container text-primary flex items-center justify-center font-headline font-bold shrink-0">
                {p.patientName.split(" ").map((s) => s[0]).slice(0, 2).join("")}
              </span>
              <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-title text-title-md text-on-surface">{p.patientName}</span>
                  <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                    {p.age} yrs · {p.gender} · {p.time}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full font-label text-label-md ${statusStyles[p.status]}`}>
                    {p.status}
                  </span>
                </div>
                <p className="font-body text-body-md text-on-surface-variant">{p.reason}</p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {p.type} · Fee ৳{p.fee}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                {p.status === "Waiting" || p.status === "In consultation" ? (
                  <button
                    type="button"
                    onClick={() => startConsultation(p.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-primary text-on-primary font-label text-label-md hover:opacity-95"
                  >
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">videocam</span>
                    {p.status === "In consultation" ? "Resume" : "Start Video Call"}
                  </button>
                ) : (
                  <Link
                    href="/consult/c-1001"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-md hover:bg-surface-container-low"
                  >
                    View Details
                  </Link>
                )}
                <button type="button" className="px-3 py-2 rounded-[8px] bg-surface-container-lowest text-on-surface-variant border border-outline-variant font-label text-label-md hover:bg-surface-container-low">
                  Notes
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
