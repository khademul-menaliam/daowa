import Link from "next/link";
import { medicineService } from "@/services/medicineService";
import { doctorService } from "@/services/doctorService";
import { categories, articles } from "@/mocks/data";
import { MedicineCard } from "@/components/domain/MedicineCard";
import { Badge, SectionHeading } from "@/components/ui/primitives";

const quickServices = [
  {
    href: "/medicines",
    icon: "medication",
    title: "Buy Medicines",
    desc: "Authentic Rx and OTC medicines delivered across Dhaka & Chattogram.",
  },
  {
    href: "/doctors",
    icon: "videocam",
    title: "Consult a Doctor",
    desc: "Live HD video consultations with BMDC-verified specialists.",
  },
  {
    href: "/#pharmacies",
    icon: "local_pharmacy",
    title: "Find a Pharmacy",
    desc: "Check live stock at licensed neighborhood partner pharmacies.",
  },
];

const portals = [
  {
    href: "/patient/login",
    register: "/patient/register",
    loginLabel: "Patient Login",
    registerLabel: "Create Patient Account",
    tag: "Patient Access",
    shortTag: "Patient",
    icon: "favorite",
    title: "Patient Portal",
    desc: "Manage your healthcare journey. Order medicines, book doctor appointments, access prescriptions and track your medical records.",
    accent: true,
  },
  {
    href: "/doctor/login",
    register: "/doctor/register",
    loginLabel: "Doctor Login",
    registerLabel: "Join as Doctor",
    tag: "Doctor Access",
    shortTag: "Doctor",
    icon: "stethoscope",
    title: "Doctor Portal",
    desc: "Manage appointments, conduct secure video consultations and issue digital prescriptions.",
    accent: true,
  },
  {
    href: "/pharmacy/login",
    register: "/pharmacy/register",
    loginLabel: "Pharmacy Login",
    registerLabel: "Register Pharmacy",
    tag: "Business Access",
    shortTag: "Business",
    icon: "storefront",
    title: "Pharmacy Portal",
    desc: "Manage pharmacy branches, inventory, POS billing, staff and sales reports.",
    accent: false,
  },
  {
    href: "/admin/login",
    register: "",
    loginLabel: "Admin Login",
    registerLabel: "",
    tag: "Restricted",
    shortTag: "Restricted",
    icon: "verified_user",
    title: "Admin Portal",
    desc: "Manage the entire DAOWA ecosystem, users, doctors, pharmacies, and analytics.",
    accent: false,
  },
];

export default async function HomePage() {
  const [featured, pharmacies, doctors] = await Promise.all([
    medicineService.list(),
    medicineService.listPharmacies(),
    doctorService.list({ availableToday: true }),
  ]);

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary-container border-b border-outline-variant">
        <svg
          className="absolute right-0 top-0 h-full w-1/2 pointer-events-none opacity-40 hidden md:block"
          viewBox="0 0 600 500"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="480" cy="110" r="210" fill="#FFFFFF" fillOpacity="0.65" />
          <circle cx="320" cy="420" r="140" fill="#20A68A" fillOpacity="0.12" />
        </svg>

        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8 py-8 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-6">
            <span className="self-start inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest text-on-primary-container border border-outline-variant font-label text-label-md">
              <span className="w-2 h-2 rounded-full bg-secondary" aria-hidden="true" />
              Healthcare, Within Reach. · Bangladesh
            </span>
            <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-on-surface text-balance">
              Your Health. Our Priority.
            </h1>
            <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Order medicines, connect with trusted doctors and access
              healthcare services — all in one place.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-4 pt-1 sm:pt-2">
              <Link
                href="/medicines"
                className="inline-flex items-center justify-center px-6 py-3 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:opacity-95 transition-colors duration-100"
              >
                Shop Medicines
              </Link>
              <Link
                href="/doctors"
                className="inline-flex items-center justify-center px-6 py-3 rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-lg hover:bg-surface-container-low transition-colors duration-100"
              >
                Consult a Doctor
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 font-body text-body-sm text-on-surface-variant">
              <span className="inline-flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
                  verified
                </span>
                DGDA-approved medicines
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
                  stethoscope
                </span>
                BMDC-verified doctors
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
                  local_shipping
                </span>
                Same-day Dhaka delivery
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-lg overflow-hidden border border-outline-variant bg-surface-container-lowest shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero_doctor.svg"
                alt="DAOWA physician ready for patient care"
                className="w-full h-48 sm:h-72 lg:h-[360px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10 sm:py-12 flex flex-col gap-14 sm:gap-16">
        {/* Quick Services */}
        <section id="consult" className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 items-stretch">
          {quickServices.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-6 shadow-sm hover:border-primary transition-colors duration-100 flex items-start gap-4"
            >
              <span className="w-12 h-12 rounded-md bg-primary-container text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  {s.icon}
                </span>
              </span>
              <span className="flex flex-col gap-1">
                <span className="font-title text-title-lg text-on-surface">{s.title}</span>
                <span className="font-body text-body-md text-on-surface-variant">{s.desc}</span>
              </span>
            </Link>
          ))}
        </section>

        {/* Four Portal Access Cards */}
        <section id="portals" className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="Choose Your Portal"
            title="One Platform. Every Healthcare Need."
            subtitle="Access your personalized DAOWA workspace based on your role."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch">
            {portals.map((p) => (
              <article
                key={p.title}
                className={`h-full bg-surface-container-lowest border rounded-lg p-5 sm:p-6 shadow-sm hover:border-primary transition-colors duration-100 flex flex-col justify-between gap-5 ${
                  p.accent ? "border-primary/40" : "border-outline-variant"
                }`}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-11 h-11 rounded-md flex items-center justify-center shrink-0 ${
                        p.accent
                          ? "bg-primary-container text-primary"
                          : p.icon === "verified_user"
                            ? "bg-surface-container-low text-on-surface"
                            : "bg-surface-container-low text-primary"
                      }`}
                    >
                      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                        {p.icon}
                      </span>
                    </span>
                    <Badge
                      variant={
                        p.tag === "Restricted"
                          ? "warning"
                          : p.tag === "Business Access"
                            ? "neutral"
                            : "primary"
                      }
                    >
                      {p.tag}
                    </Badge>
                  </div>
                  <h3 className="font-title text-title-lg text-on-surface">{p.title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {p.desc}
                  </p>
                </div>
                <div className="flex flex-col gap-2 pt-3 border-t border-outline-variant">
                  <Link
                    href={p.href}
                    className={`w-full inline-flex items-center justify-center py-2.5 px-4 rounded-[8px] font-label text-label-lg transition-colors duration-100 hover:opacity-95 ${
                      p.tag === "Restricted"
                        ? "bg-on-surface text-surface-container-lowest"
                        : "bg-primary text-on-primary"
                    }`}
                  >
                    {p.loginLabel}
                  </Link>
                  {p.register && (
                    <Link
                      href={p.register}
                      className="w-full inline-flex items-center justify-center py-2 px-4 rounded-[8px] bg-surface-container-low text-primary font-label text-label-md hover:bg-primary-container transition-colors duration-100"
                    >
                      {p.registerLabel}
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Popular Categories */}
        <section className="flex flex-col gap-5">
          <SectionHeading
            title="Popular Categories"
            subtitle="Shop by therapeutic area from verified Bangladeshi manufacturers."
            action={
              <Link href="/medicines" className="font-label text-label-md text-primary hover:underline shrink-0">
                View all medicines →
              </Link>
            }
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {categories.map((c) => (
              <Link
                key={c.name}
                href={`/medicines?category=${encodeURIComponent(c.name)}`}
                className="flex items-center gap-3 px-4 py-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant hover:border-primary transition-colors duration-100"
              >
                <span className="w-10 h-10 rounded-[8px] bg-primary-container text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    {c.icon}
                  </span>
                </span>
                <span className="flex flex-col">
                  <span className="font-label text-label-lg text-on-surface">{c.name}</span>
                  <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                    {c.count} products
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Medicines */}
        <section className="flex flex-col gap-5">
          <SectionHeading
            title="Featured Medicines"
            subtitle="DGDA-approved essentials with transparent pricing in BDT."
            action={
              <Link href="/medicines" className="font-label text-label-md text-primary hover:underline shrink-0">
                See all →
              </Link>
            }
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 items-stretch">
            {featured.slice(0, 4).map((m) => (
              <MedicineCard key={m.id} medicine={m} />
            ))}
          </div>
        </section>

        {/* Telehealth promo */}
        <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <Badge variant="mint" icon="videocam">
              Online Consultation
            </Badge>
            <h2 className="font-headline text-headline-md sm:text-headline-lg text-on-surface">
              Talk to a doctor in minutes — from home.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-2xl">
              Book a live HD video consultation with BMDC-verified specialists.
              Get a digital prescription on your DAOWA account and order your
              medicines in the same visit.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {[
                { icon: "event_available", title: "Pick a slot", desc: "Same-day appointments" },
                { icon: "video_call", title: "Join securely", desc: "Private video room" },
                { icon: "prescription", title: "Get e-prescription", desc: "Sent to your account" },
              ].map((step) => (
                <div key={step.title} className="flex items-start gap-2.5 p-3 rounded-[8px] bg-surface border border-outline-variant">
                  <span className="material-symbols-outlined text-primary text-title-lg" aria-hidden="true">
                    {step.icon}
                  </span>
                  <span className="flex flex-col">
                    <span className="font-label text-label-lg text-on-surface">{step.title}</span>
                    <span className="font-body text-body-sm text-on-surface-variant">{step.desc}</span>
                  </span>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <Link
                href="/doctors"
                className="inline-flex items-center justify-center px-5 py-3 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
              >
                Find a Doctor
              </Link>
              <Link
                href="/consult/c-1001/waiting-room"
                className="inline-flex items-center justify-center px-5 py-3 rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-lg hover:bg-surface-container-low"
              >
                Open Demo Waiting Room
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-3">
            {doctors.slice(0, 2).map((d) => (
              <Link
                key={d.id}
                href={`/doctors/${d.id}`}
                className="flex items-center gap-3 p-4 rounded-lg bg-surface border border-outline-variant hover:border-primary transition-colors duration-100"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={d.photo}
                  alt={d.name}
                  className="w-14 h-14 rounded-full object-cover object-top border border-outline-variant bg-primary-container"
                />
                <span className="min-w-0 flex-1">
                  <span className="block font-title text-title-md text-on-surface truncate">{d.name}</span>
                  <span className="block font-body text-body-sm text-on-surface-variant">
                    {d.specialty} · {d.hospital}
                  </span>
                  <span className="mt-1 inline-flex items-center gap-2 font-label text-label-md text-primary tabular-nums">
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">star</span>
                    {d.rating} · ৳{d.fee}
                  </span>
                </span>
                <span className="material-symbols-outlined text-on-surface-variant" aria-hidden="true">
                  chevron_right
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Partner Pharmacies */}
        <section id="pharmacies" className="flex flex-col gap-5">
          <SectionHeading
            eyebrow="Partner Pharmacies"
            title="Licensed pharmacies near you"
            subtitle="DGDA-licensed partners with live stock. Reserve online and pick up or get home delivery."
            action={
              <Link href="/medicines" className="font-label text-label-md text-primary hover:underline shrink-0">
                Check medicine availability →
              </Link>
            }
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {pharmacies.map((p) => (
              <article
                key={p.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="w-11 h-11 rounded-[8px] bg-primary-container text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      local_pharmacy
                    </span>
                  </span>
                  <Badge variant={p.openNow ? "primary" : "neutral"}>
                    {p.openNow ? "Open now" : "Closed"}
                  </Badge>
                </div>
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-title text-title-md text-on-surface">{p.name}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">{p.address}</p>
                </div>
                <div className="flex items-center gap-3 font-body text-body-sm text-on-surface-variant tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <span
                      className="material-symbols-outlined text-warning text-body-md"
                      style={{ fontVariationSettings: '"FILL" 1' }}
                      aria-hidden="true"
                    >
                      star
                    </span>
                    {p.rating}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      near_me
                    </span>
                    {p.distanceKm} km
                  </span>
                </div>
                <p className="mt-auto pt-3 border-t border-outline-variant font-body text-body-sm text-on-surface-variant">
                  {p.license}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Health Articles */}
        <section id="articles" className="flex flex-col gap-5">
          <SectionHeading
            eyebrow="Health Articles"
            title="Health knowledge for every family"
            subtitle="Practical, doctor-reviewed guidance written for readers in Bangladesh."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {articles.map((a) => (
              <article
                key={a.title}
                className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col"
              >
                <div className="h-32 bg-primary-container relative flex items-end p-4">
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 140" fill="none" aria-hidden="true">
                    <circle cx="330" cy="30" r="70" fill="#FFFFFF" fillOpacity="0.5" />
                    <circle cx="70" cy="130" r="60" fill="#20A68A" fillOpacity="0.15" />
                    <path d="M200 50v50M175 75h50" stroke="#126B65" strokeWidth="6" strokeLinecap="round" />
                  </svg>
                  <Badge variant="primary">{a.category}</Badge>
                </div>
                <div className="p-5 flex flex-col gap-2 flex-1">
                  <h3 className="font-title text-title-lg text-on-surface">{a.title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant">{a.excerpt}</p>
                  <div className="mt-auto pt-3 flex items-center gap-2 font-body text-body-sm text-on-surface-variant">
                    <span>{a.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{a.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CTA band */}
        <section className="bg-primary-container border border-outline-variant rounded-lg p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-label-lg text-primary">For Pharmacies & Clinics</span>
            <h2 className="font-headline text-headline-md sm:text-headline-lg text-on-surface">
              Run your pharmacy on DAOWA.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Manage branches, inventory, POS billing and online orders from one
              workspace. Built for Bangladesh with DGDA-compliant records.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            <Link
              href="/pharmacy/register"
              className="inline-flex items-center justify-center px-5 py-3 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
            >
              Register Your Pharmacy
            </Link>
            <Link
              href="/pos"
              className="inline-flex items-center justify-center px-5 py-3 rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-lg hover:bg-surface-container-low"
            >
              View POS Demo
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
