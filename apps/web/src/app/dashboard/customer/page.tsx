import type { Metadata } from "next";
import Link from "next/link";
import { dashboardService } from "@/services/dashboardService";
import { medicines } from "@/mocks/data";
import { Badge, StatCard } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Patient Dashboard — DAOWA" };

const statusVariant = (status: string) => {
  if (status === "Delivered" || status === "Completed") return "mint" as const;
  if (status === "Out for delivery" || status === "Processing" || status === "Upcoming") return "primary" as const;
  return "neutral" as const;
};

export default async function CustomerDashboardPage() {
  const { orders, appointments } = await dashboardService.getCustomerOverview();
  const upcoming = appointments.find((a) => a.status === "Upcoming");
  const prescriptions = [
    { id: "RX-2026-00841", doctor: "Dr. Farhana Rahman", date: "16 Dec 2026", items: 2, status: "Active" },
    { id: "RX-2026-00712", doctor: "Dr. Tanvir Ahmed", date: "02 Dec 2026", items: 1, status: "Completed" },
    { id: "RX-2026-00603", doctor: "Dr. Nusrat Jahan", date: "18 Nov 2026", items: 2, status: "Completed" },
  ];

  return (
    <div className="max-w-[1280px] mx-auto flex flex-col gap-6">
      {/* Greeting */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-headline-md text-on-surface">
            Welcome back, Tanvir Ahmed
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Track your medicine deliveries, join upcoming video consultations, and manage your private medical records.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/medicines"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">upload_file</span>
            Upload Prescription
          </Link>
          <Link
            href="/doctors"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-lg hover:bg-surface-container-low"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">videocam</span>
            Book Doctor
          </Link>
        </div>
      </section>

      {/* Stats (4-in-a-row matching Stitch) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatCard label="Total Orders" value="18" icon="shopping_bag" sub="3 orders completed this month" />
        <StatCard label="Active Orders" value="2" icon="local_shipping" sub="1 out for delivery in Dhanmondi" />
        <StatCard label="Upcoming Appointments" value="1" icon="event_available" sub="Today, 4:30 PM · Dr. Farhana" />
        <StatCard label="Saved Prescriptions" value="6" icon="prescription" sub="Private · Pharmacist-verified" />
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left column */}
        <div className="xl:col-span-8 flex flex-col gap-6">
          {/* Upcoming appointment */}
          {upcoming && (
            <section className="bg-surface-container-lowest border border-primary/40 rounded-lg p-5 sm:p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-headline text-title-lg text-on-surface">Upcoming Consultation</h2>
                <Badge variant="mint" icon="videocam">Video Consultation</Badge>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/doctor_farhana.jpg"
                  alt={upcoming.doctorName}
                  className="w-16 h-16 rounded-full object-cover object-top border border-outline-variant bg-primary-container"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-title text-title-lg text-on-surface">{upcoming.doctorName}</h3>
                  <p className="font-body text-body-md text-primary">{upcoming.specialty}</p>
                  <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                    {upcoming.date} · {upcoming.time} · Fee ৳{upcoming.fee}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href="/consult/c-1001/waiting-room"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">video_call</span>
                    Join Waiting Room
                  </Link>
                  <Link
                    href="/consult/c-1001/device-test"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-lg hover:bg-surface-container-low"
                  >
                    Test Device
                  </Link>
                </div>
              </div>
            </section>
          )}

          {/* Orders */}
          <section id="orders" className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-title-lg text-on-surface">Recent Orders</h2>
              <Link href="/medicines" className="font-label text-label-md text-primary hover:underline">Order again →</Link>
            </div>
            <div className="flex flex-col gap-3">
              {orders.map((o) => (
                <div key={o.id} className="p-4 rounded-md bg-surface border border-outline-variant flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex-1 min-w-0 flex flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-title text-title-md text-on-surface tabular-nums">{o.id}</span>
                      <Badge variant={statusVariant(o.status)}>{o.status}</Badge>
                    </div>
                    <p className="font-body text-body-md text-on-surface">
                      {o.items.map((i) => `${i.name} × ${i.qty}`).join(", ")}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {o.date} · {o.pharmacy}
                    </p>
                  </div>
                  <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2">
                    <span className="font-headline text-title-lg font-bold text-on-surface tabular-nums">৳{o.total}</span>
                    <button type="button" className="font-label text-label-md text-primary hover:underline">
                      Track Order
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Prescriptions / Private Health Vault */}
          <section id="prescriptions" className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-title-lg text-on-surface">Private Health Vault</h2>
              <span className="font-body text-body-sm text-on-surface-variant tabular-nums">{prescriptions.length} records</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant font-label text-label-md text-on-surface-variant">
                    <th className="py-2.5 pr-4 font-semibold">Rx ID</th>
                    <th className="py-2.5 pr-4 font-semibold">Doctor</th>
                    <th className="py-2.5 pr-4 font-semibold">Date</th>
                    <th className="py-2.5 pr-4 font-semibold">Medicines</th>
                    <th className="py-2.5 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {prescriptions.map((p) => (
                    <tr key={p.id} className="border-b border-outline-variant last:border-0 font-body text-body-md text-on-surface">
                      <td className="py-3 pr-4 font-label text-label-md tabular-nums">{p.id}</td>
                      <td className="py-3 pr-4">{p.doctor}</td>
                      <td className="py-3 pr-4 tabular-nums text-on-surface-variant">{p.date}</td>
                      <td className="py-3 pr-4 tabular-nums">{p.items} items</td>
                      <td className="py-3">
                        <Badge variant={p.status === "Active" ? "primary" : "neutral"}>{p.status}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Right column */}
        <aside className="xl:col-span-4 flex flex-col gap-6">
          <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-3">
            <h2 className="font-title text-title-md text-on-surface">Profile &amp; Health Record</h2>
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-full bg-primary-container text-primary flex items-center justify-center font-headline font-bold">
                TH
              </span>
              <div className="min-w-0">
                <p className="font-title text-title-md text-on-surface">Tanvir Hasan</p>
                <p className="font-body text-body-sm text-on-surface-variant tabular-nums">+880 1711-000482</p>
              </div>
            </div>
            <div className="w-full">
              <div className="flex items-center justify-between font-label text-label-md">
                <span className="text-on-surface-variant">Profile completion</span>
                <span className="text-primary tabular-nums">80%</span>
              </div>
              <div className="mt-1.5 h-2 rounded-full bg-surface-container-high overflow-hidden">
                <div className="h-full w-[80%] rounded-full bg-primary" />
              </div>
            </div>
            <div className="flex flex-col gap-1.5 pt-2 border-t border-outline-variant font-body text-body-sm text-on-surface-variant">
              <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-body-lg text-primary" aria-hidden="true">bloodtype</span>Blood group: B+</span>
              <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-body-lg text-primary" aria-hidden="true">location_on</span>Dhanmondi, Dhaka 1209</span>
              <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-body-lg text-primary" aria-hidden="true">emergency</span>Emergency contact: Rumana Akter</span>
            </div>
            <button type="button" className="w-full py-2.5 rounded-[8px] bg-surface-container-low text-primary font-label text-label-lg hover:bg-primary-container">
              Edit Profile
            </button>
          </section>

          <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-title text-title-md text-on-surface">Refill Reminders</h2>
              <Badge variant="warning">2 due</Badge>
            </div>
            {medicines.slice(3, 5).map((m) => (
              <div key={m.id} className="flex items-center gap-3 p-3 rounded-[8px] bg-surface border border-outline-variant">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.image} alt={m.brandName} className="w-12 h-12 rounded-[8px] object-cover border border-outline-variant" />
                <div className="min-w-0 flex-1">
                  <p className="font-title text-title-md text-on-surface truncate">{m.brandName}</p>
                  <p className="font-body text-body-sm text-on-surface-variant">{m.genericName} · {m.strength}</p>
                </div>
                <Link href={`/medicines/${m.id}`} className="px-2.5 py-1.5 rounded-[8px] bg-primary text-on-primary font-label text-label-md">
                  Refill
                </Link>
              </div>
            ))}
          </section>

          <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-title text-title-md text-on-surface">Notifications</h2>
              <Badge variant="primary">2 new</Badge>
            </div>
            <div className="flex flex-col gap-2 font-body text-body-sm text-on-surface-variant">
              <p className="p-2.5 rounded-[8px] bg-surface border border-outline-variant">
                Your order <span className="font-medium text-on-surface">ORD-2026-4812</span> is out for delivery from Lazz Pharma.
              </p>
              <p className="p-2.5 rounded-[8px] bg-surface border border-outline-variant">
                Video consultation with <span className="font-medium text-on-surface">Dr. Farhana Rahman</span> starts tomorrow at 04:30 PM.
              </p>
            </div>
          </section>

          <section className="bg-primary-container border border-outline-variant rounded-lg p-5 flex flex-col gap-2">
            <h2 className="font-title text-title-md text-on-surface">Health tip of the day</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Take paracetamol with water after food and never exceed the daily limit. If fever lasts more than 5 days, consult a doctor.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}
