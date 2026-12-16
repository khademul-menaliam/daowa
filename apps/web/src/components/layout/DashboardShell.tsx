"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { Avatar } from "@/components/ui/primitives";

type Role = "customer" | "doctor" | "pharmacy" | "admin";

interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: string;
  lock?: boolean;
  group?: string;
}

const roleConfig: Record<
  Role,
  {
    label: string;
    name: string;
    sub: string;
    initialsSrc?: string;
    searchPlaceholder: string;
    routeTag: string;
    nav: NavItem[];
    mobileNav: { label: string; href: string; icon: string }[];
  }
> = {
  customer: {
    label: "Account Portal",
    name: "Tanvir Ahmed",
    sub: "ID: DW-10482",
    searchPlaceholder: "Search orders, prescriptions, or doctors...",
    routeTag: "/account",
    nav: [
      { label: "Overview", href: "/dashboard/customer", icon: "dashboard" },
      { label: "My Orders", href: "/dashboard/customer#orders", icon: "package_2", badge: "2" },
      { label: "My Appointments", href: "/dashboard/customer#appointments", icon: "calendar_month", badge: "1" },
      { label: "My Consultations", href: "/consult/c-1001/waiting-room", icon: "videocam" },
      { label: "My Prescriptions", href: "/dashboard/customer#prescriptions", icon: "prescriptions", lock: true },
      { label: "Medical Records", href: "/dashboard/customer#prescriptions", icon: "folder_shared", lock: true },
      { label: "Saved Addresses", href: "/dashboard/customer", icon: "location_on" },
      { label: "Wishlist", href: "/medicines", icon: "favorite" },
      { label: "Payment History", href: "/dashboard/customer", icon: "receipt_long" },
      { label: "Notifications", href: "/dashboard/customer", icon: "notifications", badge: "3" },
      { label: "Profile Settings", href: "/dashboard/customer", icon: "manage_accounts" },
      { label: "Security", href: "/dashboard/customer", icon: "verified_user" },
    ],
    mobileNav: [
      { label: "Home", href: "/", icon: "home" },
      { label: "Medicines", href: "/medicines", icon: "medication" },
      { label: "Doctors", href: "/doctors", icon: "stethoscope" },
      { label: "Account", href: "/dashboard/customer", icon: "person" },
    ],
  },
  doctor: {
    label: "Doctor Portal",
    name: "Dr. Farhana Rahman",
    sub: "Medicine & Diabetes",
    initialsSrc: "/images/hero_doctor.jpg",
    searchPlaceholder: "Search patients, appointment ID, or Rx...",
    routeTag: "/doctor/dashboard",
    nav: [
      { label: "Overview", href: "/dashboard/doctor", icon: "dashboard" },
      { label: "My Profile", href: "/doctors/dr-farhana-rahman", icon: "badge" },
      { label: "Appointment Requests", href: "/dashboard/doctor#queue", icon: "inbox", badge: "3" },
      { label: "Upcoming Appointments", href: "/dashboard/doctor#schedule", icon: "calendar_month", badge: "6" },
      { label: "Patient Management", href: "/dashboard/doctor", icon: "groups" },
      { label: "Video Consultation", href: "/consult/c-1001", icon: "videocam" },
      { label: "Prescriptions", href: "/consult/c-1001/completed", icon: "prescriptions" },
      { label: "Medical Notes", href: "/dashboard/doctor", icon: "clinical_notes" },
      { label: "Consultation History", href: "/dashboard/doctor", icon: "history" },
      { label: "Availability Schedule", href: "/dashboard/doctor#schedule", icon: "schedule" },
      { label: "Earnings", href: "/dashboard/doctor", icon: "payments" },
      { label: "Reviews", href: "/doctors/dr-farhana-rahman", icon: "star" },
      { label: "Notifications", href: "/dashboard/doctor", icon: "notifications", badge: "4" },
      { label: "Settings", href: "/dashboard/doctor", icon: "settings" },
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
    name: "Mahmudul Haque",
    sub: "Branch Manager",
    searchPlaceholder: "Search SKU, batch, supplier, or PO...",
    routeTag: "/pharmacy/dashboard",
    nav: [
      { label: "Overview", href: "/dashboard/pharmacy", icon: "dashboard" },
      { label: "Branches", href: "/dashboard/pharmacy#branches", icon: "storefront" },
      { label: "POS", href: "/pos", icon: "point_of_sale" },
      { label: "Orders", href: "/dashboard/pharmacy", icon: "package_2", badge: "14" },
      { label: "Inventory", href: "/dashboard/pharmacy#inventory", icon: "inventory_2" },
      { label: "Medicine Batches", href: "/dashboard/pharmacy#inventory", icon: "qr_code_2" },
      { label: "Expiry Management", href: "/dashboard/pharmacy#inventory-alerts", icon: "event_busy", badge: "11" },
      { label: "Purchases", href: "/dashboard/pharmacy", icon: "shopping_cart" },
      { label: "Suppliers", href: "/dashboard/pharmacy", icon: "local_shipping" },
      { label: "Employees", href: "/dashboard/pharmacy", icon: "badge" },
      { label: "Sales Reports", href: "/dashboard/pharmacy", icon: "bar_chart" },
      { label: "Profit Reports", href: "/dashboard/pharmacy", icon: "trending_up" },
      { label: "Customer Management", href: "/dashboard/pharmacy", icon: "groups" },
      { label: "Settings", href: "/dashboard/pharmacy", icon: "settings" },
    ],
    mobileNav: [
      { label: "Home", href: "/", icon: "home" },
      { label: "POS", href: "/pos", icon: "point_of_sale" },
      { label: "Overview", href: "/dashboard/pharmacy", icon: "dashboard" },
      { label: "Account", href: "/dashboard/pharmacy", icon: "person" },
    ],
  },
  admin: {
    label: "Super Admin",
    name: "Nafisa Rahman",
    sub: "Super Admin · /admin",
    searchPlaceholder: "Search pharmacies, doctors, orders, or audit logs...",
    routeTag: "/admin",
    nav: [
      { label: "Dashboard", href: "/dashboard/admin", icon: "dashboard", group: "OVERVIEW" },
      { label: "Customers", href: "/dashboard/customer", icon: "group", group: "PEOPLE" },
      { label: "Doctors", href: "/doctors", icon: "stethoscope", group: "PEOPLE" },
      { label: "Doctor Verification", href: "/dashboard/admin#applications", icon: "verified", badge: "6", group: "PEOPLE" },
      { label: "Staff", href: "/dashboard/admin", icon: "badge", group: "PEOPLE" },
      { label: "Pharmacies", href: "/dashboard/pharmacy", icon: "local_pharmacy", group: "BUSINESS" },
      { label: "Branches", href: "/dashboard/pharmacy#branches", icon: "storefront", group: "BUSINESS" },
      { label: "Partner Applications", href: "/dashboard/admin#applications", icon: "assignment_add", group: "BUSINESS" },
      { label: "Medicines", href: "/medicines", icon: "medication", group: "CATALOG" },
      { label: "Categories", href: "/medicines", icon: "category", group: "CATALOG" },
      { label: "Manufacturers", href: "/medicines", icon: "factory", group: "CATALOG" },
      { label: "Orders", href: "/dashboard/admin", icon: "package_2", group: "OPERATIONS" },
      { label: "Prescriptions", href: "/dashboard/admin", icon: "prescriptions", group: "OPERATIONS" },
      { label: "Appointments", href: "/dashboard/admin", icon: "calendar_month", group: "OPERATIONS" },
      { label: "Consultations", href: "/consult/c-1001", icon: "videocam", group: "OPERATIONS" },
      { label: "POS Management", href: "/pos", icon: "point_of_sale", group: "PHARMACY" },
      { label: "Inventory", href: "/dashboard/pharmacy#inventory", icon: "inventory_2", group: "PHARMACY" },
      { label: "Payments", href: "/dashboard/admin", icon: "payments", group: "FINANCE" },
      { label: "Reports", href: "/dashboard/admin", icon: "summarize", group: "FINANCE" },
      { label: "Roles & Permissions", href: "/dashboard/admin", icon: "admin_panel_settings", group: "SYSTEM" },
      { label: "Audit Logs", href: "/dashboard/admin", icon: "policy", group: "SYSTEM" },
      { label: "Settings", href: "/dashboard/admin", icon: "settings", group: "SYSTEM" },
    ],
    mobileNav: [
      { label: "Home", href: "/", icon: "home" },
      { label: "Admin", href: "/dashboard/admin", icon: "dashboard" },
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

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="h-14 px-4 flex items-center justify-between border-b border-outline-variant shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <Logo size={26} />
          <span className="font-body text-body-sm text-on-surface-variant truncate">{c.label}</span>
        </div>
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          aria-label="Close navigation"
          className="lg:hidden w-8 h-8 rounded-[8px] hover:bg-surface-container-low flex items-center justify-center"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
        </button>
      </div>

      <nav aria-label="Dashboard navigation" className="flex-1 overflow-y-auto px-3 py-3 flex flex-col gap-0.5">
        {c.nav.map((item, idx) => {
          const prevGroup = idx > 0 ? c.nav[idx - 1].group : undefined;
          const showGroup = item.group && item.group !== prevGroup;
          const active = idx === 0 && pathname === item.href;
          return (
            <div key={`${item.label}-${idx}`}>
              {showGroup && (
                <p className="px-2.5 pt-3 pb-1 font-label text-[10px] tracking-wider text-on-surface-variant uppercase">
                  {item.group}
                </p>
              )}
              <Link
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-[8px] font-label text-label-md transition-colors duration-100 ${
                  active
                    ? "bg-primary-container text-on-primary-container"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low"
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge && (
                  <span className="px-1.5 py-0.5 rounded-full bg-primary text-on-primary font-label text-[10px] tabular-nums">
                    {item.badge}
                  </span>
                )}
                {item.lock && (
                  <span className="material-symbols-outlined text-body-md text-on-surface-variant" aria-hidden="true">
                    lock
                  </span>
                )}
              </Link>
            </div>
          );
        })}
      </nav>

      {/* Role-specific footer badge matching Stitch */}
      <div className="p-3 border-t border-outline-variant shrink-0 flex flex-col gap-2">
        {role === "customer" && (
          <div className="p-2.5 rounded-[8px] bg-primary-container/60 border border-outline-variant flex items-start gap-2">
            <span className="material-symbols-outlined text-primary text-title-md mt-0.5" aria-hidden="true">shield_lock</span>
            <div>
              <p className="font-label text-label-sm text-on-surface">Private Health Vault</p>
              <p className="font-body text-[11px] text-on-surface-variant">Encrypted &amp; consent-protected.</p>
            </div>
          </div>
        )}
        {role === "doctor" && (
          <div className="p-2.5 rounded-[8px] bg-primary-container/60 border border-outline-variant flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">verified</span>
            <div>
              <p className="font-label text-label-sm text-on-surface">BMDC Verified</p>
              <p className="font-body text-[11px] text-on-surface-variant tabular-nums">Reg: A-48219</p>
            </div>
          </div>
        )}
        {role === "pharmacy" && (
          <div className="p-2.5 rounded-[8px] bg-primary-container/60 border border-outline-variant flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">verified_user</span>
            <div>
              <p className="font-label text-label-sm text-on-surface">Authorized Scope</p>
              <p className="font-body text-[11px] text-on-surface-variant">Lazz Pharma · 3 Branches</p>
            </div>
          </div>
        )}
        <div className="flex items-center gap-2.5 px-1 pt-1">
          <Avatar name={c.name} src={c.initialsSrc} size={32} />
          <div className="min-w-0 flex-1">
            <p className="font-label text-label-md text-on-surface truncate">{c.name}</p>
            <p className="font-body text-[11px] text-on-surface-variant truncate">{c.sub}</p>
          </div>
          <Link
            href="/"
            aria-label="Sign out to homepage"
            className="w-7 h-7 rounded-[6px] hover:bg-surface-container-low flex items-center justify-center text-on-surface-variant"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">logout</span>
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-surface flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-60 shrink-0 bg-surface-container-lowest border-r border-outline-variant flex-col sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-on-surface/40"
          />
          <aside className="relative w-64 max-w-[85vw] bg-surface-container-lowest border-r border-outline-variant h-full z-10">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-14 bg-surface-container-lowest border-b border-outline-variant px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="lg:hidden w-9 h-9 rounded-[8px] border border-outline-variant flex items-center justify-center text-on-surface"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">menu</span>
            </button>
            <div className="relative hidden sm:flex items-center max-w-md w-full">
              <span className="material-symbols-outlined absolute left-3 text-on-surface-variant text-body-lg pointer-events-none" aria-hidden="true">
                search
              </span>
              <input
                type="search"
                placeholder={c.searchPlaceholder}
                className="w-full pl-9 pr-3 py-1.5 rounded-[8px] bg-surface border border-outline-variant font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden md:inline font-body text-body-sm text-on-surface-variant tabular-nums">
              {c.routeTag}
            </span>
            <button
              type="button"
              aria-label="Notifications"
              className="w-9 h-9 rounded-[8px] border border-outline-variant bg-surface-container-lowest flex items-center justify-center text-on-surface hover:bg-surface-container-low"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">notifications</span>
            </button>
            <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-outline-variant">
              <Avatar name={c.name} src={c.initialsSrc} size={30} />
              <div className="leading-tight">
                <p className="font-label text-label-md text-on-surface">{c.name}</p>
                <p className="font-body text-[11px] text-on-surface-variant">{c.sub}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 pb-20 lg:pb-8">{children}</main>

        {/* Mobile bottom nav */}
        <nav
          aria-label="Dashboard mobile navigation"
          className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-16 bg-surface-container-lowest border-t border-outline-variant grid grid-cols-4"
        >
          {c.mobileNav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-0.5 font-label text-label-sm ${
                pathname === item.href ? "text-primary" : "text-on-surface-variant"
              }`}
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
