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
    icon: "verified_user",
    title: "Admin Portal",
    desc: "Manage the entire DAOWA ecosystem, users, doctors, pharmacies, and analytics.",
    accent: false,
  },
];

const howItWorks = [
  {
    step: "Step 1",
    icon: "search",
    title: "Search or Consult Online",
    desc: "Find your medicines, upload a prescription, or book a video call with a specialist.",
  },
  {
    step: "Step 2",
    icon: "verified",
    title: "Pharmacist Verification",
    desc: "Licensed DAOWA pharmacists verify Rx items and check batch & cold-chain safety.",
  },
  {
    step: "Step 3",
    icon: "local_shipping",
    title: "Express Delivery or Pickup",
    desc: "Get 35–45 min delivery in Dhaka Metro or pick up from your nearest partner branch.",
  },
];

const trustFeatures = [
  {
    icon: "verified_user",
    title: "DGDA Licensed",
    desc: "Every partner pharmacy is government-licensed and audited.",
  },
  {
    icon: "stethoscope",
    title: "BMDC Doctors",
    desc: "Consultations exclusively with registered Bangladeshi physicians.",
  },
  {
    icon: "ac_unit",
    title: "Cold-Chain Care",
    desc: "Insulated transport for insulin, biologics, and temperature-sensitive Rx.",
  },
  {
    icon: "support_agent",
    title: "24/7 Careline",
    desc: "Pharmacist and support assistance around the clock.",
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
      {/* 1. Hero Section */}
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

        <div className="relative max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-3.5 sm:gap-4">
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
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
              <Link
                href="/medicines"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:opacity-95 transition-colors duration-100"
              >
                Shop Medicines
              </Link>
              <Link
                href="/doctors"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-lg hover:bg-surface-container-low transition-colors duration-100"
              >
                Consult a Doctor
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 font-body text-body-sm text-on-surface-variant">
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
                src="/images/hero_doctor.jpg"
                alt="DAOWA physician ready for patient care"
                className="w-full h-48 sm:h-64 lg:h-[300px] object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex flex-col gap-10 sm:gap-12">
        {/* 2. Quick Services */}
        <section id="consult" className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 items-stretch">
          {quickServices.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg p-5 shadow-sm hover:border-primary transition-colors duration-100 flex items-start gap-3.5"
            >
              <span className="w-11 h-11 rounded-md bg-primary-container text-primary flex items-center justify-center shrink-0">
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

        {/* 3. Four Portal Access Cards */}
        <section id="portals" className="flex flex-col gap-5">
          <SectionHeading
            eyebrow="Choose Your Portal"
            title="One Platform. Every Healthcare Need."
            subtitle="Access your personalized DAOWA workspace based on your role."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {portals.map((p) => (
              <article
                key={p.title}
                className={`h-full bg-surface-container-lowest border rounded-lg p-5 shadow-sm hover:border-primary transition-colors duration-100 flex flex-col justify-between gap-4 ${
                  p.accent ? "border-primary/40" : "border-outline-variant"
                }`}
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-10 h-10 rounded-md flex items-center justify-center shrink-0 ${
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
                    className={`w-full inline-flex items-center justify-center py-2 px-4 rounded-[8px] font-label text-label-lg transition-colors duration-100 hover:opacity-95 ${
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

        {/* 4. Search Medicines & Health Essentials + Popular Categories (Stitch #5) */}
        <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-6 shadow-sm flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="font-headline text-headline-sm text-on-surface">
                Search Medicines &amp; Health Essentials
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Search by brand name, generic molecule, or therapeutic category.
              </p>
            </div>
            <Link href="/medicines" className="font-label text-label-md text-primary hover:underline shrink-0">
              View all medicines →
            </Link>
          </div>

          <form action="/medicines" method="get" className="flex flex-col sm:flex-row gap-2.5">
            <label className="relative flex-1 flex items-center">
              <span
                className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-title-lg pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                name="q"
                placeholder="Search medicines, brands or generic names (e.g. Napa Extend, Sergel, Monas)..."
                className="w-full pl-11 pr-4 py-2.5 rounded-[8px] bg-surface border border-outline-variant font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:opacity-95 shrink-0"
            >
              Search
            </button>
          </form>

          <div className="flex flex-col gap-2.5 pt-1">
            <span className="font-label text-label-md text-on-surface-variant">Popular Categories</span>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {categories.map((c) => (
                <Link
                  key={c.name}
                  href={`/medicines?category=${encodeURIComponent(c.name)}`}
                  className="flex flex-col items-start gap-2 p-3 rounded-[8px] bg-surface border border-outline-variant hover:border-primary hover:bg-primary-container/30 transition-colors duration-100"
                >
                  <span className="w-8 h-8 rounded-[6px] bg-primary-container text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {c.icon}
                    </span>
                  </span>
                  <span className="font-label text-label-md text-on-surface leading-tight">{c.name}</span>
                </Link>
              ))}
              <Link
                href="/medicines"
                className="flex flex-col items-start gap-2 p-3 rounded-[8px] bg-surface border border-outline-variant hover:border-primary hover:bg-primary-container/30 transition-colors duration-100"
              >
                <span className="w-8 h-8 rounded-[6px] bg-primary-container text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    medical_services
                  </span>
                </span>
                <span className="font-label text-label-md text-on-surface leading-tight">First Aid &amp; Care</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 5. Featured Medicines */}
        <section className="flex flex-col gap-4">
          <SectionHeading
            title="Featured Medicines"
            subtitle="Verified stock from licensed Bangladeshi pharmaceutical manufacturers."
            action={
              <Link href="/medicines" className="font-label text-label-md text-primary hover:underline shrink-0">
                View All Medicines →
              </Link>
            }
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-stretch">
            {featured.slice(0, 4).map((m) => (
              <MedicineCard key={m.id} medicine={m} />
            ))}
          </div>
        </section>

        {/* 6. Find a Doctor (Stitch #7 — 3-column doctor cards) */}
        <section className="flex flex-col gap-4">
          <SectionHeading
            title="Find a Doctor"
            subtitle="Book instant video consultations or clinic appointments with BMDC-certified physicians."
            action={
              <Link href="/doctors" className="font-label text-label-md text-primary hover:underline shrink-0">
                All Specialists Available Now →
              </Link>
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {doctors.slice(0, 3).map((d) => (
              <article
                key={d.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 shadow-sm flex flex-col justify-between gap-4 hover:border-primary transition-colors duration-100"
              >
                <div className="flex items-start gap-3.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={d.photo}
                    alt={d.name}
                    className="w-14 h-14 rounded-md object-cover object-top border border-outline-variant shrink-0 bg-primary-container"
                  />
                  <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                    <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-primary">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary" aria-hidden="true" />
                      {d.availableToday ? "Available Now" : "Today, 4:30 PM"}
                    </span>
                    <h3 className="font-title text-title-md text-on-surface truncate">{d.name}</h3>
                    <p className="font-body text-body-sm text-primary font-medium">
                      {d.specialty} · {d.degrees}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {d.experienceYears} years experience · BMDC: {d.bmdc}
                    </p>
                  </div>
                </div>
                <div className="pt-3 border-t border-outline-variant flex items-center justify-between gap-3">
                  <div>
                    <span className="block font-body text-body-sm text-on-surface-variant">Consultation Fee</span>
                    <span className="font-headline text-title-lg font-bold text-on-surface tabular-nums">
                      ৳ {d.fee}
                    </span>
                  </div>
                  <Link
                    href={`/doctors/${d.id}`}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-[8px] bg-primary text-on-primary font-label text-label-md hover:opacity-95"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      videocam
                    </span>
                    Book Video Call
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 7. How DAOWA Works (Stitch #8) */}
        <section className="flex flex-col gap-4">
          <SectionHeading
            title="How DAOWA Works"
            subtitle="Simple, pharmacist-verified care from consultation to doorstep delivery."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {howItWorks.map((item) => (
              <div
                key={item.step}
                className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-2.5"
              >
                <div className="flex items-center justify-between">
                  <Badge variant="primary">{item.step}</Badge>
                  <span className="w-9 h-9 rounded-md bg-primary-container text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {item.icon}
                    </span>
                  </span>
                </div>
                <h3 className="font-title text-title-md text-on-surface">{item.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 8. Featured Pharmacy Partners (Stitch #9) */}
        <section id="pharmacies" className="flex flex-col gap-4">
          <SectionHeading
            title="Featured Pharmacy Partners"
            subtitle="DGDA-licensed neighborhood pharmacies connected to DAOWA POS."
            action={
              <Link href="/medicines" className="font-label text-label-md text-primary hover:underline shrink-0">
                Check medicine availability →
              </Link>
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {pharmacies.slice(0, 3).map((p) => (
              <article
                key={p.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-title text-title-md text-on-surface">{p.name}</h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {p.openNow ? "Open 24 Hours · 35 min avg delivery" : "Closed · Opens 08:00 AM"}
                    </p>
                  </div>
                  <span className="w-10 h-10 rounded-[8px] bg-primary-container text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      local_pharmacy
                    </span>
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">{p.address}</p>
                <div className="mt-auto pt-3 border-t border-outline-variant flex items-center justify-between font-body text-body-sm text-on-surface-variant tabular-nums">
                  <span>{p.license}</span>
                  <span className="inline-flex items-center gap-1 font-medium text-on-surface">
                    <span
                      className="material-symbols-outlined text-warning text-body-md"
                      style={{ fontVariationSettings: '"FILL" 1' }}
                      aria-hidden="true"
                    >
                      star
                    </span>
                    {p.rating}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 9. Health Articles */}
        <section id="articles" className="flex flex-col gap-4">
          <SectionHeading
            title="Health Articles"
            subtitle="Evidence-based guidance reviewed by DAOWA clinicians."
            action={
              <Link href="/doctors" className="font-label text-label-md text-primary hover:underline shrink-0">
                Read All Articles →
              </Link>
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {articles.map((a) => (
              <article
                key={a.title}
                className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col"
              >
                <div className="h-28 bg-primary-container relative flex items-end p-4">
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 140" fill="none" aria-hidden="true">
                    <circle cx="330" cy="30" r="70" fill="#FFFFFF" fillOpacity="0.5" />
                    <circle cx="70" cy="130" r="60" fill="#20A68A" fillOpacity="0.15" />
                    <path d="M200 50v50M175 75h50" stroke="#126B65" strokeWidth="6" strokeLinecap="round" />
                  </svg>
                  <Badge variant="primary">{a.category}</Badge>
                </div>
                <div className="p-4 flex flex-col gap-1.5 flex-1">
                  <h3 className="font-title text-title-md text-on-surface">{a.title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant">{a.excerpt}</p>
                  <div className="mt-auto pt-2.5 flex items-center gap-2 font-body text-body-sm text-on-surface-variant">
                    <span>{a.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{a.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 10. Trust & Compliance Strip (Stitch #11 — single mint container) */}
        <section className="bg-primary-container/60 border border-outline-variant rounded-lg p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {trustFeatures.map((t) => (
            <div key={t.title} className="flex flex-col gap-1.5">
              <span className="material-symbols-outlined text-primary text-title-lg" aria-hidden="true">
                {t.icon}
              </span>
              <h3 className="font-title text-title-md text-on-surface">{t.title}</h3>
              <p className="font-body text-body-sm text-on-surface-variant">{t.desc}</p>
            </div>
          ))}
        </section>

        {/* 11. DAOWA Mobile App & Newsletter (Stitch #12) */}
        <section className="bg-primary-container border border-outline-variant rounded-lg p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 flex flex-col gap-2.5">
            <span className="font-label text-label-md text-primary">DAOWA Mobile App</span>
            <h2 className="font-headline text-headline-md sm:text-headline-lg text-on-surface">
              Carry Your Health Records Everywhere
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-2xl">
              Refill prescriptions in two taps, join HD video consultations, and track live pharmacy riders on iOS and Android.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link
                href="/patient/login"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] bg-on-surface text-surface-container-lowest font-label text-label-md hover:opacity-95"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  phone_iphone
                </span>
                App Store
              </Link>
              <Link
                href="/patient/login"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] bg-surface-container-lowest text-on-surface border border-outline-variant font-label text-label-md hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  android
                </span>
                Google Play
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-3">
            <h3 className="font-title text-title-md text-on-surface">Newsletter</h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              Weekly medicine updates and clinician-reviewed health tips from DAOWA.
            </p>
            <form action="/medicines" method="get" className="flex gap-2">
              <input
                type="email"
                placeholder="you@example.com"
                className="flex-1 min-w-0 px-3 py-2 rounded-[8px] bg-surface border border-outline-variant font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-[8px] bg-primary text-on-primary font-label text-label-md hover:opacity-95 shrink-0"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </div>
    </>
  );
}
