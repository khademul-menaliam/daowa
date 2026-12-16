"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { Avatar } from "@/components/ui/primitives";

type Role = "customer" | "doctor" | "pharmacy" | "admin";

const roleConfig: Record<
  Role,
  {
    label: string;
    name: string;
    initialsSrc?: string;
    nav: { label: string; href: string; icon: string }[];
    mobileNav: { label: string; href: string; icon: string }[];
  }
> = {
  customer: {
    label: "Patient Dashboard",
    name: "Tanvir Hasan",
    nav: [
      { label: "Overview", href: "/dashboard/customer", icon: "dashboard" },
      { label: "Medicines", href: "/medicines", icon: "medication" },
      { label: "Find Doctors", href: "/doctors", icon: "stethoscope" },
      { label: "Consultation", href: "/consult/c-1001/waiting-room", icon: "videocam" },
      { label: "Storefront", href: "/", icon: "storefront" },
    ],
    mobileNav: [
      { label: "Home", href: "/", icon: "home" },
      { label: "Medicines", href: "/medicines", icon: "medication" },
      { label: "Doctors", href: "/doctors", icon: "stethoscope" },
      { label: "Account", href: "/dashboard/customer", icon: "person" },
    ],
  },
  doctor: {
    label: "Doctor Dashboard",
    name: "Dr. Farhana Rahman",
    initialsSrc: "/images/doctor_farhana.jpg",
    nav: [
      { label: "Overview", href: "/dashboard/doctor", icon: "dashboard" },
      { label: "Consultation Room", href: "/consult/c-1001", icon: "videocam" },
      { label: "Find Doctors", href: "/doctors", icon: "stethoscope" },
      { label: "Storefront", href: "/", icon: "storefront" },
    ],
    mobileNav: [
      { label: "Home", href: "/", icon: "home" },
      { label: "Queue", href: "/dashboard/doctor", icon: "pending_actions" },
      { label: "Consult", href: "/consult/c-1001", icon: "videocam" },
      { label: "Account", href: "/dashboard/doctor", icon: "person" },
    ],
  },
  pharmacy: {
    label: "Pharmacy Manager",
    name: "Rahim Uddin",
    nav: [
      { label: "Overview", href: "/dashboard/pharmacy", icon: "dashboard" },
      { label: "POS Terminal", href: "/pos", icon: "point_of_sale" },
      { label: "Medicines", href: "/medicines", icon: "medication" },
      { label: "Storefront", href: "/", icon: "storefront" },
    ],
    mobileNav: [
      { label: "Home", href: "/", icon: "home" },
      { label: "POS", href: "/pos", icon: "point_of_sale" },
      { label: "Overview", href: "/dashboard/pharmacy", icon: "dashboard" },
      { label: "Account", href: "/dashboard/pharmacy", icon: "person" },
    ],
  },
  admin: {
    label: "Super Admin Console",
    name: "DAOWA Admin",
    nav: [
      { label: "Overview", href: "/dashboard/admin", icon: "dashboard" },
      { label: "Pharmacy Portal", href: "/pharmacy/login", icon: "storefront" },
      { label: "POS Terminal", href: "/pos", icon: "point_of_sale" },
      { label: "Storefront", href: "/", icon: "storefront" },
    ],
    mobileNav: [
      { label: "Home", href: "/", icon: "home" },
      { label: "Businesses", href: "/dashboard/admin", icon: "apartment" },
      { label: "POS", href: "/pos", icon: "point_of_sale" },
      { label: "Account", href: "/dashboard/admin", icon: "person" },
    ],
  },
};

function getRole(pathname: string): Role {
  if (pathname.startsWith("/dashboard/doctor")) return "doctor";
  if (pathname.startsWith("/dashboard/pharmacy")) return "pharmacy";
  if (pathname.startsWith("/dashboard/admin")) return "admin";
  return "customer";
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const role = getRole(pathname);
  const c = roleConfig[role];
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface">
      {/* Sidebar (desktop) */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 bg-surface-container-lowest border-r border-outline-variant flex-col z-40">
        <div className="h-16 px-6 flex items-center border-b border-outline-variant">
          <Logo />
        </div>
        <div className="px-6 py-4">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-md">
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              {role === "doctor" ? "stethoscope" : role === "pharmacy" ? "storefront" : role === "admin" ? "verified_user" : "favorite"}
            </span>
            {c.label}
          </span>
        </div>
        <nav aria-label="Dashboard navigation" className="flex-1 px-3 flex flex-col gap-1">
          {c.nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-[8px] font-label text-label-lg transition-colors duration-100 ${
                  active
                    ? "bg-primary-container text-on-primary-container"
                    : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t border-outline-variant">
          <div className="flex items-center gap-3 p-2 rounded-[8px] bg-surface">
            <Avatar name={c.name} src={c.initialsSrc} size={36} />
            <div className="min-w-0 flex-1">
              <p className="font-label text-label-md text-on-surface truncate">{c.name}</p>
              <p className="font-body text-body-sm text-on-surface-variant truncate">{c.label}</p>
            </div>
            <Link href="/" aria-label="Sign out" className="text-on-surface-variant hover:text-primary">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">logout</span>
            </Link>
          </div>
        </div>
      </aside>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <button type="button" aria-label="Close menu" onClick={() => setDrawerOpen(false)} className="absolute inset-0 bg-on-surface/40" />
          <aside className="relative w-72 max-w-[85vw] h-full bg-surface-container-lowest border-r border-outline-variant flex flex-col">
            <div className="h-16 px-5 flex items-center justify-between border-b border-outline-variant">
              <Logo />
              <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Close menu" className="w-9 h-9 flex items-center justify-center rounded-[8px] hover:bg-surface-container-low">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">close</span>
              </button>
            </div>
            <nav className="flex-1 p-3 flex flex-col gap-1">
              {c.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-[8px] font-label text-label-lg ${
                    pathname === item.href
                      ? "bg-primary-container text-on-primary-container"
                      : "text-on-surface-variant hover:bg-surface-container-low"
                  }`}
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="p-4 border-t border-outline-variant flex items-center gap-3">
              <Avatar name={c.name} src={c.initialsSrc} size={36} />
              <div className="min-w-0 flex-1">
                <p className="font-label text-label-md text-on-surface truncate">{c.name}</p>
                <p className="font-body text-body-sm text-on-surface-variant truncate">{c.label}</p>
              </div>
              <Link href="/" aria-label="Sign out" className="text-on-surface-variant hover:text-primary">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">logout</span>
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Main column */}
      <div className="lg:pl-64 min-h-screen flex flex-col pb-16 lg:pb-0">
        {/* Topbar */}
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-8 bg-surface-container-lowest border-b border-outline-variant flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="lg:hidden w-9 h-9 rounded-[8px] border border-outline-variant flex items-center justify-center text-on-surface"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">menu</span>
            </button>
            <span className="font-title text-title-md text-on-surface truncate">{c.label}</span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/medicines"
              aria-label="Search"
              className="w-9 h-9 rounded-[8px] border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">search</span>
            </Link>
            <button
              type="button"
              aria-label="Notifications"
              className="relative w-9 h-9 rounded-[8px] border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">notifications</span>
              <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-error" aria-hidden="true" />
            </button>
            <div className="hidden sm:flex items-center gap-2 pl-2">
              <Avatar name={c.name} src={c.initialsSrc} size={32} />
              <span className="font-label text-label-md text-on-surface">{c.name}</span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      {/* Mobile bottom nav */}
      <nav
        aria-label="Dashboard mobile navigation"
        className="fixed bottom-0 inset-x-0 z-40 h-16 bg-surface-container-lowest border-t border-outline-variant flex lg:hidden"
      >
        {c.mobileNav.map((item) => {
          const active = item.href !== "/" && pathname === item.href;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex-1 flex flex-col items-center justify-center gap-0.5 font-label text-label-sm ${
                active ? "text-primary" : "text-on-surface-variant"
              }`}
            >
              <span className={`material-symbols-outlined text-title-lg px-4 py-0.5 rounded-full ${active ? "bg-primary-container" : ""}`} aria-hidden="true">
                {item.icon}
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
