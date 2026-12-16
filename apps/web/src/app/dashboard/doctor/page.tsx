import type { Metadata } from "next";
import Link from "next/link";
import { dashboardService } from "@/services/dashboardService";
import { Avatar, Badge, StatCard } from "@/components/ui/primitives";
import { DoctorQueue } from "./DoctorQueue";

export const metadata: Metadata = { title: "Doctor Dashboard — DAOWA" };

export default async function DoctorDashboardPage() {
  const queue = await dashboardService.getDoctorQueue();

  return (
    <div className="max-w-[1280px] mx-auto flex flex-col gap-6">
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar name="Dr. Farhana Rahman" src="/images/doctor_farhana.jpg" size={56} />
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-headline text-headline-md text-on-surface">Clinical Practice Overview</h1>
              <Badge variant="mint" icon="verified">Online · Accepting Consults</Badge>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              Dr. Farhana Rahman · Medicine &amp; Diabetes · BMDC Reg: A-48219
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/doctors/dr-farhana-rahman#booking"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-lg hover:bg-surface-container-low"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">schedule</span>
            Manage Slots
          </Link>
          <Link
            href="/consult/c-1001"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">videocam</span>
            Start Video Consult
          </Link>
        </div>
      </section>

      {/* 4 KPI cards at top matching Stitch */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatCard label="Total Patients" value="1,284" icon="groups" trend="+42 new this month" />
        <StatCard label="Today's Appointments" value="12" icon="calendar_month" sub="6 completed · 6 remaining" />
        <StatCard label="Upcoming Consultations" value="18" icon="videocam" sub="Next: 4:30 PM · Tanvir Ahmed" />
        <StatCard label="Total Earnings" value="৳ 1,84,200" icon="payments" sub="December 2026" />
      </section>

      <DoctorQueue queue={queue} />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <section id="schedule" className="xl:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-headline text-title-lg text-on-surface">Weekly Consultation Volume</h2>
            <span className="font-body text-body-sm text-on-surface-variant">December 2026 · 15 – 21 Dec</span>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {[
              { day: "Mon", date: "15", count: 6 },
              { day: "Tue", date: "16", count: 8, today: true },
              { day: "Wed", date: "17", count: 5 },
              { day: "Thu", date: "18", count: 7 },
              { day: "Fri", date: "19", count: 0 },
              { day: "Sat", date: "20", count: 4 },
              { day: "Sun", date: "21", count: 6 },
            ].map((d) => (
              <div
                key={d.date}
                className={`flex flex-col items-center gap-1 py-3 rounded-[8px] border ${
                  d.today
                    ? "bg-primary text-on-primary border-primary"
                    : d.count === 0
                      ? "bg-surface border-outline-variant text-on-surface-variant"
                      : "bg-surface-container-lowest border-outline-variant text-on-surface"
                }`}
              >
                <span className="font-label text-label-sm">{d.day}</span>
                <span className="font-headline text-title-lg font-bold tabular-nums">{d.date}</span>
                <span className={`font-label text-label-sm tabular-nums ${d.today ? "text-on-primary/80" : "text-on-surface-variant"}`}>
                  {d.count === 0 ? "Off" : `${d.count} slots`}
                </span>
              </div>
            ))}
          </div>
          <div className="p-4 rounded-md bg-surface border border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-col gap-0.5">
              <p className="font-title text-title-md text-on-surface">Next available slot</p>
              <p className="font-body text-body-md text-on-surface-variant tabular-nums">Today, 04:30 PM · Video Consultation · ৳800</p>
            </div>
            <Link href="/doctors/dr-farhana-rahman#booking" className="self-start px-3.5 py-2 rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-md hover:bg-surface-container-low">
              Manage Slots
            </Link>
          </div>
        </section>

        <aside className="xl:col-span-5 flex flex-col gap-6">
          <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-4">
            <h2 className="font-headline text-title-lg text-on-surface">Prescription Drafts</h2>
            {[
              { patient: "Tanvir Hasan", status: "Ready to sign", med: "Napa Extend, Fexo" },
              { patient: "Sadia Islam", status: "Draft", med: "Sergel 20mg" },
            ].map((d) => (
              <div key={d.patient} className="p-3 rounded-[8px] bg-surface border border-outline-variant flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-title text-title-md text-on-surface">{d.patient}</p>
                  <p className="font-body text-body-sm text-on-surface-variant truncate">{d.med}</p>
                </div>
                <Badge variant={d.status === "Draft" ? "neutral" : "primary"}>{d.status}</Badge>
              </div>
            ))}
            <Link href="/consult/c-1001/completed" className="font-label text-label-md text-primary hover:underline">
              View digital prescription format →
            </Link>
          </section>

          <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-3">
            <h2 className="font-headline text-title-lg text-on-surface">Recent Patient Activity</h2>
            <div className="flex flex-col gap-2 font-body text-body-sm text-on-surface-variant">
              <p className="p-2.5 rounded-[8px] bg-surface border border-outline-variant">
                Signed digital Rx for <span className="font-medium text-on-surface">Tanvir Ahmed</span> · 12 mins ago
              </p>
              <p className="p-2.5 rounded-[8px] bg-surface border border-outline-variant">
                Completed 14m video consult with <span className="font-medium text-on-surface">Sadia Islam</span> · 1 hr ago
              </p>
            </div>
          </section>

          <section className="bg-primary-container border border-outline-variant rounded-lg p-5 flex flex-col gap-2">
            <h2 className="font-title text-title-md text-on-surface">Clinical reminder</h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Always confirm the patient&apos;s name and age at the start of a video consultation, and record
              the consultation summary before issuing a digital prescription.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}
