"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { useCart } from "@/lib/cart";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Medicines", href: "/medicines" },
  { label: "Find Doctors", href: "/doctors" },
  { label: "Consult Online", href: "/consult/c-1001/waiting-room" },
  { label: "Partner Pharmacy", href: "/#pharmacies" },
  { label: "Health Articles", href: "/#articles" },
];

const portals = [
  { href: "/patient/login", icon: "favorite", title: "Patient Portal", desc: "Order medicines, book doctors & Rx", accent: true },
  { href: "/doctor/login", icon: "stethoscope", title: "Doctor Portal", desc: "Manage consults & digital Rx", accent: true },
  { href: "/pharmacy/login", icon: "storefront", title: "Pharmacy Portal", desc: "Branches, inventory & POS billing", accent: false },
  { href: "/admin/login", icon: "verified_user", title: "Admin Portal", desc: "Restricted ecosystem administration", accent: false },
];

function PortalDropdown({
  id,
  onClose,
}: {
  id: string;
  onClose: () => void;
}) {
  return (
    <div
      id={id}
      role="menu"
      className="absolute right-0 mt-2 w-80 rounded-lg bg-surface-container-lowest border border-outline-variant shadow-lg p-2 z-50 flex flex-col gap-1"
    >
      {portals.map((p, idx) => (
        <Link
          key={p.href}
          href={p.href}
          role="menuitem"
          onClick={onClose}
          className={`flex items-start gap-3 p-2.5 rounded-md hover:bg-primary-container/50 transition-colors duration-100 ${
            idx === 3 ? "border-t border-outline-variant mt-1 pt-2.5" : ""
          }`}
        >
          <span
            className={`w-9 h-9 rounded-md flex items-center justify-center shrink-0 ${
              p.accent
                ? "bg-primary-container text-primary"
                : "bg-surface-container-low text-on-surface"
            }`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {p.icon}
            </span>
          </span>
          <span className="min-w-0">
            <span className="block font-label text-label-lg text-on-surface">
              {p.title}
            </span>
            <span className="block font-body text-body-sm text-on-surface-variant">
              {p.desc}
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { count, openCart } = useCart();
  const [desktopMenu, setDesktopMenu] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setDesktopMenu(false);
        setMobileMenu(false);
      }
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  function submitSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const q = String(form.get("q") ?? "").trim();
    router.push(q ? `/medicines?q=${encodeURIComponent(q)}` : "/medicines");
  }

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#") || href.startsWith("/consult")) return false;
    return pathname.startsWith(href);
  }

  const cartBadge = count > 0 && (
    <span
      aria-hidden="true"
      className="absolute -top-1.5 -right-1.5 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-md tabular-nums"
    >
      {count}
    </span>
  );

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-surface-container-lowest border-b border-outline-variant"
    >
      {/* Desktop header */}
      <div className="max-w-[1440px] mx-auto px-8 h-16 lg:flex hidden items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Primary navigation" className="flex items-center gap-1">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 rounded-[8px] font-label text-label-lg transition-colors duration-100 ${
                  active
                    ? "bg-primary-container text-on-primary-container"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="shrink-0 flex items-center gap-3">
          <form onSubmit={submitSearch} className="relative hidden xl:block">
            <label className="sr-only" htmlFor="header-search">
              Search medicines
            </label>
            <span
              aria-hidden="true"
              className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-body-lg pointer-events-none"
            >
              search
            </span>
            <input
              id="header-search"
              name="q"
              type="search"
              placeholder="Search medicines..."
              className="w-48 pl-9 pr-3 py-2 rounded-[8px] bg-surface border border-outline-variant text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </form>

          <div className="relative">
            <button
              type="button"
              aria-expanded={desktopMenu}
              aria-haspopup="true"
              onClick={() => setDesktopMenu((v) => !v)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-lg hover:bg-primary-container transition-colors duration-100"
            >
              Portal Login
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                expand_more
              </span>
            </button>
            {desktopMenu && (
              <PortalDropdown id="portal-dropdown" onClose={() => setDesktopMenu(false)} />
            )}
          </div>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Shopping cart with ${count} items`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-[8px] bg-primary text-on-primary hover:opacity-95 transition-colors duration-100"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              shopping_cart
            </span>
            {cartBadge}
          </button>
        </div>
      </div>

      {/* Mobile header */}
      <div className="lg:hidden">
        <div className="px-4 h-14 flex items-center justify-between gap-3">
          <Logo size={28} />
          <div className="flex items-center gap-2">
            <Link
              href="/doctors"
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-low border border-outline-variant text-on-surface font-label text-label-md"
            >
              <span className="material-symbols-outlined text-primary text-body-lg" aria-hidden="true">
                location_on
              </span>
              Dhaka
            </Link>
            <div className="relative">
              <button
                type="button"
                aria-label="Portal Login"
                aria-expanded={mobileMenu}
                onClick={() => setMobileMenu((v) => !v)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  login
                </span>
              </button>
              {mobileMenu && (
                <PortalDropdown id="mobile-portal-dropdown" onClose={() => setMobileMenu(false)} />
              )}
            </div>
            <button
              type="button"
              onClick={openCart}
              aria-label={`Shopping cart with ${count} items`}
              className="relative inline-flex items-center justify-center w-9 h-9 rounded-[8px] bg-primary text-on-primary"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                shopping_cart
              </span>
              {cartBadge}
            </button>
          </div>
        </div>
        <div className="px-4 pb-3">
          <form onSubmit={submitSearch} className="relative flex items-center">
            <label className="sr-only" htmlFor="mobile-search">
              Search medicines, brands or generic names
            </label>
            <span
              aria-hidden="true"
              className="material-symbols-outlined absolute left-3 text-on-surface-variant text-title-lg pointer-events-none"
            >
              search
            </span>
            <input
              id="mobile-search"
              name="q"
              type="search"
              placeholder="Search medicines, brands or generic names..."
              className="w-full pl-10 pr-3 py-2.5 rounded-[8px] bg-surface border border-outline-variant text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </form>
        </div>
      </div>
    </header>
  );
}
