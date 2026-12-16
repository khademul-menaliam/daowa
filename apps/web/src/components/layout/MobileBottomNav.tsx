"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/medicines", label: "Medicines", icon: "medication" },
  { href: "/doctors", label: "Doctors", icon: "stethoscope" },
  { href: "/dashboard/customer", label: "Account", icon: "person" },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 inset-x-0 z-40 h-16 bg-surface-container-lowest border-t border-outline-variant flex items-stretch lg:hidden"
    >
      {items.map((item) => {
        const active =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`flex-1 flex flex-col items-center justify-center gap-0.5 font-label text-label-sm transition-colors duration-100 ${
              active ? "text-primary" : "text-on-surface-variant"
            }`}
          >
            <span
              className={`inline-flex items-center justify-center px-3.5 py-1 rounded-full ${
                active ? "bg-primary-container" : ""
              }`}
              aria-hidden="true"
            >
              <span className="material-symbols-outlined text-[20px]">
                {item.icon}
              </span>
            </span>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
